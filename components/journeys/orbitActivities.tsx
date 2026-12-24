'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import type { Lang } from '@/data/journeys/types'
import { circular, EARTH, fly, GEO, hohmann, LOW, period, SIDEREAL_DAY, transfer, type Flight, type Point } from '@/lib/journeys/orbits'
import { chip, main, plain, say, sayTime, Slider, Stats } from '@/components/reference/parts'

type Props = { lang: Lang; onDone: () => void }
const round = (km: number) => Math.round(km).toLocaleString('en-US')

// ------------------------------------------------------------------ the picture

/**
 * Earth to scale with one or more paths around it. `reach` is how many kilometres from Earth's centre the
 * picture shows. With `run`, a dot follows the last path at its real changing speed, sped up.
 */
function OrbitPicture({ paths, reach, label, run, onEnd, children }: {
  paths: { points: Point[]; color: string; dashed?: boolean }[]
  reach: number
  label: string
  run?: number
  onEnd?: () => void
  children?: (at: (x: number, y: number) => [number, number]) => React.ReactNode
}) {
  const [W, H] = [640, 460]
  const scale = (H / 2 - 12) / reach
  const at = (x: number, y: number): [number, number] => [W / 2 + x * scale, H / 2 - y * scale]
  const dot = useRef<SVGGElement>(null)
  const finish = useRef(onEnd)
  finish.current = onEnd
  const points = paths[paths.length - 1]?.points ?? []

  useEffect(() => {
    if (!run || points.length < 2 || !dot.current) return
    const element = dot.current
    const last = points[points.length - 1]
    const put = (p: Point) => element.setAttribute('transform', `translate(${at(p.x, p.y).join(' ')})`)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      put(last)
      finish.current?.()
      return
    }
    // A low orbit takes four seconds here; longer ones take longer, up to nine.
    const seconds = Math.min(9, Math.max(1.5, 4 * (last.t / period(LOW)) ** 0.4))
    const from = performance.now()
    let [frame, i] = [0, 0]
    const tick = () => {
      const t = Math.min(1, (performance.now() - from) / 1000 / seconds) * last.t
      while (i < points.length - 2 && points[i + 1].t < t) i++
      const [a, b] = [points[i], points[i + 1]]
      const part = b.t > a.t ? Math.min(1, (t - a.t) / (b.t - a.t)) : 1
      put({ t, x: a.x + (b.x - a.x) * part, y: a.y + (b.y - a.y) * part })
      if (t < last.t) frame = requestAnimationFrame(tick)
      else finish.current?.()
    }
    tick()
    return () => cancelAnimationFrame(frame)
    // Starts again only for a new run, not when the parent redraws.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run])

  const start = points[0] ?? { x: 0, y: EARTH + LOW, t: 0 }
  return (
    <div dir="ltr" className="self-start overflow-hidden rounded-2xl border border-white/15 bg-[#03040c]">
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label={label}>
        <defs>
          <radialGradient id="orbit-earth" cx="38%" cy="32%"><stop offset="0" stopColor="#bfe3ff" /><stop offset="0.45" stopColor="#3b82c4" /><stop offset="1" stopColor="#0b2447" /></radialGradient>
        </defs>
        <circle cx={W / 2} cy={H / 2} r={EARTH * scale} fill="url(#orbit-earth)" />
        {paths.map((path, i) => (
          <polyline key={i} fill="none" stroke={path.color} strokeWidth="2.5" strokeLinejoin="round" strokeDasharray={path.dashed ? '6 6' : undefined} points={path.points.map((p) => at(p.x, p.y).map((n) => n.toFixed(1)).join(',')).join(' ')} />
        ))}
        {children?.(at)}
        <g ref={dot} transform={`translate(${at(start.x, start.y).join(' ')})`}><circle r="7" fill="#fff" stroke="#03040c" strokeWidth="2" /></g>
      </svg>
    </div>
  )
}

const ring = (height: number): Point[] => Array.from({ length: 121 }, (_, i) => ({ t: (i / 120) * period(height), x: (EARTH + height) * Math.sin((i / 60) * Math.PI), y: (EARTH + height) * Math.cos((i / 60) * Math.PI) }))

// ------------------------------------------------------------------ throwing something into orbit

export function ThrowActivity({ lang, onDone }: Props) {
  const ar = lang === 'ar'
  const [speed, setSpeed] = useState(5)
  const [shot, setShot] = useState<{ speed: number; flight: Flight } | null>(null)
  const [run, setRun] = useState(0)
  const [over, setOver] = useState(false)
  const [old, setOld] = useState<Point[][]>([])
  const launch = () => {
    if (shot) setOld((before) => [...before, shot.flight.track].slice(-4))
    setOver(false)
    setShot({ speed, flight: fly(LOW, speed) })
    setRun((n) => n + 1)
  }
  const f = shot?.flight
  const ended = () => {
    setOver(true)
    if (f?.end === 'orbit') onDone()
  }
  const round3 = shot && Math.abs(shot.speed - circular(LOW)) < 0.06
  const verdict = !f || !over ? '' : f.end === 'ground'
    ? ar ? `سقط على الأرض بعد ${sayTime(f.seconds, true)}. أسرع!` : `It hit the ground after ${sayTime(f.seconds)}. Faster!`
    : f.end === 'escape'
      ? ar ? 'غادر ولن يعود. هذه هي سرعة الإفلات.' : 'It is gone, and won’t come back. That is escape speed.'
      : round3
        ? ar ? `مدار شبه دائري! دورة كاملة في ${sayTime(f.seconds, true)}، وهكذا تطير محطة الفضاء الدولية.` : `A nearly perfect circle! Once round in ${sayTime(f.seconds)}, just like the International Space Station.`
        : ar ? `إنه في المدار! يصل إلى ارتفاع ${round(f.highest)} كم ويعود بعد ${sayTime(f.seconds, true)}.` : `It is in orbit! It climbs to ${round(f.highest)} km and is back after ${sayTime(f.seconds)}.`
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
      <OrbitPicture
        label={ar ? 'الأرض ومسار الكرة حولها' : 'Earth, and the path of the ball around it'}
        reach={16_500}
        run={run}
        onEnd={ended}
        paths={[...old.map((points) => ({ points, color: 'rgba(196,181,253,0.35)' })), { points: f?.track ?? [{ t: 0, x: 0, y: EARTH + LOW }], color: '#67e8f9' }]}
      />
      <div className="space-y-4">
        <Slider label={ar ? 'سرعة الرمية' : 'Speed of the throw'} shown={`${speed.toFixed(1)} ${ar ? 'كم/ث' : 'km/s'}`} value={speed} min={1} max={12} step={0.1} onChange={setSpeed} />
        <button type="button" onClick={launch} className={`${main} w-full`}>{ar ? 'ارمِ' : 'Throw'}</button>
        <p role="status" className="min-h-24 text-lg font-semibold text-white">{verdict}</p>
        <p className="text-sm text-gray-300">{ar ? `ترمي جانبيًا من ارتفاع ${LOW} كم، فوق الهواء كله تقريبًا. الأرض والمسارات بمقياس واحد.` : `You throw sideways from ${LOW} km up, above nearly all the air. Earth and the paths share one scale.`}</p>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------ higher is slower

const PLACES: [height: number, en: string, ar: string][] = [[400, 'Space station', 'محطة الفضاء'], [20_180, 'GPS satellites', 'أقمار GPS'], [378_000, 'The Moon', 'القمر']]

export function HeightActivity({ lang, onDone }: Props) {
  const ar = lang === 'ar'
  // The slider is logarithmic: from 200 km to just past the Moon.
  const toHeight = (at: number) => {
    const height = 200 * 2_000 ** (at / 1000)
    return height < 1_000 ? Math.round(height / 5) * 5 : height < 100_000 ? Math.round(height / 100) * 100 : Math.round(height / 1000) * 1000
  }
  const toSlider = (height: number) => Math.round((1000 * Math.log(height / 200)) / Math.log(2_000))
  const [at, setAt] = useState(toSlider(400))
  const height = toHeight(at)
  const day = period(height) / SIDEREAL_DAY
  const found = Math.abs(height - GEO) < 400
  useEffect(() => {
    if (found) onDone()
  }, [found, onDone])
  const reach = Math.max(14_000, (EARTH + height) * 1.12)
  const path = useMemo(() => ring(height), [height])
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
      <OrbitPicture label={ar ? `مدار على ارتفاع ${round(height)} كم` : `An orbit ${round(height)} km up`} reach={reach} paths={[{ points: path, color: found ? '#6ee7a8' : '#67e8f9' }]} />
      <div className="space-y-4">
        <p className="rounded-xl border border-amber-200/40 bg-amber-950/40 p-4 text-amber-50">{ar ? 'التحدي: جد الارتفاع الذي تستغرق فيه الدورة يومًا واحدًا، فيبقى القمر الصناعي فوق المكان نفسه.' : 'Challenge: find the height where one orbit takes exactly one day, so that a satellite stays above the same place.'}</p>
        <Slider label={ar ? 'الارتفاع' : 'Height'} shown={`${round(height)} ${ar ? 'كم' : 'km'}`} value={at} min={0} max={1000} onChange={setAt} />
        <div className="flex gap-2">
          {([[-1, '−'], [1, '+']] as const).map(([by, sign]) => <button key={sign} type="button" aria-label={by < 0 ? (ar ? 'أخفض قليلًا' : 'A little lower') : ar ? 'أعلى قليلًا' : 'A little higher'} onClick={() => setAt(Math.max(0, Math.min(1000, at + by)))} className={`${plain} flex-1 text-xl`}>{sign}</button>)}
        </div>
        <p role="status" className="min-h-14 text-lg font-semibold text-white">
          {found
            ? ar ? 'وجدته! هنا تبقى أقمار البث والطقس ثابتة فوق خط الاستواء.' : 'You found it! Television and weather satellites hang here, above the equator.'
            : day < 1 ? (ar ? `${say(1 / day, true, 2)} دورة في اليوم.` : `${say(1 / day, false, 2)} orbits a day.`) : ar ? `دورة واحدة كل ${say(day, true, 2)} يومًا.` : `One orbit every ${say(day, false, 2)} days.`}
        </p>
      </div>
      <div className="space-y-3 lg:col-span-2">
        <div className="flex flex-wrap gap-2">{PLACES.map(([h, en, arabic]) => <button key={h} type="button" aria-pressed={Math.abs(height / h - 1) < 0.01} onClick={() => setAt(toSlider(h))} className={chip(Math.abs(height / h - 1) < 0.01)}>{ar ? arabic : en}</button>)}</div>
        <Stats items={[[ar ? 'السرعة' : 'Speed', `${circular(height).toFixed(2)} ${ar ? 'كم/ث' : 'km/s'}`], [ar ? 'دورة واحدة' : 'Once round', sayTime(period(height), ar)], [ar ? 'طول المسار' : 'Length of the path', `${say(2 * Math.PI * (EARTH + height), ar)} ${ar ? 'كم' : 'km'}`], [ar ? 'الجاذبية هناك' : 'Gravity there', `${say((100 * EARTH ** 2) / (EARTH + height) ** 2, ar, 2)}${ar ? '٪' : '%'}`, ar ? 'من الجاذبية على السطح' : 'of that on the ground']]} />
      </div>
    </div>
  )
}

// ------------------------------------------------------------------ pushing in one place moves the other side

export function PushActivity({ lang, onDone }: Props) {
  const ar = lang === 'ar'
  const START = 2_000
  const [push, setPush] = useState(0)
  const [shot, setShot] = useState<{ push: number; flight: Flight } | null>(null)
  const [run, setRun] = useState(0)
  const [over, setOver] = useState(true)
  const [tried, setTried] = useState<{ faster?: true; slower?: true }>({})
  const before = useMemo(() => ring(START), [])
  const fire = () => {
    setOver(false)
    setShot({ push, flight: fly(START, circular(START) + push / 1000) })
    setRun((n) => n + 1)
  }
  const f = shot?.flight
  const ended = () => {
    setOver(true)
    if (!shot || Math.abs(shot.push) < 50) return
    const next = { ...tried, ...(shot.push > 0 ? { faster: true as const } : { slower: true as const }) }
    setTried(next)
    if (next.faster && next.slower) onDone()
  }
  const verdict = !f || !over || !shot ? '' : f.end === 'ground'
    ? ar ? 'أبطأت أكثر من اللازم: الجهة المقابلة صارت تحت السطح.' : 'Too much braking: the far side of the orbit now dips below the ground.'
    : shot.push === 0
      ? ar ? 'لا دفع، ولا تغيير.' : 'No push, no change.'
      : shot.push > 0
        ? ar ? `ارتفعت الجهة المقابلة إلى ${round(f.highest)} كم، وبقي مكان الدفع على ارتفاع ${round(START)} كم.` : `The far side rose to ${round(f.highest)} km. The place where you pushed is still at ${round(START)} km.`
        : ar ? `انخفضت الجهة المقابلة إلى ${round(f.lowest)} كم، وبقي مكان الدفع على ارتفاع ${round(START)} كم.` : `The far side dropped to ${round(f.lowest)} km. The place where you pushed is still at ${round(START)} km.`
  const slower = f && f.end === 'orbit' ? f.seconds - period(START) : 0
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
      <OrbitPicture
        label={ar ? 'المدار قبل الدفع وبعده' : 'The orbit before and after the push'}
        reach={18_500}
        run={run}
        onEnd={ended}
        paths={[{ points: before, color: 'rgba(255,255,255,0.45)', dashed: true }, { points: f?.track ?? before, color: f ? '#67e8f9' : 'transparent' }]}
      >
        {(xy) => {
          const [x, y] = xy(0, EARTH + START)
          return <text x={x} y={y - 16} textAnchor="middle" className="text-[28px] sm:text-[17px]" fill="#fff">{ar ? 'ادفع هنا' : 'push here'}</text>
        }}
      </OrbitPicture>
      <div className="space-y-4">
        <Slider label={ar ? 'الدفع إلى الأمام (+) أو الخلف (−)' : 'Push forwards (+) or backwards (−)'} shown={`${push > 0 ? '+' : push < 0 ? '−' : ''}${Math.abs(push)} ${ar ? 'م/ث' : 'm/s'}`} value={push} min={-600} max={1500} step={50} onChange={setPush} />
        <button type="button" onClick={fire} className={`${main} w-full`}>{ar ? 'شغّل المحرك' : 'Fire the engine'}</button>
        <p role="status" className="min-h-24 text-lg font-semibold text-white">
          {verdict}
          {over && Math.abs(slower) > 30 && <span className="mt-2 block text-base font-normal text-gray-100">{slower > 0 ? (ar ? `وصارت الدورة أطول بـ ${sayTime(slower, true)}.` : `And once round now takes ${sayTime(slower)} longer.`) : ar ? `وصارت الدورة أقصر بـ ${sayTime(-slower, true)}.` : `And once round is now ${sayTime(-slower)} shorter.`}</span>}
        </p>
        <p className="text-sm text-gray-300">
          {ar ? 'جرّب الاتجاهين:' : 'Try both directions:'} {tried.faster ? '✓' : '○'} {ar ? 'إلى الأمام' : 'forwards'} · {tried.slower ? '✓' : '○'} {ar ? 'إلى الخلف' : 'backwards'}
        </p>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------ a trip to a higher orbit

export function TransferActivity({ lang, onDone }: Props) {
  const ar = lang === 'ar'
  const [first, setFirst] = useState(1_500)
  const [second, setSecond] = useState(500)
  const [flown, setFlown] = useState<{ first: number; second: number } | null>(null)
  const [run, setRun] = useState(0)
  const [over, setOver] = useState(true)
  const [tries, setTries] = useState(0)
  const [copied, setCopied] = useState(false)
  // A shared link opens with the sender's plan.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const [a, b] = [Number(params.get('first')), Number(params.get('second'))]
    if (a >= 100 && a <= 3500) setFirst(Math.round(a / 10) * 10)
    if (b >= 100 && b <= 2500) setSecond(Math.round(b / 10) * 10)
  }, [])

  const result = flown && transfer(flown.first / 1000, flown.second / 1000)
  const leg = useMemo(() => {
    if (!flown) return ring(LOW)
    const points = fly(LOW, circular(LOW) + flown.first / 1000).track
    if (!isFinite(transfer(flown.first / 1000, 0).reached)) return points
    // Half an orbit to the far end, then once round on the second one.
    const half = points.slice(0, Math.max(2, points.findIndex((p, i) => i > 2 && p.x < 0)))
    const r = EARTH + transfer(flown.first / 1000, 0).reached
    const speed = ((EARTH + LOW) * (circular(LOW) + flown.first / 1000)) / r + flown.second / 1000
    const from = transfer(flown.first / 1000, 0).coast
    return [...half, ...fly(r - EARTH, speed).track.map((p) => ({ t: p.t + from, x: -p.x, y: -p.y }))]
  }, [flown])
  const launch = () => {
    setOver(false)
    setFlown({ first, second })
    setTries((n) => n + 1)
    setRun((n) => n + 1)
  }
  const best = hohmann().reduce((a, b) => a + b)
  const ended = () => {
    setOver(true)
    if (result?.result === 'done') onDone()
  }
  const verdict = !result || !over ? '' : {
    short: ar ? `الدفعة الأولى قليلة: لم تصل إلا إلى ${round(result.reached)} كم.` : `The first push was too small: you only got to ${round(result.reached)} km.`,
    past: ar ? `الدفعة الأولى كبيرة: تجاوزت الهدف إلى ${round(result.reached)} كم.` : `The first push was too big: you overshot to ${round(result.reached)} km.`,
    lost: ar ? 'دفع أكثر من اللازم: غادرت المركبة الأرض إلى الأبد.' : 'Far too much: the craft has left Earth for good.',
    oval: result.low < GEO - 1000
      ? ar ? `وصلت إلى الارتفاع الصحيح! لكنك تعود فتهبط إلى ${round(result.low)} كم. زد الدفعة الثانية.` : `The right height! But you fall back to ${round(result.low)} km. Make the second push bigger.`
      : ar ? `وصلت إلى الارتفاع الصحيح! لكن الدفعة الثانية كبيرة فصعدت إلى ${round(result.high)} كم.` : `The right height! But the second push was too big and took you up to ${round(result.high)} km.`,
    done: ar ? 'وصلت! قمرك الصناعي يبقى الآن فوق المكان نفسه من الأرض.' : 'You made it! Your satellite now stays above the same place on Earth.',
  }[result.result]
  const share = async () => {
    if (!flown) return
    const url = `${window.location.origin}${window.location.pathname}?first=${flown.first}&second=${flown.second}#transfer`
    const text = ar ? `أوصلت قمرًا صناعيًا إلى المدار الثابت بدفعتين (${round(flown.first + flown.second)} م/ث). هل تستطيع بأقل؟` : `I put a satellite into geostationary orbit with two pushes (${round(flown.first + flown.second)} m/s). Can you do it with less?`
    try {
      if (navigator.share && /android|iphone|ipad/i.test(navigator.userAgent)) await navigator.share({ text, url })
      else {
        await navigator.clipboard.writeText(`${text} ${url}`)
        setCopied(true)
        setTimeout(() => setCopied(false), 3000)
      }
    } catch {
      // Closed.
    }
  }
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
      <OrbitPicture label={ar ? 'الرحلة من مدار منخفض إلى المدار الثابت' : 'The trip from low orbit to geostationary orbit'} reach={52_000} run={run} onEnd={ended} paths={[{ points: ring(GEO), color: 'rgba(110,231,168,0.8)', dashed: true }, { points: leg, color: flown ? '#67e8f9' : 'rgba(255,255,255,0.6)' }]}>
        {(xy) => <text x={xy(0, EARTH + GEO)[0]} y={xy(0, EARTH + GEO)[1] - 10} textAnchor="middle" className="text-[28px] sm:text-[17px]" fill="#a7f3d0">{ar ? 'الهدف' : 'target'}</text>}
      </OrbitPicture>
      <div className="space-y-4">
        <Slider label={ar ? 'الدفعة الأولى، للصعود' : 'First push, to climb'} shown={`${round(first)} ${ar ? 'م/ث' : 'm/s'}`} value={first} min={100} max={3500} step={10} onChange={setFirst} />
        <Slider label={ar ? 'الدفعة الثانية، عند القمة' : 'Second push, at the top'} shown={`${round(second)} ${ar ? 'م/ث' : 'm/s'}`} value={second} min={100} max={2500} step={10} onChange={setSecond} />
        <button type="button" onClick={launch} className={`${main} w-full`}>{ar ? 'نفّذ الخطة' : 'Fly this plan'}</button>
        <div role="status" className="min-h-28">
          <p className="text-lg font-semibold text-white">{verdict}</p>
          {over && result?.result === 'done' && (
            <p className="mt-2 text-gray-100">
              {ar ? `مجموع الدفعتين ${round(result.total * 1000)} م/ث، وأقل ممكن ${round(best * 1000)}. واستغرق الصعود ${sayTime(result.coast, true)}.` : `The two pushes add up to ${round(result.total * 1000)} m/s. The least possible is ${round(best * 1000)}. The climb took ${sayTime(result.coast)}.`}
            </p>
          )}
        </div>
        <p className="text-sm text-gray-300">{ar ? 'المحاولات' : 'Tries'}: {tries}</p>
        {over && result?.result === 'done' && <button type="button" onClick={share} className={plain}>{copied ? (ar ? 'نُسخ الرابط' : 'Link copied') : ar ? 'شارك خطتك' : 'Share your plan'}</button>}
      </div>
    </div>
  )
}
