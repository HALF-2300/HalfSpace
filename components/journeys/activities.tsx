'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import type { Lang } from '@/data/journeys/types'
import { bestPlan, fall, flyPlan, GRAVITY, PLAN_START, type PlanResult } from '@/lib/journeys/lander'
import type { FlightRecord } from './LandingActivity'

type Props = { lang: Lang; onDone: () => void }
const number = (n: number, digits = 0) => n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })
const main = 'min-h-12 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 font-bold text-white hover:from-purple-500 hover:to-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-50'
const plain = 'min-h-12 rounded-xl border border-white/25 px-5 font-semibold text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white'

// ------------------------------------------------------------------ how far is the Moon?

const TRUE_EARTHS = 30.1
const MAX_EARTHS = 40
const MOON_SIZE = 3_474.8 / 12_756

export function DistanceActivity({ lang, onDone }: Props) {
  const [guess, setGuess] = useState(6)
  const [shown, setShown] = useState(false)
  const t = lang === 'ar'
    ? { label: 'المسافة بعدد من «الأرض»', here: 'ضع القمر', check: 'أظهر المسافة الحقيقية', again: 'خمّن من جديد', yours: 'تخمينك', real: 'الحقيقي', unit: 'أرض', close: 'تخمين رائع!', far: (n: string) => `القمر أبعد بنحو ${n} مرة مما ظننت.`, near: 'القمر أقرب مما ظننت. قليلون من يخطئون في هذا الاتجاه!', scale: 'الأحجام والمسافة بالمقياس نفسه' }
    : { label: 'Distance, in Earths', here: 'Place the Moon', check: 'Show the real distance', again: 'Guess again', yours: 'Your guess', real: 'Real', unit: 'Earths', close: 'Great guess!', far: (n: string) => `The Moon is about ${n} times farther than you thought.`, near: 'The Moon is closer than you thought. Few people miss in that direction!', scale: 'Sizes and distance share one scale' }
  // One Earth is this share of the strip's width.
  const earth = 100 / (MAX_EARTHS + 2)
  const at = (earths: number) => earth * (1 + earths)
  const body = (size: number) => ({ width: `${earth * size}%`, aspectRatio: '1', transform: 'translate(-50%, -50%)' })
  return (
    <div className="max-w-5xl">
      <div dir="ltr" className="relative h-32 overflow-hidden rounded-2xl border border-white/20 bg-[#03040c]" role="img" aria-label={`${t.yours}: ${number(guess)} ${t.unit}${shown ? `. ${t.real}: 30 ${t.unit}` : ''}`}>
        <span className="absolute top-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#cfe8ff,#3b82c4_45%,#0b2447)]" style={{ left: `${at(0)}%`, ...body(1) }} />
        <span className={`absolute top-1/2 rounded-full transition-opacity ${shown ? 'bg-amber-300 opacity-70' : 'bg-gray-200'}`} style={{ left: `${at(guess)}%`, ...body(MOON_SIZE), minWidth: 3 }} />
        <span className="absolute top-[72%] -translate-x-1/2 whitespace-nowrap text-xs text-gray-300" style={{ left: `clamp(48px, ${at(guess)}%, calc(100% - 48px))` }}>{t.yours}</span>
        {shown && (
          <>
            <span className="absolute top-1/2 h-px bg-emerald-300/70" style={{ left: `${at(0.6)}%`, width: `${earth * (TRUE_EARTHS - 0.9)}%` }} />
            <span className="absolute top-1/2 rounded-full bg-white shadow-[0_0_12px_#fff]" style={{ left: `${at(TRUE_EARTHS)}%`, ...body(MOON_SIZE), minWidth: 3 }} />
            <span className="absolute top-[14%] -translate-x-1/2 whitespace-nowrap text-sm font-bold text-emerald-200" style={{ left: `${at(TRUE_EARTHS)}%` }}>{t.real}: 30 {t.unit}</span>
          </>
        )}
      </div>
      <p className="mt-1 text-xs text-gray-400">{t.scale}</p>
      <label className="mt-4 block max-w-3xl text-gray-200">
        {t.label}: <strong className="text-xl tabular-nums text-white">{guess}</strong>
        <input dir="ltr" type="range" min={1} max={MAX_EARTHS} value={guess} disabled={shown} onChange={(e) => setGuess(Number(e.target.value))} className="mt-1 block h-11 w-full accent-purple-400" />
      </label>
      <div className="mt-2 flex flex-wrap items-center gap-4">
        <button type="button" className={shown ? plain : main} onClick={() => { setShown(!shown); if (!shown) onDone() }}>{shown ? t.again : t.check}</button>
        <p role="status" className="text-lg font-semibold text-white">
          {shown && (Math.abs(guess - TRUE_EARTHS) <= 3 ? t.close : guess < TRUE_EARTHS ? t.far(number(TRUE_EARTHS / guess, TRUE_EARTHS / guess < 3 ? 1 : 0)) : t.near)}
        </p>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------ dropping a ball

const DROPS = [['earth', 'Earth', 'الأرض', '#4ea8ff'], ['mars', 'Mars', 'المريخ', '#e0734d'], ['moon', 'Moon', 'القمر', '#c9ccd6']] as const

export function DropActivity({ lang, onDone }: Props) {
  const [height, setHeight] = useState(10)
  const [time, setTime] = useState<number | null>(null)
  const request = useRef(0)
  const t = lang === 'ar'
    ? { height: 'الارتفاع', drop: 'أسقط الكرات', again: 'أسقطها من جديد', s: 'ث', kmh: 'كم/س', m: 'م', lands: 'تصل بسرعة', result: (n: string) => `استغرقت الكرة على القمر ${n} أضعاف الزمن على الأرض.` }
    : { height: 'Height', drop: 'Drop the balls', again: 'Drop them again', s: 's', kmh: 'km/h', m: 'm', lands: 'lands at', result: (n: string) => `The ball took ${n} times as long on the Moon as on Earth.` }
  const longest = fall(height, GRAVITY.moon).seconds
  const over = time !== null && time >= longest
  useEffect(() => () => cancelAnimationFrame(request.current), [])
  const drop = () => {
    cancelAnimationFrame(request.current)
    const from = performance.now()
    const tick = () => {
      const now = (performance.now() - from) / 1000
      setTime(Math.min(now, longest))
      if (now < longest) request.current = requestAnimationFrame(tick)
      else onDone()
    }
    setTime(0)
    request.current = requestAnimationFrame(tick)
  }
  return (
    <div className="max-w-3xl">
      <div className="grid grid-cols-3 gap-2">
        {DROPS.map(([id, en, ar, color]) => {
          const end = fall(height, GRAVITY[id])
          const fallen = time === null ? 0 : Math.min(1, (time / end.seconds) ** 2)
          const landed = time !== null && time >= end.seconds
          return (
            <div key={id} className="overflow-hidden rounded-2xl border border-white/15 bg-[#05071a]">
              <div className="relative h-64">
                <span className="absolute left-1/2 h-7 w-7 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#f0b34a_40%,#7a4a08)]" style={{ top: `calc(${fallen} * (100% - 28px))` }} />
              </div>
              <div className="h-3" style={{ background: color }} />
              <div className="p-3 text-center">
                <h3 className="font-semibold text-white">{lang === 'ar' ? ar : en}</h3>
                <p className="text-xl font-bold tabular-nums text-white">{number(Math.min(time ?? 0, end.seconds), 2)} {t.s}</p>
                <p className={`text-xs text-gray-300 ${landed ? '' : 'invisible'}`}>{t.lands} {number(end.speed * 3.6)} {t.kmh}</p>
              </div>
            </div>
          )
        })}
      </div>
      <div className="mt-4 flex flex-wrap items-end gap-4">
        <label className="min-w-48 flex-1 text-gray-200">
          {t.height}: <strong className="text-xl text-white">{height} {t.m}</strong>
          <input dir="ltr" type="range" min={1} max={50} value={height} onChange={(e) => { cancelAnimationFrame(request.current); setTime(null); setHeight(Number(e.target.value)) }} className="mt-1 block h-11 w-full accent-purple-400" />
        </label>
        <button type="button" onClick={drop} className={main}>{time === null ? t.drop : t.again}</button>
      </div>
      <p role="status" className="mt-2 min-h-7 text-lg font-semibold text-white">{over && t.result(number(longest / fall(height, GRAVITY.earth).seconds, 1))}</p>
    </div>
  )
}

// ------------------------------------------------------------------ graph of a descent

function DescentGraph({ lines, lang }: { lines: { name: string; color: string; dashed?: boolean; track: { t: number; h: number }[] }[]; lang: Lang }) {
  const [W, H, L, B] = [640, 300, 56, 40]
  const end = Math.max(...lines.flatMap((line) => line.track.map((p) => p.t)), 10)
  const top = Math.max(...lines.flatMap((line) => line.track.map((p) => p.h)), 100)
  const x = (t: number) => L + (t / end) * (W - L - 12)
  const y = (h: number) => 12 + (1 - h / top) * (H - B - 12)
  const step = [5, 10, 20, 30, 60, 120].find((s) => end / s <= 6) ?? 240
  const rise = top > 500 ? 250 : 100
  const ar = lang === 'ar'
  return (
    <figure dir="ltr" className="self-start rounded-2xl border border-white/15 bg-[#05071a] p-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label={ar ? 'الارتفاع مع مرور الزمن' : 'Height over time'}>
        {Array.from({ length: Math.floor(top / rise) + 1 }, (_, i) => i * rise).map((h) => (
          <g key={h}>
            <line x1={L} x2={W - 12} y1={y(h)} y2={y(h)} stroke="rgba(255,255,255,0.13)" />
            <text x={L - 8} y={y(h) + 4} textAnchor="end" className="text-[20px] sm:text-[13px]" fill="#c7cbe6">{h}</text>
          </g>
        ))}
        {Array.from({ length: Math.floor(end / step) + 1 }, (_, i) => i * step).map((t) => <text key={t} x={x(t)} y={H - B + 18} textAnchor="middle" className="text-[20px] sm:text-[13px]" fill="#c7cbe6">{t}</text>)}
        <text x={(W + L) / 2} y={H - 4} textAnchor="middle" className="text-[20px] sm:text-[13px]" fill="#fff">{ar ? 'الزمن بالثواني' : 'Time, seconds'}</text>
        <text x={14} y={(H - B) / 2} textAnchor="middle" className="text-[20px] sm:text-[13px]" fill="#fff" transform={`rotate(-90 14 ${(H - B) / 2})`}>{ar ? 'الارتفاع بالأمتار' : 'Height, metres'}</text>
        {lines.map((line) => <polyline key={line.name} fill="none" stroke={line.color} strokeWidth="3" strokeLinejoin="round" strokeDasharray={line.dashed ? '7 6' : undefined} points={line.track.map((p) => `${x(p.t).toFixed(1)},${y(p.h).toFixed(1)}`).join(' ')} />)}
      </svg>
      <figcaption dir={ar ? 'rtl' : 'ltr'} className="flex flex-wrap gap-x-5 gap-y-1 px-2 pt-2 text-sm text-gray-200">
        {lines.map((line) => <span key={line.name} className="flex items-center gap-2"><span aria-hidden="true" className="inline-block w-6 border-t-[3px]" style={{ borderColor: line.color, borderStyle: line.dashed ? 'dashed' : 'solid' }} />{line.name}</span>)}
      </figcaption>
    </figure>
  )
}

// ------------------------------------------------------------------ looking back at the flight

export function ReviewActivity({ lang, flight, onDone }: Props & { flight: FlightRecord | null }) {
  const example = useMemo(() => flyPlan({ burnHeight: 640, thrustN: 30_000 }), [])
  const seen = useRef<HTMLDivElement>(null)
  const ar = lang === 'ar'
  // Reading the graph is the activity: done once it has been on screen.
  useEffect(() => {
    if (!seen.current) return
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && onDone(), { threshold: 0.6 })
    observer.observe(seen.current)
    return () => observer.disconnect()
  }, [onDone])

  const gravity = flight ? GRAVITY[flight.world] : GRAVITY.moon
  const seconds = flight?.seconds ?? example.seconds
  const arrival = flight ? 18 : 40
  const added = gravity * seconds
  const facts: [string, string][] = [
    [ar ? 'السرعة التي بدأت بها' : 'Speed you started with', `${number(arrival)} ${ar ? 'م/ث' : 'm/s'}`],
    [ar ? `أضافتها الجاذبية خلال ${number(seconds)} ثانية` : `Added by gravity in ${number(seconds)} seconds`, `${number(added)} ${ar ? 'م/ث' : 'm/s'}`],
    [ar ? 'الوقود المستهلك' : 'Fuel used', `${number(flight?.fuelUsed ?? example.fuelUsed)} ${ar ? 'كغ' : 'kg'}`],
    ...(flight ? ([[ar ? 'زمن التحليق شبه الثابت' : 'Time spent nearly hovering', `${number(flight.hover)} ${ar ? 'ث' : 's'}`]] as [string, string][]) : []),
  ]
  return (
    <div ref={seen} className="max-w-3xl">
      <DescentGraph lang={lang} lines={[{ name: flight ? (ar ? 'رحلتك' : 'Your flight') : ar ? 'مثال (لم تهبط بعد)' : 'An example (you haven’t landed yet)', color: '#67e8f9', track: flight?.track ?? example.track }]} />
      <dl className="mt-3 grid gap-2 sm:grid-cols-2">
        {facts.map(([label, value]) => (
          <div key={label} className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <dt className="text-sm text-gray-300">{label}</dt>
            <dd className="text-2xl font-bold text-white">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

// ------------------------------------------------------------------ designing a landing

export function DesignActivity({ lang, onDone }: Props) {
  const [burnHeight, setBurn] = useState(800)
  const [thrust, setThrust] = useState(30)
  const [flown, setFlown] = useState<{ burnHeight: number; thrust: number; result: PlanResult; best: number } | null>(null)
  const [tries, setTries] = useState(0)
  const [copied, setCopied] = useState(false)
  const ar = lang === 'ar'

  // A shared link opens with the sender's design.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const [b, p] = [Number(params.get('burn')), Number(params.get('thrust'))]
    if (b >= 100 && b <= 1000) setBurn(Math.round(b / 5) * 5)
    if (p >= 20 && p <= 45) setThrust(Math.round(p))
  }, [])

  const t = ar
    ? { burn: 'ابدأ الكبح على ارتفاع', thrust: 'قوة المحرك', fly: 'جرّب التصميم', kn: 'كيلونيوتن', m: 'م', kg: 'كغ', safe: 'هبوط آمن!', late: 'تأخر الكبح. اصطدمت بالسطح بسرعة', dry: 'بكّر الكبح، ففرغ الخزان وسقطت المركبة من التحليق.', hard: 'هبوط عنيف. ابدأ الكبح أعلى قليلًا.', used: 'الوقود المستهلك', least: 'أقل ما يمكن لهذا المحرك', rating: ['آمن لكنه مسرف. هل تستطيع الكبح في وقت لاحق؟', 'تصميم جيد، وفيه هامش أمان.', 'قريب جدًا من الأمثل! لكن لا مجال فيه للخطأ.'], yours: 'تصميمك', ideal: 'الأوفر', share: 'شارك تصميمك', copied: 'نُسخ الرابط', tries: 'المحاولات' }
    : { burn: 'Start braking at', thrust: 'Engine power', fly: 'Fly this design', kn: 'kN', m: 'm', kg: 'kg', safe: 'Safe landing!', late: 'Braked too late. It hit the ground at', dry: 'Braked too early: it hovered until the tank was empty, and fell.', hard: 'A hard landing. Start braking a little higher.', used: 'Fuel used', least: 'Least possible with this engine', rating: ['Safe, but wasteful. Can you brake later?', 'A good design, with some margin for safety.', 'Almost the perfect landing! But it leaves no room for a mistake.'], yours: 'Your design', ideal: 'Least fuel', share: 'Share your design', copied: 'Link copied', tries: 'Tries' }

  const fly = () => {
    const result = flyPlan({ burnHeight, thrustN: thrust * 1000 })
    setFlown({ burnHeight, thrust, result, best: bestPlan(thrust * 1000)?.burnHeight ?? 0 })
    setTries((n) => n + 1)
    if (result.landing === 'safe') onDone()
  }
  const ideal = flown?.best ? flyPlan({ burnHeight: flown.best, thrustN: flown.thrust * 1000 }) : null
  const extra = flown && ideal ? flown.result.fuelUsed / ideal.fuelUsed : 9
  const verdict = !flown ? '' : flown.result.landing === 'safe' ? t.rating[extra < 1.06 ? 2 : extra < 1.5 ? 1 : 0] : flown.result.ranDry ? t.dry : flown.result.landing === 'hard' ? t.hard : `${t.late} ${number(flown.result.touchdown)} ${ar ? 'م/ث.' : 'm/s.'}`
  const share = async () => {
    if (!flown) return
    const url = `${window.location.origin}${window.location.pathname}?burn=${flown.burnHeight}&thrust=${flown.thrust}#design`
    const text = ar ? `هبطت على القمر بـ ${number(flown.result.fuelUsed)} كغ من الوقود. هل تستطيع بأقل؟` : `I landed on the Moon using ${number(flown.result.fuelUsed)} kg of fuel. Can you do it with less?`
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
    <div className="grid max-w-5xl gap-6 lg:grid-cols-[300px_1fr]">
      <div className="space-y-5">
        <label className="block text-gray-200">
          {t.burn}: <strong className="text-xl tabular-nums text-white">{burnHeight} {t.m}</strong>
          <input dir="ltr" type="range" min={100} max={PLAN_START.h} step={5} value={burnHeight} onChange={(e) => setBurn(Number(e.target.value))} className="mt-1 block h-11 w-full accent-purple-400" />
        </label>
        <label className="block text-gray-200">
          {t.thrust}: <strong className="text-xl tabular-nums text-white">{thrust} {t.kn}</strong>
          <input dir="ltr" type="range" min={20} max={45} value={thrust} onChange={(e) => setThrust(Number(e.target.value))} className="mt-1 block h-11 w-full accent-purple-400" />
        </label>
        <button type="button" onClick={fly} className={`${main} w-full`}>{t.fly}</button>
        <div role="status" className="min-h-24">
          {flown && (
            <>
              <p className="text-xl font-bold text-white">{flown.result.landing === 'safe' ? t.safe : verdict}</p>
              {flown.result.landing === 'safe' && <p className="mt-1 text-gray-100">{verdict}</p>}
              {flown.result.landing === 'safe' && ideal && (
                <p className="mt-2 text-gray-200">{t.used}: <strong className="text-white">{number(flown.result.fuelUsed)} {t.kg}</strong><br />{t.least}: {number(ideal.fuelUsed)} {t.kg}</p>
              )}
              <p className="mt-2 text-sm text-gray-400">{t.tries}: {tries}</p>
            </>
          )}
        </div>
        {flown?.result.landing === 'safe' && <button type="button" onClick={share} className={plain}>{copied ? t.copied : t.share}</button>}
      </div>
      <DescentGraph
        lang={lang}
        lines={
          flown
            ? [{ name: t.yours, color: '#67e8f9', track: flown.result.track }, ...(flown.result.landing === 'safe' && ideal ? [{ name: t.ideal, color: '#6ee7a8', dashed: true, track: ideal.track }] : [])]
            : [{ name: t.yours, color: 'rgba(103,232,249,0.35)', track: [{ t: 0, h: PLAN_START.h }, { t: 60, h: PLAN_START.h }] }]
        }
      />
    </div>
  )
}
