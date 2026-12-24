import Link from 'next/link'
import QuietPage from '@/components/QuietPage'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { findReference } from '@/data/reference'
import { WORLDS } from '@/data/reference/solarData'
import { PICTURE_OF, pictureUrl } from '@/data/reference/pictures'
import type { Lang } from '@/data/reference/types'
import { pageLink } from '@/lib/pageName'
import Lab from './labs'
import PlanetMeasures from './PlanetMeasures'
import TopicPicture from './TopicPicture'

const IDS = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'] as const
const T = {
  en: { all: 'Solar System', title: 'The planets', compare: 'Compare the planets', intro: 'Eight planets circle the Sun. The four nearest are small and rocky, the four farthest are giants made mostly of gas and fluid. In order from the Sun:', compareIntro: 'Choose something to measure and see how the eight planets differ. Then put any two worlds side by side at their true sizes.', order: 'In order from the Sun', measure: 'Measure them', side: 'Side by side', more: 'Where this leads', source: 'Values from', moons: 'Moon counts from', memory: 'A way to remember the order: My Very Educated Mother Just Served Us Noodles.' },
  ar: { all: 'النظام الشمسي', title: 'الكواكب', compare: 'قارن بين الكواكب', intro: 'تدور حول الشمس ثمانية كواكب. الأربعة القريبة صغيرة وصخرية، والأربعة البعيدة عمالقة معظمها غاز وسوائل. وهذا ترتيبها من الشمس:', compareIntro: 'اختر ما تريد قياسه لترى كيف تختلف الكواكب الثمانية. ثم ضع أي عالمين جنبًا إلى جنب بحجميهما الحقيقيين.', order: 'ترتيبها من الشمس', measure: 'قِسها', side: 'جنبًا إلى جنب', more: 'إلى أين يقودك هذا؟', source: 'القيم من', moons: 'وأعداد الأقمار من', memory: 'الأربعة الأولى صخرية: عطارد فالزهرة فالأرض فالمريخ، ثم العمالقة: المشتري فزحل فأورانوس فنبتون.' },
  es: { all: 'Sistema Solar', title: 'Los planetas', compare: 'Compara los planetas', intro: 'Ocho planetas giran alrededor del Sol. Los cuatro más cercanos son pequeños y rocosos; los cuatro más lejanos son gigantes hechos sobre todo de gas y fluido. En orden desde el Sol:', compareIntro: 'Elige qué medir y mira cómo se diferencian los ocho planetas. Luego pon dos mundos lado a lado con sus tamaños reales.', order: 'En orden desde el Sol', measure: 'Mídelos', side: 'Lado a lado', more: 'Adónde lleva esto', source: 'Valores de', moons: 'Cuentas de lunas de', memory: 'Una forma de recordar el orden: Mi Vecina Tiene Muchas Joyas, Solo Usa Nueve.' },
  zh: { all: '太阳系', title: '行星', compare: '比较行星', intro: '八颗行星绕太阳运行。最近的四颗又小又是岩石，最远的四颗是主要由气体和流体构成的巨行星。按离太阳由近到远：', compareIntro: '选择要测量的量，看看八颗行星有何不同。然后把任意两个世界按真实大小并排放在一起。', order: '按离太阳由近到远', measure: '测量它们', side: '并排比较', more: '接下来可以看', source: '数值来自', moons: '卫星数目来自', memory: '从太阳向外：水星、金星、地球、火星、木星、土星、天王星、海王星。' },
}

/** /planets introduces the eight in order; /planet-comparison starts with the measuring. Same data, same parts. */
export default function PlanetsPage({ lang, compare = false }: { lang: Lang; compare?: boolean }) {
  const t = T[lang]
  const ar = lang === 'ar'
  const title = compare ? t.compare : t.title
  const heading = 'text-3xl font-bold text-white sm:text-4xl'
  const list = (
    <section aria-labelledby="order" className="mt-12">
      <h2 id="order" className={heading}>{t.order}</h2>
      <ol className="mt-5 grid gap-3 sm:grid-cols-2">
        {IDS.map((id, i) => (
          <li key={id}>
            <Link href={`${lang === 'en' ? '' : `/${lang}`}/${id}`} className="flex h-full items-center gap-4 rounded-2xl border border-white/15 bg-[#0a0e27]/70 p-4 hover:border-purple-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={pictureUrl({ ...PICTURE_OF[id], size: 'small' }).replace('PIA04591~small', 'PIA04591~thumb')} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-xl bg-black object-contain" />
              <span>
                <span className="block text-xl font-bold text-white">{i + 1}. {WORLDS[id][lang]}</span>
                <span className="mt-1 block text-sm leading-relaxed text-gray-200">{findReference(id)![lang].summary.match(/^.+?[.؟?。](?=\s|$)/)?.[0] ?? findReference(id)![lang].summary}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-gray-200">{t.memory}</p>
    </section>
  )
  return (
    <article dir={ar ? 'rtl' : 'ltr'} className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6">
      <QuietPage />
      <Breadcrumbs lang={lang} items={[[t.all, `${lang === 'en' ? '' : `/${lang}`}/solar-system`], [title, `${lang === 'en' ? '' : `/${lang}`}${compare ? '/planet-comparison' : '/planets'}`]]} />
      <header className={`mt-6 ${compare ? '' : 'grid items-center gap-8 lg:grid-cols-2'}`}>
        <div>
          <h1 className="text-5xl font-bold text-white sm:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed text-gray-100">{compare ? t.compareIntro : t.intro}</p>
        </div>
        {!compare && <TopicPicture picture={PICTURE_OF.planets} lang={lang} first />}
      </header>
      {!compare && list}
      <section aria-labelledby="measure" className="mt-14 rounded-3xl border border-purple-300/30 bg-gradient-to-br from-purple-900/60 to-blue-950/70 p-4 sm:p-8">
        <h2 id="measure" className={heading}>{t.measure}</h2>
        <div className="mt-5"><PlanetMeasures lang={lang} /></div>
      </section>
      <section aria-labelledby="side" className="mt-14">
        <h2 id="side" className={heading}>{t.side}</h2>
        <div className="mt-5"><Lab id="world" lang={lang} slug={compare ? 'jupiter' : 'earth'} /></div>
      </section>
      {compare && list}
      <nav aria-labelledby="more" className="mt-14">
        <h2 id="more" className={heading}>{t.more}</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {['/sun', '/moon', '/pluto', '/exoplanets', '/questions/how-many-moons-does-each-planet-have', '/tools/weight-on-other-planets', ...(compare ? ['/planets'] : ['/planet-comparison'])].map((href) => {
            const link = pageLink(href, lang)
            return <li key={href}><Link href={link.href} className="inline-flex min-h-11 items-center rounded-xl border border-white/20 bg-[#0a0e27]/70 px-4 font-medium text-white hover:border-purple-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">{link.name}</Link></li>
          })}
        </ul>
      </nav>
      <p className="mt-10 text-sm text-gray-300">
        {t.source} <a className="underline underline-offset-4 hover:text-white" href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/" target="_blank" rel="noopener" dir="ltr">NASA: Planetary Fact Sheet</a>. {t.moons} <a className="underline underline-offset-4 hover:text-white" href="https://science.nasa.gov/solar-system/moons/" target="_blank" rel="noopener" dir="ltr">NASA: Moons of the Solar System</a> ({ar ? 'أغسطس 2026' : 'August 2026'}).
      </p>
    </article>
  )
}
