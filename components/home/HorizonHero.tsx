'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { Locale } from '@/data/sitemap'
import { bodyHorizontal, toHorizontal, type SkyBody } from '@/lib/sky/astro'
import { cityName, findCity, guessCity, type Location } from '@/lib/sky/cities'
import { NAMED_STARS } from '@/lib/sky/namedStars'
import { facingAzimuth, HorizonView, NAKED_EYE_MAG, starColor, starRadius } from '@/lib/sky/horizonView'

/**
 * The home page's first screen: the real sky over the visitor's city at this moment. Stars are the
 * Yale Bright Star Catalogue, placed with the site's own sky maths. The bright line is the horizon:
 * everything above it is the half of the universe you could see, everything below is hidden by Earth.
 */
const CITY_KEY = 'halfspace_sky_city'
const CATALOGUE = '/data/stars/bsc5.json'
const REFRESH_MS = 20_000
const BODIES: { id: SkyBody; color: string; radius: number }[] = [
  { id: 'moon', color: '#f3f0e6', radius: 8 },
  { id: 'venus', color: '#ffffff', radius: 3.6 },
  { id: 'jupiter', color: '#ffe6bd', radius: 3.4 },
  { id: 'mars', color: '#ff8a5c', radius: 3 },
  { id: 'saturn', color: '#f1d9a0', radius: 2.8 },
  { id: 'mercury', color: '#d6d2cc', radius: 2.4 },
]

type Text = {
  kicker: string; lead: string; fly: string; tonight: string; tour: string; left: string; right: string; drag: string
  above: (n: string) => string; facing: string; sunUp: string; loading: string; sky: (city: string) => string; credit: string
  compass: [string, string, string, string]; dirs: string[]; bodies: Record<string, string>
}
const T: Record<Locale, Text> = {
  en: {
    kicker: 'The sky over', lead: 'Earth hides half the universe from you at every moment. This is the half above you now, drawn from real star positions. Turn around, then fly into it.',
    fly: 'Fly into this sky', tonight: 'Tonight from my city', tour: 'Take the tour', left: 'Turn left', right: 'Turn right', drag: 'Drag to turn around',
    above: (n) => `${n} stars above your horizon`, facing: 'Facing', sunUp: 'The Sun is up. These are the stars behind the daylight.', loading: 'Placing the stars…',
    sky: (city) => `The sky over ${city} right now, looking toward the horizon.`, credit: 'Stars: Yale Bright Star Catalogue. Planets: computed for this minute.',
    compass: ['N', 'E', 'S', 'W'], dirs: ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'],
    bodies: { moon: 'Moon', venus: 'Venus', jupiter: 'Jupiter', mars: 'Mars', saturn: 'Saturn', mercury: 'Mercury' },
  },
  ar: {
    kicker: 'السماء فوق', lead: 'تحجب الأرض عنك نصف الكون في كل لحظة. وهذا هو النصف الذي فوقك الآن، مرسومًا من مواقع النجوم الحقيقية. استدر حولك، ثم حلّق فيه.',
    fly: 'حلّق في هذه السماء', tonight: 'الليلة من مدينتي', tour: 'خذ الجولة', left: 'استدر يسارًا', right: 'استدر يمينًا', drag: 'اسحب لتستدير',
    above: (n) => `${n} نجمًا فوق أفقك`, facing: 'الاتجاه', sunUp: 'الشمس مشرقة. وهذه هي النجوم التي يخفيها ضوء النهار.', loading: 'نضع النجوم في مواضعها…',
    sky: (city) => `السماء فوق ${city} الآن، باتجاه الأفق.`, credit: 'النجوم: فهرس ييل للنجوم اللامعة. الكواكب: محسوبة لهذه الدقيقة.',
    compass: ['شمال', 'شرق', 'جنوب', 'غرب'], dirs: ['الشمال', 'الشمال الشرقي', 'الشرق', 'الجنوب الشرقي', 'الجنوب', 'الجنوب الغربي', 'الغرب', 'الشمال الغربي'],
    bodies: { moon: 'القمر', venus: 'الزهرة', jupiter: 'المشتري', mars: 'المريخ', saturn: 'زحل', mercury: 'عطارد' },
  },
  es: {
    kicker: 'El cielo sobre', lead: 'La Tierra te oculta la mitad del universo en todo momento. Esta es la mitad que tienes encima ahora, dibujada con posiciones reales de las estrellas. Gira, y luego vuela hacia ella.',
    fly: 'Volar hacia este cielo', tonight: 'Esta noche desde mi ciudad', tour: 'Hacer el recorrido', left: 'Girar a la izquierda', right: 'Girar a la derecha', drag: 'Arrastra para girar',
    above: (n) => `${n} estrellas sobre tu horizonte`, facing: 'Mirando al', sunUp: 'El Sol está sobre el horizonte. Estas son las estrellas que hay detrás de la luz del día.', loading: 'Colocando las estrellas…',
    sky: (city) => `El cielo sobre ${city} ahora mismo, mirando hacia el horizonte.`, credit: 'Estrellas: Yale Bright Star Catalogue. Planetas: calculados para este minuto.',
    compass: ['N', 'E', 'S', 'O'], dirs: ['norte', 'noreste', 'este', 'sureste', 'sur', 'suroeste', 'oeste', 'noroeste'],
    bodies: { moon: 'Luna', venus: 'Venus', jupiter: 'Júpiter', mars: 'Marte', saturn: 'Saturno', mercury: 'Mercurio' },
  },
  zh: {
    kicker: '此刻的天空：', lead: '每时每刻，地球都替你挡住了一半的宇宙。这是此刻在你头顶的那一半，按真实的恒星位置绘制。转身看看，然后飞进去。',
    fly: '飞进这片天空', tonight: '今晚从我的城市看', tour: '观看导览', left: '向左转', right: '向右转', drag: '拖动以转身',
    above: (n) => `地平线以上有 ${n} 颗恒星`, facing: '面向', sunUp: '太阳在地平线以上。这些是藏在日光背后的星星。', loading: '正在摆放星星…',
    sky: (city) => `${city}此刻的天空，望向地平线。`, credit: '恒星：耶鲁亮星星表。行星：按这一分钟计算。',
    compass: ['北', '东', '南', '西'], dirs: ['北', '东北', '东', '东南', '南', '西南', '西', '西北'],
    bodies: { moon: '月亮', venus: '金星', jupiter: '木星', mars: '火星', saturn: '土星', mercury: '水星' },
  },
}

type Catalogue = { stars: [number, number, number, number][] }
type Placed = { alt: Float32Array; az: Float32Array; mag: Float32Array; color: string[]; above: number }

export default function HorizonHero({ locale, title, withBase, onTour }: { locale: Locale; title: string; withBase: (href: string) => string; onTour: () => void }) {
  const t = T[locale] ?? T.en
  const canvas = useRef<HTMLCanvasElement>(null)
  const words = useRef<HTMLDivElement>(null)
  const catalogue = useRef<Catalogue | null>(null)
  const placed = useRef<Placed | null>(null)
  const drag = useRef<{ x: number; az: number } | null>(null)
  const [city, setCity] = useState<Location | null>(null)
  const [az, setAz] = useState<number | null>(null)
  const [clock, setClock] = useState(0)
  const [above, setAbove] = useState<number | null>(null)
  const [sunUp, setSunUp] = useState(false)
  const [placedAt, setPlacedAt] = useState(0)
  const number = useMemo(() => new Intl.NumberFormat(locale === 'ar' ? 'ar-u-nu-latn' : locale), [locale])

  // Which city: the one chosen on the sky pages, or a guess from the time zone. Nothing is asked for.
  useEffect(() => {
    let chosen: Location | undefined
    try {
      chosen = findCity(localStorage.getItem(CITY_KEY))
    } catch {
      /* A private window: the guess below is used. */
    }
    setCity(chosen ?? guessCity())
    setClock(Date.now())
    const timer = window.setInterval(() => setClock(Date.now()), REFRESH_MS)
    return () => window.clearInterval(timer)
  }, [])

  const bodies = useMemo(() => {
    if (!city || !clock) return []
    return BODIES.map((body) => ({ ...body, ...bodyHorizontal(body.id, clock, city) })).filter((body) => body.alt > 0)
  }, [city, clock])

  // Face the Moon or the brightest planet that is up; otherwise the side of the sky the Sun's path crosses.
  useEffect(() => {
    if (!city || !clock || az !== null) return
    setAz(facingAzimuth(bodies.map((body) => body.az), city.lat))
  }, [city, clock, az, bodies])

  const place = useCallback(() => {
    if (!city || !catalogue.current) return
    const stars = catalogue.current.stars
    const now = Date.now()
    const next: Placed = { alt: new Float32Array(stars.length), az: new Float32Array(stars.length), mag: new Float32Array(stars.length), color: [], above: 0 }
    stars.forEach(([ra, dec, mag, bv], i) => {
      const h = toHorizontal(ra, dec, now, city)
      next.alt[i] = h.alt
      next.az[i] = h.az
      next.mag[i] = mag
      next.color.push(starColor(bv))
      if (h.alt > 0 && mag <= NAKED_EYE_MAG) next.above++
    })
    placed.current = next
    setAbove(next.above)
    setPlacedAt(now)
    setSunUp(bodyHorizontal('sun', now, city).alt > 0)
  }, [city])

  useEffect(() => {
    if (!city) return
    let cancelled = false
    const ready = catalogue.current ? Promise.resolve() : fetch(CATALOGUE).then((r) => r.json()).then((data: Catalogue) => { catalogue.current = data })
    ready.then(() => { if (!cancelled) place() }).catch(() => { /* The page still works without the catalogue; the named stars are drawn. */ })
    return () => { cancelled = true }
  }, [city, clock, place])

  const draw = useCallback(() => {
    const el = canvas.current
    if (!el || !city || az === null) return
    const ratio = Math.min(2, window.devicePixelRatio || 1)
    const [w, h] = [el.clientWidth, el.clientHeight]
    if (el.width !== Math.round(w * ratio) || el.height !== Math.round(h * ratio)) {
      el.width = Math.round(w * ratio)
      el.height = Math.round(h * ratio)
    }
    const ctx = el.getContext('2d')
    if (!ctx) return
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    ctx.clearRect(0, 0, w, h)
    // The horizon sits just above the words, so the sky is above and the text rests on the ground.
    const wordsTop = words.current ? words.current.getBoundingClientRect().top - el.getBoundingClientRect().top : h * 0.58
    const view = new HorizonView(w, h, az, undefined, undefined, Math.max(h * 0.22, Math.min(h * 0.62, wordsTop - 28)))

    // The ground: the half of the universe that Earth is hiding.
    const line = view.horizon()
    ctx.beginPath()
    line.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
    ctx.lineTo(w + 40, h + 40)
    ctx.lineTo(-40, h + 40)
    ctx.closePath()
    const ground = ctx.createLinearGradient(0, view.horizonY, 0, h)
    ground.addColorStop(0, 'rgba(10,9,14,0.96)')
    ground.addColorStop(1, 'rgba(2,2,5,1)')
    ctx.fillStyle = ground
    ctx.fill()

    const stars = placed.current
    if (stars) {
      for (let i = 0; i < stars.alt.length; i++) {
        const p = view.project(stars.alt[i], stars.az[i])
        if (!p || p[0] < -4 || p[0] > w + 4 || p[1] < -4 || p[1] > h + 4) continue
        const hidden = stars.alt[i] < 0
        const mag = stars.mag[i]
        const r = starRadius(mag)
        ctx.globalAlpha = (hidden ? 0.16 : 1) * Math.max(0.25, Math.min(1, 1.25 - mag / 6.5))
        ctx.fillStyle = stars.color[i]
        if (mag < 1.6 && !hidden) {
          const glow = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r * 5)
          glow.addColorStop(0, stars.color[i])
          glow.addColorStop(0.25, 'rgba(255,255,255,0.35)')
          glow.addColorStop(1, 'rgba(255,255,255,0)')
          ctx.fillStyle = glow
          ctx.beginPath()
          ctx.arc(p[0], p[1], r * 5, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = stars.color[i]
        }
        if (r < 0.9) ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2)
        else {
          ctx.beginPath()
          ctx.arc(p[0], p[1], r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
    }

    // The horizon itself: one warm line, the edge between the two halves.
    const stroke = (width: number, alpha: number) => {
      ctx.beginPath()
      line.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
      ctx.lineWidth = width
      ctx.strokeStyle = `rgba(255,190,120,${alpha})`
      ctx.stroke()
    }
    stroke(26, 0.035)
    stroke(9, 0.07)
    stroke(1.25, 0.9)

    const family = getComputedStyle(document.body).fontFamily
    ctx.textAlign = 'center'
    ctx.font = `600 11px ${family}`
    ctx.fillStyle = 'rgba(255,214,170,0.75)'
    for (let k = 0; k < 8; k++) {
      const p = view.project(0, k * 45)
      if (!p || p[0] < 20 || p[0] > w - 20) continue
      ctx.fillRect(p[0] - 0.5, p[1], 1, k % 2 ? 5 : 9)
      if (k % 2 === 0) ctx.fillText(t.compass[k / 2], p[0], p[1] + 24)
    }

    const label = (text: string, x: number, y: number, strong: boolean) => {
      ctx.font = `${strong ? 600 : 500} ${strong ? 13 : 12}px ${family}`
      ctx.textAlign = 'start'
      ctx.direction = locale === 'ar' ? 'rtl' : 'ltr'
      ctx.fillStyle = strong ? 'rgba(255,246,228,0.95)' : 'rgba(226,232,255,0.62)'
      ctx.fillText(text, x + (locale === 'ar' ? -10 : 10), y + 4)
    }
    for (const star of NAMED_STARS) {
      const hrz = toHorizontal(star.ra, star.dec, clock || Date.now(), city)
      if (hrz.alt < 4) continue
      const p = view.project(hrz.alt, hrz.az)
      if (!p || p[0] < 30 || p[0] > w - 90 || p[1] < 90) continue
      if (!stars) {
        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(p[0], p[1], 1.8, 0, Math.PI * 2)
        ctx.fill()
      }
      label(star.names[locale] ?? star.names.en, p[0], p[1], false)
    }
    for (const body of bodies) {
      const p = view.project(body.alt, body.az)
      if (!p || p[0] < 0 || p[0] > w) continue
      const glow = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], body.radius * 4)
      glow.addColorStop(0, body.color)
      glow.addColorStop(0.3, 'rgba(255,240,210,0.28)')
      glow.addColorStop(1, 'rgba(255,240,210,0)')
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(p[0], p[1], body.radius * 4, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = body.color
      ctx.beginPath()
      ctx.arc(p[0], p[1], body.radius, 0, Math.PI * 2)
      ctx.fill()
      label(t.bodies[body.id], p[0] + (locale === 'ar' ? -body.radius : body.radius), p[1], true)
    }
  }, [az, bodies, city, clock, locale, t])

  useEffect(() => {
    draw()
    const el = canvas.current
    if (!el) return
    const observer = new ResizeObserver(() => draw())
    observer.observe(el)
    // The words move when the typeface arrives or the window changes; the horizon follows them.
    if (words.current?.parentElement) observer.observe(words.current.parentElement)
    return () => observer.disconnect()
  }, [draw, placedAt])

  const turn = (by: number) => setAz((now) => (((now ?? 180) + by) % 360 + 360) % 360)
  const time = city && clock ? new Intl.DateTimeFormat(locale === 'ar' ? 'ar-u-nu-latn' : locale, { hour: '2-digit', minute: '2-digit', timeZone: city.zone }).format(clock) : ''
  const where = city ? cityName(city, locale === 'ar' ? 'ar' : 'en') : ''
  const direction = az === null ? '' : t.dirs[Math.round(az / 45) % 8]

  return (
    <section aria-labelledby="home-title" className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#04050b]">
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[radial-gradient(120%_70%_at_50%_100%,rgba(255,170,90,0.10),transparent_60%),linear-gradient(to_bottom,#03040a,#070a18_55%,#0b0d1c)]" />
      <canvas
        ref={canvas}
        role="img"
        aria-label={where ? t.sky(where) : t.loading}
        className="absolute inset-0 -z-10 h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
        onPointerDown={(e) => {
          if (az === null) return
          drag.current = { x: e.clientX, az }
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          if (!drag.current) return
          const width = e.currentTarget.clientWidth || 1
          setAz((((drag.current.az - ((e.clientX - drag.current.x) / width) * 110) % 360) + 360) % 360)
        }}
        onPointerUp={() => { drag.current = null }}
        onPointerCancel={() => { drag.current = null }}
      />

      <div className="pointer-events-none relative mx-auto w-full max-w-7xl px-5 pb-20 pt-[34svh] sm:px-8 sm:pb-10 sm:pt-40">
        <p ref={words} className="font-mono text-xs uppercase tracking-[0.28em] text-starlight/80 rtl:font-sans rtl:text-sm rtl:tracking-normal" aria-live="polite">
          {where ? <>{t.kicker} <span className="text-starlight">{where}</span>{time && <> · {time}</>}</> : t.loading}
        </p>
        <h1 id="home-title" className="mt-4 max-w-4xl font-display text-[2.6rem] font-medium leading-[1.04] tracking-[-0.01em] text-white rtl:leading-[1.25] rtl:tracking-normal sm:text-6xl xl:text-7xl">
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">{t.lead}</p>
        <div className="pointer-events-auto mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
          {/* The explorer is one client bundle without localized routes. */}
          <Link href="/universe" className="rounded-full bg-starlight px-7 py-3.5 text-base font-semibold text-[#0a0b14] transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black">
            {t.fly} <span aria-hidden="true">{locale === 'ar' ? '←' : '→'}</span>
          </Link>
          <Link href={withBase('/tonight')} className="rounded-full border border-starlight/40 px-6 py-3.5 text-base font-medium text-starlight transition-colors hover:border-starlight hover:bg-starlight/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-starlight">
            {t.tonight}
          </Link>
          <button type="button" onClick={onTour} className="py-2 text-base text-slate-300 underline decoration-slate-500 underline-offset-4 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-starlight motion-reduce:hidden">
            {t.tour}
          </button>
        </div>
        <div className="pointer-events-auto mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-sm text-slate-400">
          <p>
            {above !== null && <span className="text-slate-200">{t.above(number.format(above))}</span>}
            {above !== null && direction && ' · '}
            {direction && <>{t.facing} {direction}</>}
            {sunUp && <span className="block text-slate-400 sm:inline"> <span className="hidden sm:inline">· </span>{t.sunUp}</span>}
          </p>
          <div className="flex items-center gap-2 sm:pe-20">
            <span className="hidden text-xs text-slate-500 sm:inline">{t.drag}</span>
            <button type="button" onClick={() => turn(-30)} aria-label={t.left} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-slate-200 hover:border-starlight/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-starlight"><span aria-hidden="true">‹</span></button>
            <button type="button" onClick={() => turn(30)} aria-label={t.right} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-slate-200 hover:border-starlight/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-starlight"><span aria-hidden="true">›</span></button>
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-500">{t.credit}</p>
      </div>
    </section>
  )
}
