'use client'

import Link from 'next/link'
import FactOfDay from '@/components/FactOfDay'
import SpaceFlightExperience from '@/components/SpaceFlightExperience'
import Opening, { REPLAY_EVENT } from '@/components/home/Opening'
import JourneyPreview from '@/components/home/JourneyPreview'
import RightNow from '@/components/home/RightNow'
import { arabicHref } from '@/lib/arabicHref'
import { getNavbarEntries, siteMap, type Locale } from '@/data/sitemap'
import summary from '@/public/data/cosmos/summary.json'

const n = new Intl.NumberFormat('en-US')

const COPY = {
  en: {
    eyebrow: 'HalfSPACE',
    title: 'Explore, understand and experience the universe.',
    lead: `Fly from Earth past every planet, out among ${n.format(summary.stars)} real stars, across the Milky Way and ${n.format(summary.galaxies)} mapped galaxies to the edge of the observable universe. Positions are computed for today or measured by telescopes, and every source is named.`,
    start: 'Start exploring',
    topics: 'Browse topics',
    replay: 'Replay the opening',
    sources: 'Planet positions: NASA JPL · Stars: SIMBAD and ESA Gaia · Exoplanets: NASA Exoplanet Archive · Galaxies: 2MASS Redshift Survey · Microwave sky: NASA WMAP',
    preview: 'Rendered live in your browser',
    dataTitle: 'Real data, not decoration',
    dataSub: 'What the explorer draws comes from catalogues and measurements. Where a model has to stand in, the view says so.',
    stats: [
      [n.format(summary.stars), 'stars and brown dwarfs, placed by measured parallax'],
      [n.format(summary.planets), `confirmed exoplanets around ${n.format(summary.planetHosts)} of them`],
      [n.format(summary.masers), 'star-forming regions tracing the Milky Way’s arms'],
      [n.format(summary.localGroupGalaxies), 'galaxies in and around the Local Group'],
      [n.format(summary.galaxies), 'galaxies mapped in 3D by the 2MASS survey'],
      ['10', 'worlds whose positions are computed for the moment you visit'],
    ] as [string, string][],
    todayTitle: 'Today',
    topicsTitle: 'Topics',
    topicsSub: 'Guides, facts and quizzes on every part of space.',
    allPages: 'All pages →',
    moreTitle: 'More ways to explore',
    more: [
      ['/journeys/earth-and-moon', 'Land on the Moon', 'A guided journey: fly the lander yourself, then design a better landing.'],
      ['/play/daily', 'Today’s challenge', 'Put five worlds, stars or discoveries in order. One new puzzle a day.'],
      ['/play', 'Space games', 'Sling a probe around planets, or ride a beam of light to Neptune.'],
      ['/tools/birthday-moon', 'The Moon on your birthday', 'See it as it was the day you were born, and keep the picture.'],
      ['/tonight', 'Tonight’s sky', 'Which planets are up from your city, when, and where to look.'],
      ['/calendar', 'Astronomy calendar', 'Eclipses, meteor showers, full Moons and planets at their best.'],
      ['/tools', 'Astronomy tools', 'Orbit, redshift and time dilation calculators, with the science explained.'],
      ['/space/os', 'HalfSpace OS', 'Physics lab, graphs, notebook and more, side by side. Your projects are saved.'],
      ['/questions', 'Space questions, answered', 'How long to get to Mars? What is in a black hole? Short answers, with sources.'],
      ['/space-journey', 'Space Journey', 'A guided, story-led tour through the cosmos.'],
      ['/halfmap', 'HalfMap', 'Zoom from orbit down to the streets of any place on Earth.'],
    ] as [string, string, string][],
  },
  ar: {
    eyebrow: 'HalfSPACE',
    title: 'استكشف الكون، وافهمه، وعِشه.',
    lead: `سافر من الأرض متجاوزًا كل الكواكب، بين ${n.format(summary.stars)} نجمًا حقيقيًا، عبر درب التبانة و${n.format(summary.galaxies)} مجرة مرسومة على الخريطة، حتى حافة الكون المرئي. المواقع محسوبة لليوم أو مقيسة بالتلسكوبات، وكل مصدر مذكور.`,
    start: 'ابدأ الاستكشاف',
    topics: 'تصفّح الموضوعات',
    replay: 'أعد عرض الافتتاحية',
    sources: 'مواقع الكواكب: مختبر الدفع النفاث (ناسا) · النجوم: SIMBAD ومهمة غايا · الكواكب الخارجية: أرشيف ناسا · المجرات: مسح 2MASS · سماء الموجات الدقيقة: WMAP (ناسا)',
    preview: 'يُرسم مباشرة في متصفحك',
    dataTitle: 'بيانات حقيقية، لا زخرفة',
    dataSub: 'ما يرسمه المستكشف مأخوذ من الفهارس والقياسات. وحيث يحلّ نموذج محلّها، يذكر العرض ذلك.',
    stats: [
      [n.format(summary.stars), 'نجمًا وقزمًا بنيًا في مواقعها المقيسة'],
      [n.format(summary.planets), `كوكبًا خارجيًا مؤكدًا حول ${n.format(summary.planetHosts)} منها`],
      [n.format(summary.masers), 'منطقة تكوّن نجمي ترسم أذرع درب التبانة'],
      [n.format(summary.localGroupGalaxies), 'مجرة في المجموعة المحلية وحولها'],
      [n.format(summary.galaxies), 'مجرة في خريطة ثلاثية الأبعاد من مسح 2MASS'],
      ['10', 'عوالم تُحسب مواقعها للحظة زيارتك'],
    ] as [string, string][],
    todayTitle: 'اليوم',
    topicsTitle: 'الموضوعات',
    topicsSub: 'أدلة وحقائق واختبارات عن كل جزء من الفضاء.',
    allPages: '← كل الصفحات',
    moreTitle: 'طرق أخرى للاستكشاف',
    more: [
      ['/journeys/earth-and-moon', 'اهبط على القمر', 'رحلة مرشدة: قُد المركبة بنفسك ثم صمّم هبوطًا أفضل.'],
      ['/play/daily', 'تحدي اليوم', 'رتّب خمسة عوالم أو نجوم أو اكتشافات. لغز جديد كل يوم.'],
      ['/tools/birthday-moon', 'القمر يوم ولادتك', 'شاهده كما كان يوم ولدت، واحفظ صورته.'],
      ['/tools/age-on-other-planets', 'عمرك على الكواكب', 'كم عمرك على المريخ أو عطارد؟'],
      ['/questions', 'أسئلة الفضاء', 'كم يستغرق السفر إلى المريخ؟ وماذا في الثقب الأسود؟ إجابات قصيرة مع المصادر.'],
      ['/tonight', 'سماء الليلة', 'أي الكواكب تظهر من مدينتك، ومتى، وأين تنظر (بالإنجليزية).'],
      ['/calendar', 'التقويم الفلكي', 'الكسوف والخسوف وزخات الشهب ومواعيد البدر (بالإنجليزية).'],
      ['/space/os', 'HalfSpace OS', 'مختبر فيزياء ورسوم بيانية ودفتر ملاحظات جنبًا إلى جنب، مع حفظ مشاريعك (بالإنجليزية).'],
      ['/experiences', 'تجارب تفاعلية', 'محاكاة ومختبرات وألعاب مبنية على فيزياء حقيقية.'],
      ['/space-journey', 'رحلة الفضاء', 'جولة مُرشدة تحكي قصة الكون.'],
      ['/halfmap', 'HalfMap', 'اقترب من المدار حتى شوارع أي مكان على الأرض.'],
    ] as [string, string, string][],
  },
}

export default function HomePageContent({ locale = 'en', basePath = '' }: { locale: Locale; basePath: string }) {
  const t = locale === 'ar' ? COPY.ar : COPY.en
  const withBase = (href: string) => (basePath && href.startsWith('/') ? arabicHref(href) : href)
  const topics = getNavbarEntries(locale).map((entry) => ({
    ...entry,
    summary: siteMap.find((page) => page.href === entry.href)?.summary,
  }))

  return (
    <div className="relative pb-12">
      <Opening locale={locale} />
      {/* Hero: what HalfSpace is, and the one thing to do first. */}
      <section className="relative overflow-hidden" aria-labelledby="home-title">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(88,28,135,0.35),transparent_60%),radial-gradient(ellipse_at_20%_80%,rgba(30,64,175,0.25),transparent_55%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-32 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:px-8 lg:pb-20 lg:pt-36">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-300">{t.eyebrow}</p>
            <h1 id="home-title" className="mt-4 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              {t.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-300">{t.lead}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {/* The explorer is a separate client bundle without localized routes. */}
              <Link
                href="/universe"
                className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-7 py-4 text-lg font-semibold text-white shadow-lg shadow-purple-900/40 transition-colors hover:from-purple-500 hover:to-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
              >
                {t.start} <span aria-hidden="true">{locale === 'ar' ? '←' : '→'}</span>
              </Link>
              <a
                href="#topics"
                className="rounded-xl border border-white/15 px-6 py-4 text-base font-medium text-gray-200 transition-colors hover:border-purple-400/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
              >
                {t.topics}
              </a>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event(REPLAY_EVENT))}
                className="rounded-xl px-3 py-4 text-base font-medium text-gray-300 underline-offset-4 hover:text-white hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 motion-reduce:hidden"
              >
                {t.replay}
              </button>
            </div>
            <p className="mt-8 max-w-xl text-xs leading-relaxed text-gray-500">{t.sources}</p>
          </div>

          <Link
            href="/universe#earth"
            className="group relative block overflow-hidden rounded-3xl border border-white/10 bg-black shadow-2xl shadow-black/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            aria-label={t.start}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/explorer/earth.jpg"
              alt=""
              width={720}
              height={456}
              className="aspect-[16/10] w-full scale-[1.35] object-cover transition-transform duration-700 group-hover:scale-[1.42] motion-reduce:transition-none"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/85 to-transparent p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-purple-300">HalfSPACE Explorer</p>
                <p className="text-lg font-semibold text-white">Earth → {locale === 'ar' ? 'الكون المرئي' : 'observable universe'}</p>
              </div>
              <span className="flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[11px] text-gray-200">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {t.preview}
              </span>
            </div>
          </Link>
        </div>
      </section>

      <JourneyPreview locale={locale} />

      {/* The numbers behind the explorer, from public/data/cosmos/summary.json. */}
      <section aria-labelledby="data-heading" className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-purple-950/40 via-slate-950/40 to-blue-950/40 p-8 lg:p-10">
          <h2 id="data-heading" className="text-2xl font-bold text-white sm:text-3xl">
            {t.dataTitle}
          </h2>
          <p className="mt-2 max-w-2xl text-gray-300">{t.dataSub}</p>
          <dl className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.stats.map(([value, label]) => (
              <div key={label} className="border-s-2 border-purple-500/50 ps-4">
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span className="block font-mono text-3xl font-semibold text-white">{value}</span>
                  <span className="mt-1 block text-sm text-gray-400">{label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Today: the sky computed for now, and the fact of the day. */}
      <section aria-labelledby="today-heading" className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 id="today-heading" className="text-2xl font-bold text-white sm:text-3xl">
          {t.todayTitle}
        </h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <RightNow locale={locale} />
          <FactOfDay locale={locale} />
        </div>
      </section>

      <section id="topics" aria-labelledby="topics-heading" className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="topics-heading" className="text-2xl font-bold text-white sm:text-3xl">
              {t.topicsTitle}
            </h2>
            <p className="mt-2 text-gray-300">{t.topicsSub}</p>
          </div>
          <Link href={withBase('/all-pages')} className="text-sm font-semibold text-purple-300 hover:text-purple-200">
            {t.allPages}
          </Link>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => (
            <li key={topic.href}>
              <Link
                href={withBase(topic.href)}
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-purple-400/50 hover:bg-white/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <span className="text-lg font-semibold text-white">
                  {topic.name} <span aria-hidden="true" className="text-purple-300 opacity-0 transition-opacity group-hover:opacity-100">{locale === 'ar' ? '←' : '→'}</span>
                </span>
                {topic.summary && locale !== 'ar' && <span className="mt-1 text-sm leading-relaxed text-gray-400">{topic.summary}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="more-heading" className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 id="more-heading" className="text-2xl font-bold text-white sm:text-3xl">
          {t.moreTitle}
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {t.more.map(([href, title, body]) => (
            <li key={href}>
              {/* HalfMap is a separate app (full page load); the others are site pages. */}
              <a
                href={withBase(href)}
                className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-purple-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <span className="text-lg font-semibold text-white">{title}</span>
                <span className="mt-1 text-sm text-gray-400">{body}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <SpaceFlightExperience locale={locale} />
        </div>
      </section>
    </div>
  )
}
