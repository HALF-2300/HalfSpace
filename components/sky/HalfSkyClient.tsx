'use client'

import Link from 'next/link'
import { useMemo } from 'react'
import { cityLabel } from '@/lib/sky/cities'
import { halfSky, type HalfObject } from '@/lib/sky/halfSky'
import { ANDROMEDA, NAMED_STARS } from '@/lib/sky/namedStars'
import { skyCompass, skyPlanet } from '@/lib/sky/skyCopy'
import type { Locale } from '@/lib/locale'
import { pageHref } from '@/lib/locale'
import { useSkyPlace } from './useSkyPlace'

const COPY = {
  en: {
    loading: 'Working out your half of the sky…',
    city: 'City',
    here: 'Your location',
    useLocation: 'Use my location',
    noGeo: 'This browser cannot share a location.',
    finding: 'Finding your location…',
    noPlace: 'The location could not be read. Choose a city instead.',
    guessed: (city: string) => `Showing ${city} from your time zone. Choose another city if that is not yours.`,
    day: 'The Sun is above your horizon, so this is the daytime half. The stars are still there; the sky is just too bright to show them.',
    night: 'The Sun is below your horizon. This is the half you can look into tonight.',
    above: 'Above you now',
    below: 'The other half, under your feet',
    zenith: 'Straight up',
    horizon: 'Horizon',
    north: 'N',
    emptyAbove: 'Nothing in this list is above the horizon right now.',
    how: 'HalfSPACE is named for this: at any moment, Earth hides half the universe from you. The other half is over someone else’s horizon. Positions come from the same sky calculations as Tonight’s sky.',
    light: 'How old is the light arriving now?',
    tonight: 'Tonight’s sky',
    hereNow: 'You are here',
  },
  ar: {
    loading: 'جارٍ حساب نصف سمائك…',
    city: 'المدينة',
    here: 'موقعك',
    useLocation: 'استخدم موقعي',
    noGeo: 'هذا المتصفح لا يستطيع مشاركة الموقع.',
    finding: 'جارٍ تحديد موقعك…',
    noPlace: 'تعذّر قراءة الموقع. اختر مدينة بدلًا من ذلك.',
    guessed: (city: string) => `نعرض ${city} حسب منطقتك الزمنية. اختر مدينة أخرى إن لم تكن مدينتك.`,
    day: 'الشمس فوق أفقك، فهذا نصف النهار. النجوم ما زالت هناك، لكن السماء أسطع من أن تُظهرها.',
    night: 'الشمس تحت أفقك. هذا النصف الذي تستطيع النظر إليه الليلة.',
    above: 'فوقك الآن',
    below: 'النصف الآخر، تحت قدميك',
    zenith: 'فوق رأسك',
    horizon: 'الأفق',
    north: 'ش',
    emptyAbove: 'لا شيء من هذه القائمة فوق الأفق الآن.',
    how: 'اسم HalfSPACE من هذا: في أي لحظة تخفي الأرض عنك نصف الكون. والنصف الآخر فوق أفق شخص آخر. المواقع من حسابات سماء الليلة نفسها.',
    light: 'كم عمر الضوء الذي يصل الآن؟',
    tonight: 'سماء الليلة',
    hereNow: 'أنت هنا',
  },
  es: {
    loading: 'Calculando tu mitad del cielo…',
    city: 'Ciudad',
    here: 'Tu ubicación',
    useLocation: 'Usar mi ubicación',
    noGeo: 'Este navegador no puede compartir la ubicación.',
    finding: 'Buscando tu ubicación…',
    noPlace: 'No se pudo leer la ubicación. Elige una ciudad.',
    guessed: (city: string) => `Mostrando ${city} según tu zona horaria. Elige otra ciudad si no es la tuya.`,
    day: 'El Sol está sobre tu horizonte, así que esta es la mitad diurna. Las estrellas siguen ahí; el cielo solo está demasiado brillante.',
    night: 'El Sol está bajo tu horizonte. Esta es la mitad a la que puedes mirar esta noche.',
    above: 'Sobre ti ahora',
    below: 'La otra mitad, bajo tus pies',
    zenith: 'Justo arriba',
    horizon: 'Horizonte',
    north: 'N',
    emptyAbove: 'Nada de esta lista está sobre el horizonte ahora.',
    how: 'HalfSPACE se llama así por esto: en cualquier momento, la Tierra te oculta la mitad del universo. La otra mitad está sobre el horizonte de otra persona. Las posiciones salen de los mismos cálculos que el cielo de esta noche.',
    light: '¿Qué edad tiene la luz que llega ahora?',
    tonight: 'El cielo de esta noche',
    hereNow: 'Estás aquí',
  },
  zh: {
    loading: '正在计算你的半边天空…',
    city: '城市',
    here: '你的位置',
    useLocation: '使用我的位置',
    noGeo: '此浏览器无法共享位置。',
    finding: '正在查找你的位置…',
    noPlace: '无法读取位置。请改选一座城市。',
    guessed: (city: string) => `正按你的时区显示${city}。如果不是你的城市，请另选。`,
    day: '太阳在你的地平线之上，所以这是白天的那一半。星星仍在那里，只是天空太亮。',
    night: '太阳在你的地平线之下。这是你今晚能望进去的那一半。',
    above: '此刻在你上方',
    below: '另一半，在你脚下',
    zenith: '头顶',
    horizon: '地平线',
    north: '北',
    emptyAbove: '这份列表里此刻没有天体在地平线之上。',
    how: 'HalfSPACE 的名字来自这一点：任何时刻，地球都挡住了宇宙的一半。另一半在别人的地平线之上。位置与今夜星空使用同一套计算。',
    light: '此刻到达的光有多老？',
    tonight: '今夜星空',
    hereNow: '你在这里',
  },
} as const

function labelOf(item: HalfObject, lang: Locale) {
  if (item.kind === 'body') return skyPlanet(item.id as 'sun', lang)
  if (item.id === 'andromeda') return ANDROMEDA.names[lang]
  return NAMED_STARS.find((star) => star.id === item.id)?.names[lang] ?? item.id
}

function Dome({ items, lang, north }: { items: HalfObject[]; lang: Locale; north: string }) {
  const size = 360
  const cx = size / 2
  const cy = size / 2
  const radius = 150
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="mx-auto h-auto w-full max-w-md" role="img" aria-label={COPY[lang].above}>
      <circle cx={cx} cy={cy} r={radius} fill="#070b22" stroke="rgba(196,181,253,0.45)" strokeWidth="2" />
      <circle cx={cx} cy={cy} r={radius * 0.66} fill="none" stroke="rgba(255,255,255,0.08)" />
      <circle cx={cx} cy={cy} r={radius * 0.33} fill="none" stroke="rgba(255,255,255,0.08)" />
      <text x={cx} y={18} textAnchor="middle" fill="#c4b5fd" fontSize="12">{north}</text>
      <text x={cx} y={cy + 4} textAnchor="middle" fill="#94a3b8" fontSize="11">{COPY[lang].zenith}</text>
      {items.map((item) => {
        const r = ((90 - Math.max(item.alt, 0)) / 90) * radius
        const az = (item.az * Math.PI) / 180
        const x = cx + r * Math.sin(az)
        const y = cy - r * Math.cos(az)
        const bright = item.kind === 'body'
        return (
          <g key={item.id}>
            <circle cx={x} cy={y} r={bright ? 5 : 3.2} fill={item.id === 'sun' ? '#fbbf24' : item.id === 'moon' ? '#e2e8f0' : bright ? '#93c5fd' : '#f8fafc'} />
            {(bright || item.kind === 'galaxy') && <text x={x + 7} y={y - 6} fill="#e5e7eb" fontSize="10">{labelOf(item, lang)}</text>}
          </g>
        )
      })}
    </svg>
  )
}

export default function HalfSkyClient({ lang = 'en' }: { lang?: Locale }) {
  const t = COPY[lang]
  const { location, guessed, now, message, choose, useMyLocation, cities } = useSkyPlace()
  const place = useMemo(() => (location ? { lat: location.lat, lon: location.lon } : null), [location])
  const sky = useMemo(() => (place && now ? halfSky(now, place) : null), [place, now])

  if (!location || !sky) {
    return <div className="flex min-h-[50vh] items-center justify-center text-gray-300" role="status">{t.loading}</div>
  }

  const button = 'min-h-11 rounded-xl border border-white/20 px-4 text-sm font-medium text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300'
  const cityName = location.slug === 'here' ? t.here : lang === 'ar' ? cityLabel(location, 'ar') : `${location.name}, ${location.country}`

  return (
    <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-300">HalfSPACE</p>
      <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">{lang === 'ar' ? 'نصف سمائك الآن' : lang === 'es' ? 'Tu mitad del cielo, ahora' : lang === 'zh' ? '此刻你的半边天空' : 'Your half of the sky, right now'}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-300">{sky.sunUp ? t.day : t.night}</p>
      {guessed && <p className="mt-3 text-sm text-amber-200">{t.guessed(cityName)}</p>}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <label className="min-w-0 flex-1 basis-56">
          <span className="sr-only">{t.city}</span>
          <select
            value={location.slug}
            onChange={(e) => choose(cities.find((city) => city.slug === e.target.value) ?? location)}
            className="h-11 w-full rounded-xl border border-white/20 bg-[#10153a] px-3 text-sm text-white"
          >
            {location.slug === 'here' && <option value="here">{t.here}</option>}
            {cities.map((city) => (
              <option key={city.slug} value={city.slug}>
                {lang === 'ar' ? cityLabel(city, 'ar') : `${city.name}, ${city.country}`}
              </option>
            ))}
          </select>
        </label>
        <button type="button" onClick={() => useMyLocation(t)} className={button}>{t.useLocation}</button>
      </div>
      {message && <p className="mt-2 text-sm text-gray-400">{message}</p>}

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
          <Dome items={sky.above} lang={lang} north={t.north} />
          <p className="mt-2 text-center text-xs text-gray-500">{t.horizon}</p>
        </div>
        <div className="space-y-6">
          <section>
            <h2 className="text-xl font-bold text-white">{t.above}</h2>
            {sky.above.length === 0 ? <p className="mt-2 text-gray-400">{t.emptyAbove}</p> : (
              <ul className="mt-3 space-y-2">
                {sky.above.map((item) => (
                  <li key={item.id} className="flex items-baseline justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2">
                    <span className="font-medium text-white">{labelOf(item, lang)}</span>
                    <span className="text-sm text-gray-400">{Math.round(item.alt)}° · {skyCompass(item.az, lang)}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
          <section>
            <h2 className="text-xl font-bold text-white">{t.below}</h2>
            <ul className="mt-3 space-y-2">
              {sky.below.map((item) => (
                <li key={item.id} className="flex items-baseline justify-between gap-3 rounded-xl border border-white/5 px-4 py-2 text-gray-400">
                  <span>{labelOf(item, lang)}</span>
                  <span className="text-sm">{Math.round(item.alt)}°</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <p className="mt-10 max-w-3xl leading-relaxed text-gray-300">{t.how}</p>
      <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-purple-300">
        <Link href={pageHref('/light-now', lang)} className="hover:text-purple-200">{t.light}</Link>
        <Link href={pageHref('/tonight', lang)} className="hover:text-purple-200">{t.tonight}</Link>
        <Link href={pageHref('/you-are-here', lang)} className="hover:text-purple-200">{t.hereNow}</Link>
      </p>
    </div>
  )
}
