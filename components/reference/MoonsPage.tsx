import Link from 'next/link'
import QuietPage from '@/components/QuietPage'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { findReference } from '@/data/reference'
import { WORLDS } from '@/data/reference/solarData'
import { PICTURE_OF, pictureUrl } from '@/data/reference/pictures'
import type { Lang } from '@/data/reference/types'
import { arabicHref } from '@/lib/arabicHref'
import { pageHref, prefixFor } from '@/lib/locale'
import { pageLink } from '@/lib/pageName'
import TopicPicture from './TopicPicture'

const NAMED = [
  { slug: 'moon', parent: 'earth' },
  { slug: 'phobos', parent: 'mars' },
  { slug: 'deimos', parent: 'mars' },
  { slug: 'io', parent: 'jupiter' },
  { slug: 'europa', parent: 'jupiter' },
  { slug: 'ganymede', parent: 'jupiter' },
  { slug: 'callisto', parent: 'jupiter' },
  { slug: 'titan', parent: 'saturn' },
  { slug: 'enceladus', parent: 'saturn' },
  { slug: 'triton', parent: 'neptune' },
  { slug: 'charon', parent: 'pluto' },
] as const

const COUNTS = ['mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'] as const

const T = {
  en: {
    all: 'Solar System',
    title: 'Moons of the Solar System',
    intro: 'A moon is a world that orbits a planet or a dwarf planet. There are hundreds of them. Most are small captured rocks. A few are worlds in their own right, with volcanoes, hidden oceans, or weather.',
    named: 'Named moons with their own pages',
    counts: 'How many moons each world has',
    countsNote: 'Counts for the giant planets keep rising as smaller moons are found. These figures are from 2026.',
    more: 'Where this leads',
    sources: 'Sources',
    checked: 'Facts checked against these sources on 23 December 2026.',
  },
  ar: {
    all: 'النظام الشمسي',
    title: 'أقمار النظام الشمسي',
    intro: 'القمر عالم يدور حول كوكب أو كوكب قزم. والأقمار بالمئات. ومعظمها صخور صغيرة مأسورة. وبعضها عوالم قائمة بذاتها، فيها براكين أو محيطات خفية أو طقس.',
    named: 'أقمار مسماة لها صفحاتها',
    counts: 'كم قمرًا لكل عالم',
    countsNote: 'أعداد أقمار العمالقة ترتفع كلما وُجدت أقمار أصغر. وهذه الأرقام من عام 2026.',
    more: 'إلى أين يقودك هذا؟',
    sources: 'المصادر',
    checked: 'رُوجعت الحقائق على هذه المصادر في 23 ديسمبر 2026.',
  },
  es: {
    all: 'Sistema Solar',
    title: 'Lunas del Sistema Solar',
    intro: 'Una luna es un mundo que orbita un planeta o un planeta enano. Hay cientos. La mayoría son pequeñas rocas capturadas. Unas pocas son mundos por derecho propio, con volcanes, océanos ocultos o clima.',
    named: 'Lunas con nombre y página propia',
    counts: 'Cuántas lunas tiene cada mundo',
    countsNote: 'Las cuentas de los planetas gigantes siguen subiendo a medida que se hallan lunas más pequeñas. Estas cifras son de 2026.',
    more: 'Adónde lleva esto',
    sources: 'Fuentes',
    checked: 'Datos contrastados con estas fuentes el 23 de diciembre de 2026.',
  },
  zh: {
    all: '太阳系',
    title: '太阳系的卫星',
    intro: '卫星是绕行星或矮行星运行的世界。它们有数百颗。大多数是被俘获的小岩石。少数本身就是独立的世界，有火山、隐藏的海洋或天气。',
    named: '有自己页面的命名卫星',
    counts: '每个世界有多少颗卫星',
    countsNote: '随着更小的卫星被发现，巨行星的卫星数目还会上升。这些数字来自2026年。',
    more: '接下来可以看',
    sources: '来源',
    checked: '这些事实已于2026年12月23日对照来源核对。',
  },
}

const SOURCES = [
  ['NASA: Moons of the Solar System', 'https://science.nasa.gov/solar-system/moons/'],
  ['NASA: Planetary fact sheets', 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/'],
  ['NASA: 10 things about marvelous moons', 'https://science.nasa.gov/solar-system/moons/10-things-about-our-solar-systems-most-marvelous-moons/'],
] as const

export default function MoonsPage({ lang }: { lang: Lang }) {
  const t = T[lang]
  const ar = lang === 'ar'
  const href = (slug: string) => `${prefixFor(lang)}/${slug}`
  const heading = 'text-3xl font-bold text-white sm:text-4xl'
  return (
    <article dir={ar ? 'rtl' : 'ltr'} className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6">
      <QuietPage />
      <Breadcrumbs lang={lang} items={[[t.all, href('solar-system')], [t.title, href('solar-system-moons')]]} />
      <header className="mt-6 grid items-center gap-8 lg:grid-cols-2">
        <div>
          <h1 className="text-5xl font-bold text-white sm:text-6xl">{t.title}</h1>
          <p className="mt-5 text-xl leading-relaxed text-gray-100">{t.intro}</p>
        </div>
        <TopicPicture picture={PICTURE_OF.moon} lang={lang} first />
      </header>

      <section aria-labelledby="named" className="mt-14">
        <h2 id="named" className={heading}>{t.named}</h2>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {NAMED.map(({ slug, parent }) => {
            const entry = findReference(slug)
            const picture = PICTURE_OF[slug]
            const name = entry ? entry[lang].title : WORLDS.moon[lang]
            const summary = entry ? entry[lang].summary : findReference('moon')![lang].summary
            return (
              <li key={slug}>
                <Link href={href(slug)} className="flex h-full items-center gap-4 rounded-2xl border border-white/15 bg-[#0a0e27]/70 p-4 hover:border-purple-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={pictureUrl(picture)} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-xl bg-black object-contain" />
                  <span>
                    <span className="block text-xl font-bold text-white">{name}</span>
                    <span className="mt-1 block text-sm text-purple-200">{WORLDS[parent][lang]}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-gray-200">{summary.match(/^.+?[.؟?。](?=\s|$)/)?.[0] ?? summary}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </section>

      <section aria-labelledby="counts" className="mt-14">
        <h2 id="counts" className={heading}>{t.counts}</h2>
        <p className="mt-3 text-gray-200">{t.countsNote}</p>
        <dl className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {COUNTS.map((id) => (
            <div key={id} className="rounded-xl border border-white/10 bg-[#0a0e27]/70 p-4">
              <dt className="text-sm text-gray-300">{WORLDS[id][lang]}</dt>
              <dd className="mt-0.5 text-xl font-bold text-white">{WORLDS[id].moons}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="more" className="mt-14">
        <h2 id="more" className={heading}>{t.more}</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {['/planets', '/moon', '/jupiter', '/saturn', '/questions/how-many-moons-does-each-planet-have', '/universe'].map((path) => (
            <li key={path}><Link href={ar ? arabicHref(path) : pageHref(path, lang)} className="rounded-full border border-white/25 px-4 py-2 text-white hover:bg-white/10">{path === '/universe' ? (lang === 'ar' ? 'الكون بالأبعاد الثلاثية' : lang === 'es' ? 'El universo en 3D' : lang === 'zh' ? '三维宇宙' : 'The universe in 3D') : pageLink(path, lang).name}</Link></li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="sources" className="mt-14">
        <h2 id="sources" className={heading}>{t.sources}</h2>
        <ul className="mt-4 space-y-2">
          {SOURCES.map(([name, url]) => (
            <li key={url}><a href={url} target="_blank" rel="noopener" className="text-purple-200 underline underline-offset-4 hover:text-white">{name}</a></li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-gray-300">{t.checked}</p>
      </section>
    </article>
  )
}
