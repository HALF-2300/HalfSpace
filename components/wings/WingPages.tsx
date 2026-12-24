'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import type { Lang } from '@/data/reference/types'
import { pageHref } from '@/lib/locale'
import { atlasEntries, findAtlas, findGlossary, findMission, findSky, GLOSSARY, MISSIONS, skyEntries, TIMELINE } from '@/lib/content'
import { toggleMission, readProgress } from '@/lib/progress'
import WingChrome from '@/components/platform/WingChrome'
import Countdown from '@/components/platform/Countdown'
import Ltr from '@/components/platform/Ltr'
import ScaleExplorer from '@/components/labs/ScaleExplorer'
import ExoplanetExplorer from '@/components/labs/ExoplanetExplorer'
import InstinctQuiz from '@/components/labs/InstinctQuiz'
import ProgressTracker from '@/components/platform/ProgressTracker'

const COPY = {
  missions: {
    en: { title: 'Space missions', lead: 'Current and planned missions, with official sources. Bookmark a card to keep it in your local progress.', empty: 'No missions in this filter.' },
    ar: { title: 'مهمات الفضاء', lead: 'مهمات جارية ومخطط لها، مع المصادر الرسمية. احفظ بطاقة لتبقى في تقدّمك المحلي.', empty: 'لا مهمات في هذا التصفية.' },
    es: { title: 'Misiones espaciales', lead: 'Misiones actuales y previstas, con fuentes oficiales. Guarda una tarjeta en tu progreso local.', empty: 'No hay misiones en este filtro.' },
    zh: { title: '太空任务', lead: '正在进行和计划中的任务，附官方来源。收藏卡片会保存在本地进度中。', empty: '此筛选下没有任务。' },
  },
  sky: {
    en: { title: 'Sky events', lead: 'Eclipses and meteor showers from the site calendar. Solar eclipses carry a safety note.' },
    ar: { title: 'أحداث السماء', lead: 'الكسوف والخسوف وزخات الشهب من تقويم الموقع. وللكسوف الشمسي ملاحظة سلامة.' },
    es: { title: 'Eventos del cielo', lead: 'Eclipses y lluvias de meteoros del calendario del sitio. Los eclipses solares llevan una nota de seguridad.' },
    zh: { title: '天象', lead: '来自本站日历的日食、月食和流星雨。日食附有安全说明。' },
  },
  atlas: {
    en: { title: 'Atlas', lead: 'Reviewed places and objects. Each entry opens its reference page.' },
    ar: { title: 'الأطلس', lead: 'أماكن وأجرام روجعت. وكل مدخل يفتح صفحته المرجعية.' },
    es: { title: 'Atlas', lead: 'Lugares y objetos revisados. Cada entrada abre su página de referencia.' },
    zh: { title: '图谱', lead: '已核对的地点与天体。每个条目打开其参考页。' },
  },
  labs: {
    en: { title: 'Labs', lead: 'Fast tools that run in your browser: scale and travel time, exoplanets, and a three-question instinct check.' },
    ar: { title: 'المختبرات', lead: 'أدوات سريعة في المتصفح: المقياس وزمن السفر، والكواكب الخارجية، واختبار حدس من ثلاثة أسئلة.' },
    es: { title: 'Laboratorios', lead: 'Herramientas rápidas en el navegador: escala y tiempo de viaje, exoplanetas y una prueba de intuición de tres preguntas.' },
    zh: { title: '实验室', lead: '在浏览器中运行的快速工具：尺度与旅行时间、系外行星，以及三道直觉题。' },
  },
  glossary: {
    en: { title: 'Glossary', lead: 'Short definitions. Hover or focus a term on an article to read it without leaving the page.' },
    ar: { title: 'المعجم', lead: 'تعريفات قصيرة. مرّر أو ركّز على مصطلح في مقال لتقرأه دون مغادرة الصفحة.' },
    es: { title: 'Glosario', lead: 'Definiciones cortas. Pasa el cursor o enfoca un término en un artículo para leerlo sin salir de la página.' },
    zh: { title: '术语表', lead: '简短释义。在文章中悬停或聚焦术语即可阅读，无需离开页面。' },
  },
  timeline: {
    en: { title: 'Timeline', lead: 'Dated discoveries already checked against a named source.' },
    ar: { title: 'الخط الزمني', lead: 'اكتشافات مؤرخة روجعت على مصدر مسمّى.' },
    es: { title: 'Línea de tiempo', lead: 'Descubrimientos fechados ya contrastados con una fuente nombrada.' },
    zh: { title: '时间线', lead: '已对照具名来源核对的带日期发现。' },
  },
}

const card = 'block rounded-2xl border border-white/10 bg-white/[0.04] p-5 hover:border-purple-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400'

export function MissionsIndex({ lang }: { lang: Lang }) {
  const t = COPY.missions[lang]
  const [status, setStatus] = useState<'all' | 'planned' | 'active' | 'completed'>('all')
  const list = MISSIONS.filter((mission) => status === 'all' || mission.status === status)
  return (
    <WingChrome lang={lang} title={t.title} lead={t.lead} crumb={[t.title, pageHref('/missions', lang)]}>
      <div className="mb-4 flex flex-wrap gap-2">
        {(['all', 'planned', 'active', 'completed'] as const).map((item) => (
          <button key={item} type="button" onClick={() => setStatus(item)} className={`min-h-11 rounded-xl border px-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${status === item ? 'border-purple-400 bg-purple-500/20 text-white' : 'border-white/15 text-gray-200'}`}>{item}</button>
        ))}
      </div>
      {!list.length ? <p className="text-gray-300">{t.empty}</p> : (
        <ul className="grid gap-4 md:grid-cols-2">
          {list.map((mission) => (
            <li key={mission.id}>
              <Link href={pageHref(`/missions/${mission.slug}`, lang)} className={card}>
                <p className="text-sm text-purple-200"><Ltr>{mission.agency}</Ltr> · {mission.status}</p>
                <h2 className="mt-1 text-xl font-bold text-white"><Ltr>{mission.name[lang]}</Ltr></h2>
                <p className="mt-2 text-gray-300">{mission.summary[lang]}</p>
                <Countdown iso={mission.nextMilestoneDate} lang={lang} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </WingChrome>
  )
}

export function MissionDetail({ lang, slug }: { lang: Lang; slug: string }) {
  const mission = findMission(slug)
  const [saved, setSaved] = useState(false)
  if (!mission) return null
  return (
    <WingChrome lang={lang} title={mission.name[lang]} lead={mission.summary[lang]} crumb={[COPY.missions[lang].title, pageHref('/missions', lang)]}>
      <p className="text-purple-200"><Ltr>{mission.agency}</Ltr> · {mission.status}</p>
      <p className="mt-3 text-gray-200">{mission.launchLabel[lang]}</p>
      <p className="mt-2 text-gray-200">{mission.nextMilestoneLabel[lang]}</p>
      <Countdown iso={mission.nextMilestoneDate} lang={lang} />
      <ul className="mt-4 list-disc ps-5 text-gray-200">{mission.keyTargets[lang].map((target) => <li key={target}><Ltr>{target}</Ltr></li>)}</ul>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={mission.officialUrl} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center rounded-xl border border-white/20 px-4 text-white">Official source</a>
        <button type="button" className="min-h-11 rounded-xl border border-white/20 px-4 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400" onClick={() => { toggleMission(mission.id); setSaved(readProgress().missionsBookmarked.includes(mission.id)) }}>{saved ? 'Saved' : 'Bookmark'}</button>
      </div>
    </WingChrome>
  )
}

export function SkyIndex({ lang }: { lang: Lang }) {
  const t = COPY.sky[lang]
  return (
    <WingChrome lang={lang} title={t.title} lead={t.lead} crumb={[t.title, pageHref('/sky', lang)]}>
      <ul className="grid gap-4 md:grid-cols-2">
        {skyEntries().map((event) => (
          <li key={event.id}>
            <Link href={pageHref(`/sky/${event.slug}`, lang)} className={card}>
              <p className="text-sm text-purple-200">{event.eventType}{event.dateUtc ? <> · <Ltr>{event.dateUtc}</Ltr></> : null}</p>
              <h2 className="mt-1 text-xl font-bold text-white">{event.title[lang]}</h2>
              <p className="mt-2 text-gray-300">{event.bestViewingRegions[lang]}</p>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8"><InstinctQuiz lang={lang} packId="instinct-sky" /></div>
    </WingChrome>
  )
}

export function SkyDetail({ lang, slug }: { lang: Lang; slug: string }) {
  const event = findSky(slug)
  if (!event) return null
  return (
    <WingChrome lang={lang} title={event.title[lang]} lead={event.visibilityNote[lang]} crumb={[COPY.sky[lang].title, pageHref('/sky', lang)]}>
      {event.dateUtc && <p className="text-gray-200"><Ltr>{event.dateUtc}</Ltr></p>}
      <p className="mt-3 text-gray-200">{event.bestViewingRegions[lang]}</p>
      {event.safetyNote && <p className="mt-4 rounded-xl border border-amber-200/30 bg-amber-950/40 p-4 text-amber-50">{event.safetyNote[lang]}</p>}
      <a href={event.sourceUrl} target="_blank" rel="noopener" className="mt-4 inline-block text-purple-300 underline">Source</a>
      <div className="mt-8"><InstinctQuiz lang={lang} packId="instinct-sky" /></div>
    </WingChrome>
  )
}

export function AtlasIndex({ lang }: { lang: Lang }) {
  const t = COPY.atlas[lang]
  const [query, setQuery] = useState('')
  const list = useMemo(() => atlasEntries().filter((entry) => entry.title[lang].toLowerCase().includes(query.toLowerCase()) || entry.slug.includes(query.toLowerCase())), [lang, query])
  return (
    <WingChrome lang={lang} title={t.title} lead={t.lead} crumb={[t.title, pageHref('/atlas', lang)]}>
      <input value={query} onChange={(e) => setQuery(e.target.value)} className="mb-4 w-full rounded-xl border border-white/15 bg-[#0a0e27] px-3 py-3 text-white" aria-label={t.title} />
      <ul className="grid gap-3 md:grid-cols-2">
        {list.map((entry) => (
          <li key={entry.id}><Link href={pageHref(`/atlas/${entry.slug}`, lang)} className={card}><p className="text-sm text-purple-200">{entry.kind[lang]}</p><h2 className="mt-1 text-lg font-bold text-white">{entry.title[lang]}</h2><p className="mt-2 text-sm text-gray-300">{entry.summary[lang]}</p></Link></li>
        ))}
      </ul>
    </WingChrome>
  )
}

export function AtlasDetail({ lang, slug }: { lang: Lang; slug: string }) {
  const entry = findAtlas(slug)
  if (!entry) return null
  return (
    <WingChrome lang={lang} title={entry.title[lang]} lead={entry.summary[lang]} crumb={[COPY.atlas[lang].title, pageHref('/atlas', lang)]}>
      <Link href={pageHref(entry.href, lang)} className="inline-flex min-h-11 items-center rounded-xl border border-white/20 px-4 text-white">Open the full page</Link>
      <ul className="mt-4 text-gray-300">{entry.sources.map((source) => <li key={source.url}><a href={source.url} className="underline" target="_blank" rel="noopener">{source.name}</a></li>)}</ul>
    </WingChrome>
  )
}

export function LabsIndex({ lang }: { lang: Lang }) {
  const t = COPY.labs[lang]
  const items = [
    ['/labs/scale', lang === 'ar' ? 'المقياس وزمن السفر' : lang === 'es' ? 'Escala y tiempo de viaje' : lang === 'zh' ? '尺度与旅行时间' : 'Scale and travel time'],
    ['/labs/exoplanets', lang === 'ar' ? 'الكواكب الخارجية' : lang === 'es' ? 'Exoplanetas' : lang === 'zh' ? '系外行星' : 'Exoplanet Explorer'],
    ['/labs/instinct', lang === 'ar' ? 'اختبر حدسك' : lang === 'es' ? 'Pon a prueba tu intuición' : lang === 'zh' ? '检验直觉' : 'Check Your Instinct'],
  ] as const
  return (
    <WingChrome lang={lang} title={t.title} lead={t.lead} crumb={[t.title, pageHref('/labs', lang)]}>
      <ul className="grid gap-4 md:grid-cols-3">{items.map(([href, label]) => <li key={href}><Link href={pageHref(href, lang)} className={card}><h2 className="text-xl font-bold text-white">{label}</h2></Link></li>)}</ul>
    </WingChrome>
  )
}

export function LabScale({ lang }: { lang: Lang }) {
  return <WingChrome lang={lang} title={COPY.labs[lang].title} lead={COPY.labs[lang].lead} crumb={[COPY.labs[lang].title, pageHref('/labs', lang)]}><ScaleExplorer lang={lang} /></WingChrome>
}
export function LabExoplanets({ lang }: { lang: Lang }) {
  return <WingChrome lang={lang} title={COPY.labs[lang].title} lead={COPY.labs[lang].lead} crumb={[COPY.labs[lang].title, pageHref('/labs', lang)]}><ExoplanetExplorer lang={lang} /></WingChrome>
}
export function LabInstinct({ lang }: { lang: Lang }) {
  return <WingChrome lang={lang} title={COPY.labs[lang].title} lead={COPY.labs[lang].lead} crumb={[COPY.labs[lang].title, pageHref('/labs', lang)]}><InstinctQuiz lang={lang} /><div className="mt-6"><ProgressTracker /></div></WingChrome>
}

export function GlossaryIndex({ lang }: { lang: Lang }) {
  const t = COPY.glossary[lang]
  return (
    <WingChrome lang={lang} title={t.title} lead={t.lead} crumb={[t.title, pageHref('/glossary', lang)]}>
      <ul className="grid gap-3 md:grid-cols-2">
        {GLOSSARY.map((term) => (
          <li key={term.id}><Link href={pageHref(`/glossary/${term.slug}`, lang)} className={card}><h2 className="text-lg font-bold text-white">{term.term[lang]}</h2><p className="mt-2 text-sm text-gray-300">{term.definition[lang]}</p></Link></li>
        ))}
      </ul>
    </WingChrome>
  )
}

export function GlossaryDetail({ lang, slug }: { lang: Lang; slug: string }) {
  const term = findGlossary(slug)
  if (!term) return null
  return (
    <WingChrome lang={lang} title={term.term[lang]} lead={term.definition[lang]} crumb={[COPY.glossary[lang].title, pageHref('/glossary', lang)]}>
      {term.sources.length > 0 && <ul>{term.sources.map((source) => <li key={source.url}><a href={source.url} className="text-purple-300 underline">{source.name}</a></li>)}</ul>}
    </WingChrome>
  )
}

export function TimelineIndex({ lang }: { lang: Lang }) {
  const t = COPY.timeline[lang]
  return (
    <WingChrome lang={lang} title={t.title} lead={t.lead} crumb={[t.title, pageHref('/timeline', lang)]}>
      <ol className="space-y-5 border-s-2 border-purple-400/40 ps-5">
        {TIMELINE.map((entry) => (
          <li key={entry.id}>
            <p className="text-sm font-semibold text-purple-200"><Ltr>{entry.date}</Ltr></p>
            <h2 className="text-lg font-bold text-white">{entry.title[lang]}</h2>
            <p className="mt-1 text-gray-300">{entry.summary[lang]}</p>
            <a href={entry.sourceUrl} className="mt-1 inline-block text-sm text-purple-300 underline" target="_blank" rel="noopener">Source</a>
          </li>
        ))}
      </ol>
    </WingChrome>
  )
}
