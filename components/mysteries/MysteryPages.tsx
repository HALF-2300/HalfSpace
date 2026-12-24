import Link from 'next/link'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { GlossaryText } from '@/components/platform/GlossaryTip'
import Ltr from '@/components/platform/Ltr'
import type { Lang } from '@/data/reference/types'
import { findMystery, MYSTERIES, ROOMS, type Mystery, type MysteryRoom, type PictureKind } from '@/data/mysteries'
import { GUIDES } from '@/data/mysteryGuide'
import { pageHref, prefixFor } from '@/lib/locale'
import MysteryBrowser from './MysteryBrowser'
import MysteryVisit from '@/components/platform/MysteryVisit'
import ProgressTracker from '@/components/platform/ProgressTracker'
import InstinctQuiz from '@/components/labs/InstinctQuiz'
import { findQuizForMystery } from '@/lib/content'

const ROOM_ORDER = Object.keys(ROOMS) as MysteryRoom[]
const gallery = () => ROOM_ORDER.flatMap((room) => MYSTERIES.filter((mystery) => mystery.room === room))

const T = {
  en: { hub: 'Space mysteries', title: 'What we still cannot explain', lead: 'These are real puzzles from measurements, not stories. Each page says what is known, what is still open, which explanations compete, and how the question might be settled.', known: 'What is known', open: 'What is still open', hypotheses: 'Leading hypotheses', support: 'What supports it', test: 'What would rule it out', solve: 'How we might solve it', timeline: 'Turning points', sources: 'Sources', related: 'Related mysteries', more: 'Continue with', prev: 'Previous mystery', next: 'Next mystery', room: 'Room', of: 'of', picture: { photo: 'Photograph', enhanced: 'Photograph', map: 'Data plot or map', simulation: 'Simulation', illustration: 'Artist’s illustration' } },
  ar: { hub: 'ألغاز الفضاء', title: 'ما زلنا لا نستطيع تفسيره', lead: 'هذه ألغاز حقيقية من القياسات، لا حكايات. وتقول كل صفحة ما هو معروف، وما زال مفتوحًا، وأي التفسيرات تتنافس، وكيف قد يُحسم السؤال.', known: 'ما هو معروف', open: 'ما زال مفتوحًا', hypotheses: 'الفرضيات الرائدة', support: 'ما يدعمها', test: 'ما الذي يستبعدها', solve: 'كيف قد نحسمها', timeline: 'نقاط التحول', sources: 'المصادر', related: 'ألغاز ذات صلة', more: 'تابع مع', prev: 'اللغز السابق', next: 'اللغز التالي', room: 'الغرفة', of: 'من', picture: { photo: 'صورة حقيقية', enhanced: 'صورة حقيقية', map: 'رسم أو خريطة من البيانات', simulation: 'محاكاة', illustration: 'رسم فني' } },
  es: { hub: 'Misterios del espacio', title: 'Lo que aún no podemos explicar', lead: 'Estos son enigmas reales sacados de mediciones, no relatos. Cada página dice qué se sabe, qué sigue abierto, qué explicaciones compiten y cómo podría resolverse la pregunta.', known: 'Lo que se sabe', open: 'Lo que sigue abierto', hypotheses: 'Hipótesis principales', support: 'Qué la apoya', test: 'Qué la descartaría', solve: 'Cómo podríamos resolverlo', timeline: 'Puntos de inflexión', sources: 'Fuentes', related: 'Misterios relacionados', more: 'Seguir con', prev: 'Misterio anterior', next: 'Misterio siguiente', room: 'Sala', of: 'de', picture: { photo: 'Fotografía', enhanced: 'Fotografía', map: 'Gráfico o mapa de datos', simulation: 'Simulación', illustration: 'Ilustración artística' } },
  zh: { hub: '太空之谜', title: '我们仍无法解释的事', lead: '这些是来自测量的真实谜题，不是故事。每一页说明已知什么、仍未解决什么、哪些解释在竞争，以及这个问题可能如何被解决。', known: '已知的', open: '仍未解决的', hypotheses: '主要假说', support: '支持它的证据', test: '什么能排除它', solve: '我们可能如何解决', timeline: '转折点', sources: '来源', related: '相关谜题', more: '接着看', prev: '上一个谜题', next: '下一个谜题', room: '展厅', of: '/', picture: { photo: '照片', enhanced: '照片', map: '数据图或地图', simulation: '模拟', illustration: '艺术想象图' } },
}

const base = (lang: Lang) => `${prefixFor(lang)}/mysteries`
const MORE: Record<string, Record<Lang, string>> = {
  '/galaxies': { en: 'Galaxies', ar: 'المجرات', es: 'Galaxias', zh: '星系' },
  '/cosmic-microwave-background': { en: 'The oldest light', ar: 'أقدم ضوء', es: 'La luz más antigua', zh: '最古老的光' },
  '/big-bang': { en: 'The Big Bang', ar: 'الانفجار العظيم', es: 'El Big Bang', zh: '大爆炸' },
  '/comets': { en: 'Comets', ar: 'المذنبات', es: 'Cometas', zh: '彗星' },
  '/oort-cloud': { en: 'The Oort Cloud', ar: 'سحابة أورت', es: 'La nube de Oort', zh: '奥尔特云' },
  '/mars': { en: 'Mars', ar: 'المريخ', es: 'Marte', zh: '火星' },
  '/sun': { en: 'The Sun', ar: 'الشمس', es: 'El Sol', zh: '太阳' },
  '/earth': { en: 'Earth', ar: 'الأرض', es: 'La Tierra', zh: '地球' },
  '/moon': { en: 'The Moon', ar: 'القمر', es: 'La Luna', zh: '月球' },
  '/europa': { en: 'Europa', ar: 'يوروبا', es: 'Europa', zh: '木卫二' },
  '/enceladus': { en: 'Enceladus', ar: 'إنسيلادوس', es: 'Encélado', zh: '土卫二' },
  '/exoplanets': { en: 'Exoplanets', ar: 'الكواكب الخارجية', es: 'Exoplanetas', zh: '系外行星' },
  '/black-holes': { en: 'Black holes', ar: 'الثقوب السوداء', es: 'Agujeros negros', zh: '黑洞' },
  '/relativity': { en: 'Relativity', ar: 'النسبية', es: 'Relatividad', zh: '相对论' },
  '/neutron-stars': { en: 'Neutron stars', ar: 'النجوم النيوترونية', es: 'Estrellas de neutrones', zh: '中子星' },
  '/pulsars': { en: 'Pulsars', ar: 'النجوم النابضة', es: 'Púlsares', zh: '脉冲星' },
  '/stars': { en: 'Stars', ar: 'النجوم', es: 'Estrellas', zh: '恒星' },
  '/interstellar-space': { en: 'Interstellar space', ar: 'الفضاء بين النجوم', es: 'El espacio interestelar', zh: '星际空间' },
  '/saturn': { en: 'Saturn', ar: 'زحل', es: 'Saturno', zh: '土星' },
  '/titan': { en: 'Titan', ar: 'تيتان', es: 'Titán', zh: '土卫六' },
  '/asteroids': { en: 'Asteroids', ar: 'الكويكبات', es: 'Asteroides', zh: '小行星' },
  '/cosmology': { en: 'Cosmology', ar: 'علم الكون', es: 'Cosmología', zh: '宇宙学' },
  '/kuiper-belt': { en: 'The Kuiper Belt', ar: 'حزام كايبر', es: 'El cinturón de Kuiper', zh: '柯伊伯带' },
  '/pluto': { en: 'Pluto', ar: 'بلوتو', es: 'Plutón', zh: '冥王星' },
  '/space-weather': { en: 'Space weather', ar: 'طقس الفضاء', es: 'El clima espacial', zh: '空间天气' },
  '/solar-wind': { en: 'The solar wind', ar: 'الرياح الشمسية', es: 'El viento solar', zh: '太阳风' },
  '/moon-phases': { en: 'Phases of the Moon', ar: 'أطوار القمر', es: 'Las fases de la Luna', zh: '月相' },
}

function Picture({ mystery, lang }: { mystery: Mystery; lang: Lang }) {
  const picture = mystery.picture
  return (
    <figure className="overflow-hidden rounded-3xl border border-white/15 bg-black">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={picture.src} alt={picture.caption[lang]} className="mx-auto block aspect-[4/3] max-h-[28rem] w-full bg-black object-contain" />
      <figcaption className="bg-[#0a0e27] px-4 py-3 text-sm leading-relaxed text-gray-200">
        <span className="me-2 inline-block rounded-full border border-purple-300/40 px-2 py-0.5 text-xs font-semibold text-purple-100">{T[lang].picture[picture.kind as PictureKind]}</span>
        <GlossaryText text={picture.caption[lang]} lang={lang} />{' '}
        <a href={picture.href} target="_blank" rel="noopener" className="text-gray-300 underline underline-offset-4 hover:text-white"><Ltr>{picture.credit}</Ltr></a>
      </figcaption>
    </figure>
  )
}

export function MysteryIndex({ lang }: { lang: Lang }) {
  const t = T[lang]
  return (
    <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <Breadcrumbs lang={lang} items={[[t.hub, base(lang)]]} />
      <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">{t.title}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-300">{t.lead}</p>
      <div className="mt-6 max-w-sm"><ProgressTracker /></div>
      <MysteryBrowser lang={lang} />
    </div>
  )
}

export function MysteryArticle({ slug, lang }: { slug: string; lang: Lang }) {
  const mystery = findMystery(slug)
  if (!mystery) return null
  const t = T[lang]
  const text = mystery.text[lang]
  const guide = GUIDES[mystery.slug]
  const path = gallery()
  const index = path.findIndex((item) => item.slug === mystery.slug)
  const prev = index > 0 ? path[index - 1] : undefined
  const next = index >= 0 && index < path.length - 1 ? path[index + 1] : undefined
  const roomItems = path.filter((item) => item.room === mystery.room)
  const roomNumber = ROOM_ORDER.indexOf(mystery.room) + 1
  const place = roomItems.findIndex((item) => item.slug === mystery.slug) + 1
  const related = (guide?.related ?? []).map((id) => findMystery(id)).filter((item): item is Mystery => Boolean(item)).slice(0, 3)
  const back = lang === 'ar' ? '→' : '←'
  const forward = lang === 'ar' ? '←' : '→'

  return (
    <article className="relative z-10 mx-auto max-w-4xl px-4 pb-16 pt-28 sm:px-6" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <MysteryVisit slug={mystery.slug} room={mystery.room} />
      <Breadcrumbs lang={lang} items={[[t.hub, base(lang)], [text.title, `${base(lang)}/${mystery.slug}`]]} />
      <p className="mt-6 text-sm font-semibold text-purple-200">
        {t.room} <Ltr>{roomNumber}</Ltr> {t.of} <Ltr>5</Ltr>
        {' · '}
        <Ltr>{place}</Ltr> {t.of} <Ltr>{roomItems.length}</Ltr>
        {' · '}
        {ROOMS[mystery.room][lang]}
      </p>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuemin={1} aria-valuemax={roomItems.length} aria-valuenow={place} aria-label={t.room}>
        <div className="h-full bg-purple-400" style={{ width: `${(place / roomItems.length) * 100}%` }} />
      </div>
      <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">{text.title}</h1>
      <p className="mt-4 text-xl text-gray-100">{text.question}</p>
      <p className="mt-4 text-lg leading-relaxed text-white"><GlossaryText text={text.answer} lang={lang} /></p>
      <div className="mt-8"><Picture mystery={mystery} lang={lang} /></div>

      <h2 className="mt-12 text-2xl font-bold text-white">{t.known}</h2>
      <ul className="mt-3 list-disc space-y-2 ps-5 text-gray-200">{text.known.map((line) => <li key={line}><GlossaryText text={line} lang={lang} /></li>)}</ul>
      <h2 className="mt-10 text-2xl font-bold text-white">{t.open}</h2>
      <ul className="mt-3 list-disc space-y-2 ps-5 text-gray-200">{text.open.map((line) => <li key={line}><GlossaryText text={line} lang={lang} /></li>)}</ul>

      {guide && (
        <>
          <h2 className="mt-10 text-2xl font-bold text-white">{t.hypotheses}</h2>
          <ul className="mt-4 grid gap-4">
            {guide.hypotheses.map((hypothesis) => (
              <li key={hypothesis.name.en} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <h3 className="text-lg font-semibold text-white">{hypothesis.name[lang]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-200"><strong className="text-white">{t.support}. </strong>{hypothesis.support[lang]}</p>
                <p className="mt-2 text-sm leading-relaxed text-gray-200"><strong className="text-white">{t.test}. </strong>{hypothesis.test[lang]}</p>
              </li>
            ))}
          </ul>
          <h2 className="mt-10 text-2xl font-bold text-white">{t.solve}</h2>
          <ul className="mt-3 list-disc space-y-2 ps-5 text-gray-200">{guide.solve.map((line) => <li key={line.en}>{line[lang]}</li>)}</ul>
          <h2 className="mt-10 text-2xl font-bold text-white">{t.timeline}</h2>
          <ol className="mt-4 border-s border-purple-400/40 ps-5">
            {guide.timeline.map((item) => (
              <li key={item.year + item.event.en} className="relative pb-5">
                <span className="absolute -start-[1.45rem] top-1.5 h-2.5 w-2.5 rounded-full bg-purple-300" aria-hidden="true" />
                <p className="text-sm font-semibold text-purple-200"><Ltr>{item.year}</Ltr></p>
                <p className="mt-1 text-gray-200">{item.event[lang]}</p>
              </li>
            ))}
          </ol>
        </>
      )}

      <nav aria-label={t.hub} className="mt-12 flex flex-wrap justify-between gap-3">
        {prev ? <Link href={`${base(lang)}/${prev.slug}`} className="inline-flex min-h-11 items-center rounded-xl border border-white/20 px-4 text-sm text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300">{back} {t.prev}: {prev.text[lang].title}</Link> : <span />}
        {next ? <Link href={`${base(lang)}/${next.slug}`} className="inline-flex min-h-11 items-center rounded-xl border border-white/20 px-4 text-sm text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300">{t.next}: {next.text[lang].title} {forward}</Link> : <span />}
      </nav>

      <h2 className="mt-10 text-2xl font-bold text-white">{t.related}</h2>
      <ul className="mt-3">{related.map((other) => <li key={other.slug}><Link href={`${base(lang)}/${other.slug}`} className="inline-block py-1.5 text-purple-300 underline-offset-4 hover:underline">{other.text[lang].title}</Link></li>)}</ul>
      <h2 className="mt-8 text-2xl font-bold text-white">{t.more}</h2>
      <ul className="mt-3">
        {mystery.more.filter((href) => !href.startsWith('/mysteries/')).map((href) => (
          <li key={href}><Link href={pageHref(href, lang)} className="inline-block py-1.5 text-purple-300 underline-offset-4 hover:underline">{MORE[href]?.[lang] ?? href.replace(/^\//, '').replace(/-/g, ' ')}</Link></li>
        ))}
      </ul>
      <h2 className="mt-10 text-lg font-semibold text-white">{t.sources}</h2>
      <ul className="mt-2 text-gray-400">{mystery.sources.map(([name, href]) => <li key={href}><a href={href} target="_blank" rel="noopener" className="inline-block py-1 underline underline-offset-4 hover:text-white"><Ltr>{name}</Ltr></a></li>)}</ul>
      {findQuizForMystery(mystery.slug) && (
        <div id="check" className="mt-12">
          <InstinctQuiz lang={lang} packId={findQuizForMystery(mystery.slug)!.id} />
        </div>
      )}
    </article>
  )
}
