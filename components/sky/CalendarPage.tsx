import Link from 'next/link'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import CalendarList from '@/components/sky/CalendarList'
import type { Locale } from '@/lib/locale'
import { pageHref } from '@/lib/locale'
import { calendar, ECLIPSES, eclipseTitle, SHOWERS } from '@/lib/sky/events'
import { localizedSkyHref, localizeSkyEvent, SHOWER_NAME, skyLocale } from '@/lib/sky/skyCopy'

const from = Date.now()
const events = calendar(from - 86_400_000, Date.UTC(new Date(from).getUTCFullYear() + 2, 0, 1))
const link = 'inline-block py-1 text-purple-300 underline-offset-4 hover:underline'

const COPY: Record<Locale, { calendar: string; intro: (year: number) => string; tonight: string; eclipses: string; showers: string; fullMoons: string; note: string }> = {
  en: {
    calendar: 'Astronomy calendar',
    intro: (year) => `Eclipses, meteor showers, Moon phases and the best times to see each planet, from now to the end of ${year}. For what is up from your city right now, see `,
    tonight: 'tonight’s sky',
    eclipses: 'Coming eclipses',
    showers: 'Meteor showers',
    fullMoons: 'Full Moon dates',
    note: 'Moon phases, seasons and planet events are computed from NASA JPL orbital elements and a lunar theory, usually to within about 15 minutes. Eclipse times and paths follow NASA’s eclipse catalogues, and meteor shower data the International Meteor Organization’s working list.',
  },
  ar: {
    calendar: 'التقويم الفلكي',
    intro: (year) => `الكسوف والخسوف وزخات الشهب وأطوار القمر وأفضل أوقات رؤية كل كوكب، من الآن حتى نهاية ${year}. ولما يظهر من مدينتك الآن، انظر `,
    tonight: 'سماء الليلة',
    eclipses: 'الكسوف والخسوف القادم',
    showers: 'زخات الشهب',
    fullMoons: 'مواعيد البدر',
    note: 'أطوار القمر والفصول وأحداث الكواكب محسوبة من عناصر مدارية لناسا ومختبر الدفع النفاث ومن نظرية قمرية، عادة بدقة نحو 15 دقيقة. ومواعيد الكسوف ومساراته تتبع فهارس ناسا، وبيانات زخات الشهب قائمة المنظمة الدولية للشهب.',
  },
  es: {
    calendar: 'Calendario astronómico',
    intro: (year) => `Eclipses, lluvias de meteoros, fases de la Luna y los mejores momentos para ver cada planeta, desde ahora hasta el final de ${year}. Para lo que se ve ahora desde tu ciudad, mira `,
    tonight: 'el cielo de esta noche',
    eclipses: 'Próximos eclipses',
    showers: 'Lluvias de meteoros',
    fullMoons: 'Fechas de luna llena',
    note: 'Las fases de la Luna, las estaciones y los sucesos de los planetas se calculan con elementos orbitales del JPL de la NASA y una teoría lunar, por lo general con unos 15 minutos de margen. Las horas y trayectorias de los eclipses siguen los catálogos de la NASA, y los datos de lluvias de meteoros la lista de la Organización Internacional de Meteoros.',
  },
  zh: {
    calendar: '天文日历',
    intro: (year) => `从现在到 ${year} 年底的日食、月食、流星雨、月相，以及观看每颗行星的最佳时机。若要看此刻从你的城市能看到什么，请打开`,
    tonight: '今夜星空',
    eclipses: '即将发生的食',
    showers: '流星雨',
    fullMoons: '满月日期',
    note: '月相、季节和行星事件根据 NASA 喷气推进实验室的轨道根数和月球理论计算，通常误差约 15 分钟。食的时间和路径依据 NASA 的食表，流星雨数据依据国际流星组织的工作列表。',
  },
}

export default function CalendarPage({ lang }: { lang: Locale }) {
  const t = COPY[lang]
  const year = new Date(from).getUTCFullYear() + 1
  const base = lang === 'en' ? '/calendar' : `/${lang}/calendar`
  return (
    <div className="relative z-10 mx-auto max-w-4xl px-4 pb-16 pt-28 sm:px-6" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <Breadcrumbs lang={lang} items={[[t.calendar, base]]} />
      <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">{t.calendar}</h1>
      <p className="mt-4 text-lg leading-relaxed text-gray-300">
        {t.intro(year)}
        <Link href={pageHref('/tonight', lang)} className="text-purple-300 underline underline-offset-4">{t.tonight}</Link>
        {lang === 'zh' ? '。' : '.'}
      </p>
      <CalendarList events={events} lang={lang} />

      <div className="mt-16 grid gap-10 sm:grid-cols-2">
        <section aria-labelledby="eclipses">
          <h2 id="eclipses" className="text-2xl font-bold text-white">{t.eclipses}</h2>
          <ul className="mt-3">
            {ECLIPSES.filter((e) => e.time > from).map((e) => (
              <li key={e.slug}>
                <Link href={localizedSkyHref(`/calendar/${e.slug}`, lang) ?? `/calendar/${e.slug}`} className={link}>
                  {localizeSkyEvent({ title: eclipseTitle(e), detail: e.where }, lang).title}, {new Intl.DateTimeFormat(skyLocale(lang), { dateStyle: 'long', timeZone: 'UTC' }).format(e.time)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="showers">
          <h2 id="showers" className="text-2xl font-bold text-white">{t.showers}</h2>
          <ul className="mt-3">
            {SHOWERS.map((s) => <li key={s.slug}><Link href={localizedSkyHref(`/calendar/${s.slug}`, lang) ?? `/calendar/${s.slug}`} className={link}>{SHOWER_NAME[lang][s.name] ?? s.name}</Link></li>)}
            <li><Link href="/calendar/full-moons" className={link}>{t.fullMoons}</Link></li>
          </ul>
        </section>
      </div>
      <p className="mt-12 text-sm leading-relaxed text-gray-400">{t.note}</p>
    </div>
  )
}
