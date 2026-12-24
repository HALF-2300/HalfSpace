'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import type { Locale } from '@/data/sitemap'
import { pageHref } from '@/lib/locale'
import { arabicHref } from '@/lib/arabicHref'
import { CITIES, cityLabel, cityName, findCity, guessCity, type Location } from '@/lib/sky/cities'
import { clockLabel, moonGuide, type MoonGuide } from '@/lib/sky/moonGuide'
import { compass, moonState, planNight } from '@/lib/sky/astro'

const CITY_KEY = 'halfspace_sky_city'
const REMEMBER_KEY = 'halfspace_sky_city_remember'

const PHASE: Record<Locale, Record<string, string>> = {
  en: {},
  ar: {
    'New Moon': 'محاق',
    'Waxing crescent': 'هلال متزايد',
    'First quarter': 'تربيع أول',
    'Waxing gibbous': 'أحدب متزايد',
    'Full Moon': 'بدر',
    'Waning gibbous': 'أحدب متناقص',
    'Last quarter': 'تربيع أخير',
    'Waning crescent': 'هلال متناقص',
  },
  es: {
    'New Moon': 'Luna nueva',
    'Waxing crescent': 'Creciente',
    'First quarter': 'Cuarto creciente',
    'Waxing gibbous': 'Gibosa creciente',
    'Full Moon': 'Luna llena',
    'Waning gibbous': 'Gibosa menguante',
    'Last quarter': 'Cuarto menguante',
    'Waning crescent': 'Menguante',
  },
  zh: {
    'New Moon': '新月',
    'Waxing crescent': '娥眉月',
    'First quarter': '上弦月',
    'Waxing gibbous': '盈凸月',
    'Full Moon': '满月',
    'Waning gibbous': '亏凸月',
    'Last quarter': '下弦月',
    'Waning crescent': '残月',
  },
}

const PLANET: Record<Locale, Record<string, string>> = {
  en: { mercury: 'Mercury', venus: 'Venus', mars: 'Mars', jupiter: 'Jupiter', saturn: 'Saturn', uranus: 'Uranus', neptune: 'Neptune' },
  ar: { mercury: 'عطارد', venus: 'الزهرة', mars: 'المريخ', jupiter: 'المشتري', saturn: 'زحل', uranus: 'أورانوس', neptune: 'نبتون' },
  es: { mercury: 'Mercurio', venus: 'Venus', mars: 'Marte', jupiter: 'Júpiter', saturn: 'Saturno', uranus: 'Urano', neptune: 'Neptuno' },
  zh: { mercury: '水星', venus: '金星', mars: '火星', jupiter: '木星', saturn: '土星', uranus: '天王星', neptune: '海王星' },
}

const COPY = {
  en: {
    kicker: 'Look up from here',
    title: 'Tonight’s sky, computed for your city',
    lead: 'HalfSPACE starts on the ground. Choose a city, see the Moon and the planets that are up, then fly from that same sky into the 3D universe.',
    city: 'City',
    guessed: 'Guessed from your time zone. Choose your city for exact times.',
    moon: 'The Moon',
    lit: 'lit',
    rise: 'Moonrise',
    direction: 'Look',
    evening: 'Evening view',
    noEvening: 'No useful evening view tonight.',
    daylight: 'Moonrise is in daylight. A better look is after sunset, if the Moon is still up.',
    planets: 'Planets up tonight',
    none: 'No bright planet is well placed tonight. The Moon guide still works.',
    best: 'Best look',
    unavailable: 'Sky times are unavailable right now.',
    skies: 'This is where things are, not a promise of clear skies.',
    moonPage: 'Moon from my city',
    tonight: 'Full night sky',
    telescope: 'Find them with a telescope',
    fly: 'Fly from this Moon',
  },
  ar: {
    kicker: 'انظر من هنا',
    title: 'سماء الليلة، محسوبة لمدينتك',
    lead: 'يبدأ HalfSPACE من الأرض. اختر مدينة، وشاهد القمر والكواكب الظاهرة، ثم حلّق من تلك السماء نفسها إلى الكون ثلاثي الأبعاد.',
    city: 'المدينة',
    guessed: 'مُقترحة من منطقتك الزمنية. اختر مدينتك لأوقات أدق.',
    moon: 'القمر',
    lit: 'مضاء',
    rise: 'شروق القمر',
    direction: 'انظر نحو',
    evening: 'رصد مسائي',
    noEvening: 'لا رصد مسائي مفيد الليلة.',
    daylight: 'شروق القمر في وضح النهار. النظرة الأفضل بعد الغروب إن بقي القمر ظاهرًا.',
    planets: 'كواكب ظاهرة الليلة',
    none: 'لا كوكب ساطع في موضع جيد الليلة. دليل القمر ما زال يعمل.',
    best: 'أفضل نظرة',
    unavailable: 'أوقات السماء غير متاحة الآن.',
    skies: 'هذا موقع الأجرام، وليس وعدًا بسماء صافية.',
    moonPage: 'القمر من مدينتي',
    tonight: 'سماء الليل كاملة',
    telescope: 'اعثر عليها بالتلسكوب',
    fly: 'حلّق من هذا القمر',
  },
  es: {
    kicker: 'Mira desde aquí',
    title: 'El cielo de esta noche, calculado para tu ciudad',
    lead: 'HalfSPACE empieza en el suelo. Elige una ciudad, mira la Luna y los planetas que están arriba, y luego vuela desde ese mismo cielo al universo en 3D.',
    city: 'Ciudad',
    guessed: 'Propuesta según tu zona horaria. Elige tu ciudad para horas exactas.',
    moon: 'La Luna',
    lit: 'iluminada',
    rise: 'Salida de la Luna',
    direction: 'Mira hacia',
    evening: 'Vista nocturna',
    noEvening: 'No hay una vista nocturna útil esta noche.',
    daylight: 'La Luna sale de día. Mejor mírala después del atardecer, si sigue arriba.',
    planets: 'Planetas visibles esta noche',
    none: 'Ningún planeta brillante está bien situado esta noche. La guía de la Luna sigue funcionando.',
    best: 'Mejor momento',
    unavailable: 'Las horas del cielo no están disponibles ahora.',
    skies: 'Esto indica dónde están, no promete un cielo despejado.',
    moonPage: 'La Luna desde mi ciudad',
    tonight: 'Cielo nocturno completo',
    telescope: 'Encuéntralos con un telescopio',
    fly: 'Vuela desde esta Luna',
  },
  zh: {
    kicker: '从这里抬头看',
    title: '今夜星空，按你的城市计算',
    lead: 'HalfSPACE 从地面开始。选择一座城市，看月亮和今晚可见的行星，再从同一片天空飞进三维宇宙。',
    city: '城市',
    guessed: '根据你的时区推测。选择城市可得到准确时间。',
    moon: '月球',
    lit: '被照亮',
    rise: '月出',
    direction: '朝向',
    evening: '夜间可见',
    noEvening: '今晚没有合适的夜间观测。',
    daylight: '月亮在白天升起。若日落后仍在天上，那时更适合观看。',
    planets: '今晚可见的行星',
    none: '今晚没有位置很好的亮行星。月亮指南仍然可用。',
    best: '最佳观看',
    unavailable: '此刻无法计算天空时间。',
    skies: '这里显示天体位置，并不保证晴空。',
    moonPage: '从我的城市看月亮',
    tonight: '完整夜空',
    telescope: '用望远镜找到它们',
    fly: '从这轮月亮飞出去',
  },
}

function hrefFor(path: string, locale: Locale) {
  if (locale === 'ar') return arabicHref(path)
  return pageHref(path, locale)
}

function MoonGlyph({ illuminated, waxing }: { illuminated: number; waxing: boolean }) {
  const r = 42
  const k = r * (1 - 2 * illuminated)
  const lit = waxing ? 1 : 0
  const path = `M 52 ${52 - r} A ${r} ${r} 0 0 ${lit} 52 ${52 + r} A ${Math.abs(k)} ${r} 0 0 ${k > 0 ? 1 - lit : lit} 52 ${52 - r} Z`
  return (
    <svg width="104" height="104" viewBox="0 0 104 104" aria-hidden="true">
      <circle cx="52" cy="52" r={r} fill="#1f2433" />
      <path d={path} fill="#e8e4da" />
    </svg>
  )
}

export default function SkyWindow({ locale }: { locale: Locale }) {
  const t = COPY[locale] ?? COPY.en
  const lang = locale === 'ar' ? 'ar' : 'en'
  const clockLocale = locale === 'ar' ? 'ar' : locale === 'es' ? 'es' : locale === 'zh' ? 'zh-CN' : 'en-GB'
  const [city, setCity] = useState<Location | null>(null)
  const [guessed, setGuessed] = useState(true)
  const [now, setNow] = useState(0)

  useEffect(() => {
    let saved: string | null = null
    try {
      saved = localStorage.getItem(REMEMBER_KEY) === '1' ? localStorage.getItem(CITY_KEY) : null
    } catch {
      saved = null
    }
    const known = findCity(saved)
    setCity(known ?? guessCity())
    setGuessed(!known)
    setNow(Date.now())
    const timer = window.setInterval(() => setNow(Date.now()), 60_000)
    return () => window.clearInterval(timer)
  }, [])

  const guide = useMemo<MoonGuide | null>(() => (city && now ? moonGuide(now, city, city.zone) : null), [city, now])
  const night = useMemo(() => (city && now ? planNight(now, city) : null), [city, now])
  const moon = now ? moonState(now) : null
  const planets = night?.sightings.filter((item) => item.visible && item.body !== 'moon') ?? []

  const choose = (slug: string) => {
    const next = findCity(slug)
    if (!next) return
    setCity(next)
    setGuessed(false)
    try {
      localStorage.setItem(REMEMBER_KEY, '1')
      localStorage.setItem(CITY_KEY, next.slug)
    } catch {
      // City stays on this visit only.
    }
  }

  return (
    <section aria-labelledby="sky-window-title" className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.16),transparent_55%),linear-gradient(180deg,rgba(8,15,40,0.92),rgba(15,23,42,0.88))] p-6 shadow-2xl shadow-black/40 sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200">{t.kicker}</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="sky-window-title" className="text-3xl font-bold text-white sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 max-w-2xl text-gray-300">{t.lead}</p>
          </div>
          <label className="block min-w-[16rem] text-sm text-gray-300">
            {t.city}
            <select
              className="mt-2 w-full rounded-xl border border-white/15 bg-black/40 px-3 py-3 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              value={city?.slug ?? ''}
              onChange={(event) => choose(event.target.value)}
            >
              {CITIES.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {cityLabel(item, lang)}
                </option>
              ))}
            </select>
          </label>
        </div>
        {guessed && city && <p className="mt-3 text-sm text-cyan-100/80">{t.guessed}</p>}

        {!guide || !city || !moon ? (
          <p className="mt-8 text-gray-400" role="status">
            …
          </p>
        ) : !guide.available || !guide.today ? (
          <p className="mt-8 text-gray-300">{t.unavailable}</p>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
            <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
              <div className="flex items-center gap-5">
                <MoonGlyph illuminated={moon.illuminated} waxing={moon.waxing} />
                <div>
                  <p className="text-sm text-gray-400">{t.moon}</p>
                  <p className="text-2xl font-semibold text-white">{PHASE[locale][guide.today.phase] ?? guide.today.phase}</p>
                  <p className="text-sm text-gray-300">
                    {Math.round(guide.today.illuminated * 100)}% {t.lit}
                  </p>
                  <p className="mt-1 text-sm text-gray-400">{cityName(city, lang)}</p>
                </div>
              </div>
              <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-gray-500">{t.rise}</dt>
                  <dd className="mt-1 text-lg text-white">{clockLabel(guide.today.rise, city.zone, clockLocale) ?? '—'}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-gray-500">{t.direction}</dt>
                  <dd className="mt-1 text-lg text-white">{guide.today.riseDirection ?? '—'}</dd>
                </div>
              </dl>
              <p className="mt-4 text-sm text-gray-300">
                {guide.today.eveningOpportunity
                  ? `${t.evening}: ${clockLabel(guide.today.eveningStart, city.zone, clockLocale)} – ${clockLabel(guide.today.eveningEnd, city.zone, clockLocale)}`
                  : t.noEvening}
              </p>
              {guide.today.daylightRise && <p className="mt-2 text-sm text-amber-100">{t.daylight}</p>}
            </div>

            <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
              <h3 className="text-lg font-semibold text-white">{t.planets}</h3>
              {planets.length === 0 ? (
                <p className="mt-3 text-sm text-gray-300">{t.none}</p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {planets.map((item) => (
                    <li key={item.body} className="flex items-baseline justify-between gap-3 border-b border-white/5 pb-2">
                      <span className="font-medium text-white">{PLANET[locale][item.body] ?? item.body}</span>
                      <span className="text-right text-sm text-gray-300">
                        {t.best} {clockLabel(item.best, city.zone, clockLocale)}
                        <span className="block text-xs text-gray-500">
                          {compass(item.az)} · {Math.round(item.alt)}°
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        <p className="mt-5 text-xs text-gray-500">{t.skies}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href={hrefFor('/moon-phases', locale)} className="rounded-xl bg-cyan-500/90 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-400">
            {t.moonPage}
          </Link>
          <Link href={hrefFor('/tonight', locale)} className="rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold text-white hover:border-cyan-300/50">
            {t.tonight}
          </Link>
          <Link href={hrefFor('/play/telescope', locale)} className="rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold text-white hover:border-cyan-300/50">
            {t.telescope}
          </Link>
          <a href="/universe#moon" className="rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold text-white hover:border-cyan-300/50">
            {t.fly}
          </a>
        </div>
      </div>
    </section>
  )
}
