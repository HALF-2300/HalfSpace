import Link from 'next/link'
import QuietPage from '@/components/QuietPage'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { findReference } from '@/data/reference'
import { PICTURE_OF, pictureUrl } from '@/data/reference/pictures'
import type { Lang } from '@/data/reference/types'
import { arabicHref } from '@/lib/arabicHref'
import { pageHref, prefixFor } from '@/lib/locale'
import { pageLink } from '@/lib/pageName'
import TopicPicture from './TopicPicture'

const NAMED = ['ceres', 'pluto', 'haumea', 'makemake', 'eris'] as const

const T = {
  en: {
    all: 'Solar System',
    title: 'Dwarf Planets',
    intro: 'A dwarf planet orbits the Sun and is round, but it has not cleared the space around its path. The International Astronomical Union recognises five: Ceres, Pluto, Haumea, Makemake and Eris. There may be many more.',
    named: 'The five recognised dwarf planets',
    rule: 'What makes a world a dwarf planet',
    ruleBody: 'In 2006 astronomers agreed that a planet must orbit the Sun, be round, and have cleared its neighbourhood. A dwarf planet meets the first two tests and fails the third. Size alone does not decide it: Eris and Pluto are both smaller than Mercury, yet Mercury is a planet because it dominates its orbit.',
    more: 'Where this leads',
    sources: 'Sources',
    checked: 'Facts checked against these sources on 23 December 2026.',
  },
  ar: {
    all: 'النظام الشمسي',
    title: 'الكواكب القزمة',
    intro: 'الكوكب القزم يدور حول الشمس وهو كروي، لكنه لم يُخلِ ما حول مداره. ويعترف الاتحاد الفلكي الدولي بخمسة: سيريس وبلوتو وهاوميا وماكيماكي وإيريس. وقد يكون هناك كثير غيرها.',
    named: 'الكواكب القزمة الخمسة المعترف بها',
    rule: 'ما الذي يجعل العالم كوكبًا قزمًا؟',
    ruleBody: 'اتفق الفلكيون عام 2006 على أن الكوكب يجب أن يدور حول الشمس وأن يكون كرويًا وأن يكون قد أخلى جواره. والكوكب القزم يحقق الشرطين الأولين ويخفق في الثالث. والحجم وحده لا يحسم الأمر: فإيريس وبلوتو أصغر من عطارد، ومع ذلك فعطارد كوكب لأنه يهيمن على مداره.',
    more: 'إلى أين يقودك هذا؟',
    sources: 'المصادر',
    checked: 'رُوجعت الحقائق على هذه المصادر في 23 ديسمبر 2026.',
  },
  es: {
    all: 'Sistema Solar',
    title: 'Planetas enanos',
    intro: 'Un planeta enano orbita el Sol y es redondo, pero no ha limpiado el espacio alrededor de su camino. La Unión Astronómica Internacional reconoce cinco: Ceres, Plutón, Haumea, Makemake y Eris. Puede haber muchos más.',
    named: 'Los cinco planetas enanos reconocidos',
    rule: 'Qué hace que un mundo sea un planeta enano',
    ruleBody: 'En 2006 los astrónomos acordaron que un planeta debe orbitar el Sol, ser redondo y haber limpiado su vecindario. Un planeta enano cumple las dos primeras pruebas y falla la tercera. El tamaño solo no lo decide: Eris y Plutón son más pequeños que Mercurio, y sin embargo Mercurio es un planeta porque domina su órbita.',
    more: 'Adónde lleva esto',
    sources: 'Fuentes',
    checked: 'Datos contrastados con estas fuentes el 23 de diciembre de 2026.',
  },
  zh: {
    all: '太阳系',
    title: '矮行星',
    intro: '矮行星绕太阳运行并且呈圆形，但没有清空轨道附近的空间。国际天文学联合会确认了五颗：谷神星、冥王星、妊神星、鸟神星和阋神星。可能还有更多。',
    named: '已确认的五颗矮行星',
    rule: '什么样的世界才是矮行星',
    ruleBody: '2006年，天文学家约定：行星必须绕太阳运行、呈圆形，并且清空了轨道附近的区域。矮行星满足前两项，但不满足第三项。单靠大小并不能决定：阋神星和冥王星都比水星小，但水星是行星，因为它主导着自己的轨道。',
    more: '接下来可以看',
    sources: '来源',
    checked: '这些事实已于2026年12月23日对照来源核对。',
  },
}

const SOURCES = [
  ['NASA: Dwarf planets', 'https://science.nasa.gov/dwarf-planets/'],
  ['NASA: Pluto facts', 'https://science.nasa.gov/dwarf-planets/pluto/facts/'],
  ['NASA: Ceres facts', 'https://science.nasa.gov/dwarf-planets/ceres/facts/'],
] as const

export default function DwarfPlanetsPage({ lang }: { lang: Lang }) {
  const t = T[lang]
  const ar = lang === 'ar'
  const href = (slug: string) => `${prefixFor(lang)}/${slug}`
  const heading = 'text-3xl font-bold text-white sm:text-4xl'
  return (
    <article dir={ar ? 'rtl' : 'ltr'} className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6">
      <QuietPage />
      <Breadcrumbs lang={lang} items={[[t.all, href('solar-system')], [t.title, href('dwarf-planets')]]} />
      <header className="mt-6 grid items-center gap-8 lg:grid-cols-2">
        <div>
          <h1 className="text-5xl font-bold text-white sm:text-6xl">{t.title}</h1>
          <p className="mt-5 text-xl leading-relaxed text-gray-100">{t.intro}</p>
        </div>
        <TopicPicture picture={PICTURE_OF.ceres} lang={lang} first />
      </header>

      <section aria-labelledby="named" className="mt-14">
        <h2 id="named" className={heading}>{t.named}</h2>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {NAMED.map((slug) => {
            const entry = findReference(slug)!
            const picture = PICTURE_OF[slug]
            return (
              <li key={slug}>
                <Link href={href(slug)} className="flex h-full items-center gap-4 rounded-2xl border border-white/15 bg-[#0a0e27]/70 p-4 hover:border-purple-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={pictureUrl(picture)} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-xl bg-black object-contain" />
                  <span>
                    <span className="block text-xl font-bold text-white">{entry[lang].title}</span>
                    <span className="mt-1 block text-sm text-purple-200">{entry[lang].kind}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-gray-200">{entry[lang].summary.match(/^.+?[.؟?。](?=\s|$)/)?.[0] ?? entry[lang].summary}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </section>

      <section aria-labelledby="rule" className="mt-14">
        <h2 id="rule" className={heading}>{t.rule}</h2>
        <p className="mt-4 text-lg leading-relaxed text-gray-100">{t.ruleBody}</p>
      </section>

      <section aria-labelledby="more" className="mt-14">
        <h2 id="more" className={heading}>{t.more}</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {['/pluto', '/ceres', '/kuiper-belt', '/asteroid-belt', '/questions/why-is-pluto-not-a-planet', '/universe'].map((path) => (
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
