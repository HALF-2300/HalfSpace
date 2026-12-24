import Link from 'next/link'
import QuietPage from '@/components/QuietPage'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import TopicPicture from '@/components/reference/TopicPicture'
import { PICTURE_OF, SECOND_PICTURE } from '@/data/reference/pictures'

type Lang = 'en' | 'ar' | 'es' | 'zh'

export interface TopicTemplateProps {
  title: string
  subtitle?: string
  sections: {
    title: string
    tagline?: string
    shortFact?: string
    content: string | React.ReactNode
    /** Pages used to bring their own pictures, often wrong ones. Pictures now come only from data/reference/pictures.ts. */
    image?: string
    imageAlt?: string
    quickFacts?: { label: string; value: string; icon?: string }[]
    highlightMissions?: { name: string; agency: string; year: string; description: string; image: string; status: 'active' | 'completed' | 'planned'; link?: string }[]
    cta?: { text: string; href: string; style?: 'primary' | 'secondary' }
  }[]
  relatedLinks?: { name: string; href: string }[]
  didYouKnow?: string[]
  facts?: Array<{ fact: string; icon?: string }>
  timeline?: Array<{ year: string; title: string; description: string; icon?: string }>
}

const T = {
  en: { all: 'All topics', home: '/explore', unchecked: 'This page is an introduction. Its facts haven’t been checked against sources yet; we are working through every topic.', checked: 'See a page that has been', facts: 'In short', timeline: 'Timeline', more: 'Where this leads' },
  ar: { all: 'كل الموضوعات', home: '/ar/explore', unchecked: 'هذه الصفحة مقدمة. لم تُراجع حقائقها على المصادر بعد، ونحن نراجع كل الموضوعات تباعًا.', checked: 'انظر صفحة رُوجعت', facts: 'باختصار', timeline: 'الخط الزمني', more: 'إلى أين يقودك هذا؟' },
}

/**
 * The layout of topic pages that don't have a reference entry yet (data/reference). It shows only reviewed
 * pictures, and says plainly that the text is unchecked. Give a topic an entry and its page moves over.
 */
export default function TopicTemplate({ path, lang, title, subtitle, sections, relatedLinks, didYouKnow, facts, timeline, children, titleAs = 'h1' }: TopicTemplateProps & { path: string; lang: Lang; children?: React.ReactNode; titleAs?: 'h1' | 'h2' }) {
  const ar = lang === 'ar'
  const t = ar ? T.ar : T.en
  const slug = path.split('/').filter(Boolean).pop() ?? ''
  const picture = PICTURE_OF[slug]
  const second = SECOND_PICTURE[slug]
  const short = [...new Set([...(facts ?? []).map((item) => item.fact), ...(didYouKnow ?? [])])].map((text) => text.replace(/!$/, '.'))
  return (
    <article dir={ar ? 'rtl' : 'ltr'} className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6">
      <QuietPage />
      <Breadcrumbs lang={ar ? 'ar' : 'en'} items={[[t.all, t.home], [title, path]]} />
      <header className={`mt-6 ${picture ? 'grid items-center gap-8 lg:grid-cols-2' : ''}`}>
        <div>
          {titleAs === 'h2' ? <h2 className="text-5xl font-bold text-white sm:text-6xl">{title}</h2> : <h1 className="text-5xl font-bold text-white sm:text-6xl">{title}</h1>}
          {subtitle && <p className="mt-3 text-xl text-purple-200">{subtitle}</p>}
          <p className="mt-5 max-w-2xl rounded-xl border border-amber-200/30 bg-amber-950/40 px-4 py-3 text-sm leading-relaxed text-amber-50">
            {t.unchecked} <Link href={ar ? '/ar/mars' : '/mars'} className="underline underline-offset-4">{t.checked}</Link>.
          </p>
        </div>
        {picture && <TopicPicture picture={picture} lang={ar ? 'ar' : 'en'} first />}
      </header>

      <div className="mt-12 space-y-12">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{section.title}</h2>
            {section.tagline && <p className="mt-1 text-lg text-purple-200">{section.tagline}</p>}
            {section.shortFact && <p className="mt-2 text-gray-200">{section.shortFact}</p>}
            <div className="mt-3 max-w-3xl space-y-4 text-lg leading-relaxed text-gray-100">{typeof section.content === 'string' ? <p>{section.content}</p> : section.content}</div>
            {section.quickFacts && section.quickFacts.length > 0 && (
              <dl className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {section.quickFacts.map((fact) => (
                  <div key={fact.label} className="rounded-xl border border-white/10 bg-[#0a0e27]/70 p-4">
                    <dt className="text-sm text-gray-300">{fact.label}</dt>
                    <dd className="mt-0.5 text-lg font-bold text-white">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {section.highlightMissions && section.highlightMissions.length > 0 && (
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {section.highlightMissions.map((mission) => (
                  <li key={mission.name} className="rounded-xl border border-white/10 bg-[#0a0e27]/70 p-4">
                    <h3 className="text-lg font-bold text-white">{mission.link ? <Link href={mission.link} className="underline underline-offset-4">{mission.name}</Link> : mission.name}</h3>
                    <p className="text-sm text-gray-300">{mission.agency} · {mission.year}</p>
                    <p className="mt-2 leading-relaxed text-gray-100">{mission.description}</p>
                  </li>
                ))}
              </ul>
            )}
            {section.cta && <Link href={section.cta.href} className="mt-5 inline-flex min-h-12 items-center rounded-xl border border-white/25 px-5 font-semibold text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">{section.cta.text}</Link>}
          </section>
        ))}
        {second && <TopicPicture picture={second} lang={ar ? 'ar' : 'en'} />}
      </div>

      {short.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">{t.facts}</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">{short.map((item) => <li key={item} className="rounded-xl border border-white/10 bg-[#0a0e27]/70 p-4 leading-relaxed text-gray-100">{item}</li>)}</ul>
        </section>
      )}
      {timeline && timeline.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">{t.timeline}</h2>
          <ol className="mt-4 space-y-5 border-s-2 border-purple-400/40 ps-5">
            {timeline.map((event) => (
              <li key={`${event.year}${event.title}`}>
                <p className="text-sm font-semibold text-purple-200">{event.year}</p>
                <h3 className="text-lg font-bold text-white">{event.title}</h3>
                <p className="max-w-3xl leading-relaxed text-gray-100">{event.description}</p>
              </li>
            ))}
          </ol>
        </section>
      )}
      {children}
      {relatedLinks && relatedLinks.length > 0 && (
        <nav aria-labelledby="topic-more" className="mt-14">
          <h2 id="topic-more" className="text-2xl font-bold text-white sm:text-3xl">{t.more}</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {relatedLinks.map((link) => <li key={link.href}><Link href={link.href} className="inline-flex min-h-11 items-center rounded-xl border border-white/20 bg-[#0a0e27]/70 px-4 font-medium text-white hover:border-purple-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">{link.name}</Link></li>)}
          </ul>
        </nav>
      )}
    </article>
  )
}
