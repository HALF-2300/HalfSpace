'use client'

import Link from 'next/link'
import { useMemo } from 'react'
import { bodyHorizontal } from '@/lib/sky/astro'
import { cityLabel } from '@/lib/sky/cities'
import type { Locale } from '@/lib/locale'
import { pageHref } from '@/lib/locale'
import { useSkyPlace } from './useSkyPlace'

const COPY = {
  en: {
    loading: 'Finding your place in space…',
    city: 'City',
    here: 'Your location',
    useLocation: 'Use my location',
    noGeo: 'This browser cannot share a location.',
    finding: 'Finding your location…',
    noPlace: 'The location could not be read. Choose a city instead.',
    day: 'Your city is on the day side of Earth.',
    night: 'Your city is on the night side of Earth.',
    lead: 'You are not looking at space from nowhere. You are standing on a turning world, in one half of the sky, inside a long address.',
    steps: [
      ['Your city', 'The ground under you, turning with Earth once a day.'],
      ['Earth', 'A rocky planet 12,756 km across, with one large Moon.'],
      ['The Solar System', 'The Sun and the worlds bound to it, out to the Oort Cloud.'],
      ['The Orion Arm', 'A spur of the Milky Way, where the Sun sits between larger arms.'],
      ['The Milky Way', 'A barred spiral about 100,000 light-years across.'],
      ['The Local Group', 'The Milky Way, Andromeda, and dozens of smaller galaxies.'],
      ['The observable universe', 'Everything whose light has had time to reach us: about 93 billion light-years across.'],
    ],
    half: 'See your half of the sky',
    light: 'See how old the light is',
    fly: 'Fly out in 3D',
  },
  ar: {
    loading: 'جارٍ تحديد مكانك في الفضاء…',
    city: 'المدينة',
    here: 'موقعك',
    useLocation: 'استخدم موقعي',
    noGeo: 'هذا المتصفح لا يستطيع مشاركة الموقع.',
    finding: 'جارٍ تحديد موقعك…',
    noPlace: 'تعذّر قراءة الموقع. اختر مدينة بدلًا من ذلك.',
    day: 'مدينتك على الجانب النهاري من الأرض.',
    night: 'مدينتك على الجانب الليلي من الأرض.',
    lead: 'أنت لا تنظر إلى الفضاء من لا مكان. أنت واقف على عالم يدور، في نصف واحد من السماء، داخل عنوان طويل.',
    steps: [
      ['مدينتك', 'الأرض تحتك، تدور مع الأرض مرة كل يوم.'],
      ['الأرض', 'كوكب صخري قطره 12,756 كم، وله قمر كبير واحد.'],
      ['النظام الشمسي', 'الشمس والعوالم المرتبطة بها، حتى سحابة أورت.'],
      ['ذراع الجبار', 'نتوء من درب التبانة، حيث تقع الشمس بين أذرع أكبر.'],
      ['درب التبانة', 'مجرة حلزونية ضلعية عرضها نحو 100,000 سنة ضوئية.'],
      ['المجموعة المحلية', 'درب التبانة والمرأة المسلسلة وعشرات المجرات الأصغر.'],
      ['الكون المرئي', 'كل ما وصلنا ضوءه: عرضه نحو 93 مليار سنة ضوئية.'],
    ],
    half: 'انظر نصف سمائك',
    light: 'اعرف عمر الضوء',
    fly: 'حلّق بالأبعاد الثلاثية',
  },
  es: {
    loading: 'Buscando tu lugar en el espacio…',
    city: 'Ciudad',
    here: 'Tu ubicación',
    useLocation: 'Usar mi ubicación',
    noGeo: 'Este navegador no puede compartir la ubicación.',
    finding: 'Buscando tu ubicación…',
    noPlace: 'No se pudo leer la ubicación. Elige una ciudad.',
    day: 'Tu ciudad está en el lado diurno de la Tierra.',
    night: 'Tu ciudad está en el lado nocturno de la Tierra.',
    lead: 'No miras el espacio desde ningún sitio. Estás de pie en un mundo que gira, en una mitad del cielo, dentro de una dirección larga.',
    steps: [
      ['Tu ciudad', 'El suelo bajo tus pies, que gira con la Tierra una vez al día.'],
      ['La Tierra', 'Un planeta rocoso de 12.756 km de diámetro, con una Luna grande.'],
      ['El Sistema Solar', 'El Sol y los mundos ligados a él, hasta la nube de Oort.'],
      ['El brazo de Orión', 'Un espolón de la Vía Láctea, donde el Sol está entre brazos mayores.'],
      ['La Vía Láctea', 'Una espiral barrada de unos 100.000 años luz de diámetro.'],
      ['El Grupo Local', 'La Vía Láctea, Andrómeda y docenas de galaxias menores.'],
      ['El universo observable', 'Todo aquello cuya luz ha tenido tiempo de llegarnos: unos 93.000 millones de años luz de diámetro.'],
    ],
    half: 'Mira tu mitad del cielo',
    light: 'Mira qué edad tiene la luz',
    fly: 'Vuela en 3D',
  },
  zh: {
    loading: '正在确定你在太空中的位置…',
    city: '城市',
    here: '你的位置',
    useLocation: '使用我的位置',
    noGeo: '此浏览器无法共享位置。',
    finding: '正在查找你的位置…',
    noPlace: '无法读取位置。请改选一座城市。',
    day: '你的城市在地球的昼半球。',
    night: '你的城市在地球的夜半球。',
    lead: '你并不是从虚空里看太空。你站在一个转动的世界上，只看见半边天空，处在一长串地址之中。',
    steps: [
      ['你的城市', '脚下的地面，随地球每天转一圈。'],
      ['地球', '直径 12,756 公里的岩石行星，有一颗大卫星。'],
      ['太阳系', '太阳和被它束缚的世界，一直延伸到奥尔特云。'],
      ['猎户臂', '银河的一条支臂，太阳位于更大旋臂之间。'],
      ['银河系', '直径约 10 万光年的棒旋星系。'],
      ['本星系群', '银河系、仙女座星系，以及几十座较小的星系。'],
      ['可观测宇宙', '光来得及到达我们的一切：直径约 930 亿光年。'],
    ],
    half: '看你的半边天空',
    light: '看光有多老',
    fly: '在三维中飞出去',
  },
} as const

export default function YouAreHereClient({ lang = 'en' }: { lang?: Locale }) {
  const t = COPY[lang]
  const { location, now, message, choose, useMyLocation, cities } = useSkyPlace()
  const place = useMemo(() => (location ? { lat: location.lat, lon: location.lon } : null), [location])
  const sunAlt = place && now ? bodyHorizontal('sun', now, place).alt : null

  if (!location || sunAlt === null) {
    return <div className="flex min-h-[50vh] items-center justify-center text-gray-300" role="status">{t.loading}</div>
  }

  const button = 'min-h-11 rounded-xl border border-white/20 px-4 text-sm font-medium text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300'
  const cityName = location.slug === 'here' ? t.here : lang === 'ar' ? cityLabel(location, 'ar') : `${location.name}, ${location.country}`
  const steps = t.steps.map((step, index) => (index === 0 ? [cityName, step[1]] : step))

  return (
    <div className="relative z-10 mx-auto max-w-3xl px-4 pb-16 pt-28 sm:px-6" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-300">HalfSPACE</p>
      <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">{lang === 'ar' ? 'أنت هنا' : lang === 'es' ? 'Estás aquí' : lang === 'zh' ? '你在这里' : 'You are here'}</h1>
      <p className="mt-4 text-lg leading-relaxed text-gray-300">{t.lead}</p>
      <p className="mt-3 text-base font-medium text-white">{sunAlt > 0 ? t.day : t.night}</p>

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

      <ol className="mt-10 space-y-0">
        {steps.map(([title, body], index) => (
          <li key={title} className="relative border-s-2 border-purple-500/40 ps-6 pb-8 last:pb-0">
            <span className="absolute -start-[9px] top-1 h-4 w-4 rounded-full bg-purple-400" />
            <p className="text-xs font-semibold uppercase tracking-widest text-purple-300">{index === 0 ? (lang === 'ar' ? 'الآن' : lang === 'es' ? 'Ahora' : lang === 'zh' ? '此刻' : 'Now') : `${index + 1}`}</p>
            <h2 className="mt-1 text-2xl font-bold text-white">{title}</h2>
            <p className="mt-1 text-gray-300">{body}</p>
          </li>
        ))}
      </ol>

      <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-purple-300">
        <Link href={pageHref('/half', lang)} className="hover:text-purple-200">{t.half}</Link>
        <Link href={pageHref('/light-now', lang)} className="hover:text-purple-200">{t.light}</Link>
        <Link href="/universe" className="hover:text-purple-200">{t.fly}</Link>
      </p>
    </div>
  )
}
