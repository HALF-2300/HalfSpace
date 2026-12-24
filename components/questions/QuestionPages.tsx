import Link from 'next/link'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import ShareButton from '@/components/ShareButton'
import { findQuestion, QUESTIONS, SOURCES, TOPICS, type Question, type QuestionLang } from '@/data/questions'
import { findReference } from '@/data/reference'
import { PAGE_META } from '@/data/pageMeta'
import { arabicHref } from '@/lib/arabicHref'
import { pageHref } from '@/lib/locale'
import arabicMeta from '@/data/arabicMeta.json'
import LiveDistance from './LiveDistance'

const base = (lang: QuestionLang) => (lang === 'en' ? '/questions' : `/${lang}/questions`)
const T = {
  en: { all: 'Space questions', heading: 'Space questions, answered', intro: 'Short, clear answers to the things people ask most about space, with the explanation and the sources.', more: 'Keep exploring', related: 'Related questions', sources: 'Sources', share: 'Share this answer' },
  ar: { all: 'أسئلة الفضاء', heading: 'أسئلة الفضاء وإجاباتها', intro: 'إجابات قصيرة وواضحة عن أكثر ما يسأله الناس عن الفضاء، مع الشرح والمصادر.', more: 'تابع الاستكشاف', related: 'أسئلة ذات صلة', sources: 'المصادر', share: 'شارك الإجابة' },
  es: { all: 'Preguntas del espacio', heading: 'Preguntas del espacio, respondidas', intro: 'Respuestas cortas y claras a lo que más se pregunta sobre el espacio, con la explicación y las fuentes.', more: 'Sigue explorando', related: 'Preguntas relacionadas', sources: 'Fuentes', share: 'Comparte esta respuesta' },
  zh: { all: '太空问题', heading: '太空问题与解答', intro: '人们最常问的太空问题，先给简短清楚的答案，再给解释和来源。', more: '继续探索', related: '相关问题', sources: '来源', share: '分享这个答案' },
}

const PAGE_TITLES: Record<string, Partial<Record<QuestionLang, string>>> = {
  '/tonight': { ar: 'سماء الليلة', es: 'El cielo de esta noche', zh: '今夜星空' },
  '/calendar': { ar: 'التقويم الفلكي', es: 'Calendario astronómico', zh: '天文日历' },
  '/calendar/full-moons': { ar: 'مواعيد البدر', es: 'Fechas de luna llena', zh: '满月日期' },
  '/moon-phases': { es: 'Fases de la Luna', zh: '月相' },
}

const EXTRA: Record<string, Record<QuestionLang, string>> = {
  '/play/light-speed': { en: 'Ride a beam of light', ar: 'اركب شعاع ضوء', es: 'Viaja en un rayo de luz', zh: '乘着一束光' },
  '/play/gravity': { en: 'Play Gravity Shot', ar: 'العب «رمية الجاذبية»', es: 'Juega a Gravity Shot', zh: '玩引力射击' },
}

/** A readable name for a link, in the page's language where the page exists in it. */
function nameOf(href: string, lang: QuestionLang) {
  const [path] = href.split('#')
  const question = path.startsWith('/questions/') ? findQuestion(path.slice(11)) : undefined
  if (question) return { href: `${base(lang)}/${question.slug}`, name: question[lang].q }
  if (EXTRA[path]) return { href: pageHref(path, lang), name: EXTRA[path][lang] }
  const translated = lang === 'ar' ? arabicHref(path) : pageHref(path, lang)
  const slug = path.replace(/^\//, '').split('/')[0]
  const reference = findReference(slug)
  const localized = lang === 'es' || lang === 'zh' ? reference?.[lang]?.title : undefined
  const pageTitle = PAGE_TITLES[path]?.[lang]
  const title = localized ?? pageTitle ?? (arabicMeta as Record<string, string[]>)[translated]?.[0] ?? PAGE_META[path]?.[0] ?? path.split('/').pop()!.replace(/-/g, ' ')
  return { href: translated, name: title }
}

export function QuestionIndex({ lang }: { lang: QuestionLang }) {
  const t = T[lang]
  return (
    <div className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <Breadcrumbs lang={lang} items={[[t.all, base(lang)]]} />
      <h1 className="mt-4 text-4xl font-bold leading-tight text-white sm:text-5xl">{t.heading}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-300">{t.intro}</p>
      {(Object.keys(TOPICS) as Question['topic'][]).map((topic) => (
        <section key={topic} aria-labelledby={topic} className="mt-12">
          <h2 id={topic} className="text-2xl font-bold text-white">{TOPICS[topic][lang]}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {QUESTIONS.filter((question) => question.topic === topic).map((question) => (
              <li key={question.slug}>
                <Link href={`${base(lang)}/${question.slug}`} className="block h-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-purple-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400">
                  <h3 className="text-lg font-semibold text-white">{question[lang].q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-300">{question[lang].short}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

export function QuestionPage({ question, lang }: { question: Question; lang: QuestionLang }) {
  const t = T[lang]
  const answer = question[lang]
  const related = QUESTIONS.filter((other) => other.topic === question.topic && other !== question).slice(0, 4)
  return (
    <article className="relative z-10 mx-auto max-w-3xl px-4 pb-16 pt-28 text-lg leading-relaxed text-gray-200 sm:px-6" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <Breadcrumbs lang={lang} items={[[t.all, base(lang)], [answer.q, `${base(lang)}/${question.slug}`]]} />
      <h1 className="mt-4 text-4xl font-bold leading-tight text-white sm:text-5xl">{answer.q}</h1>
      <p className="mt-6 text-xl font-medium leading-relaxed text-white sm:text-2xl">{answer.short}</p>
      {question.live && <LiveDistance body={question.live} lang={lang} />}
      {answer.body.map((paragraph) => <p key={paragraph} className="mt-5">{paragraph}</p>)}
      <div className="mt-8">
        <ShareButton title={answer.q} label={t.share} />
      </div>

      <h2 className="mt-12 text-2xl font-bold text-white">{t.more}</h2>
      <ul className="mt-3">
        {question.more.map((href) => {
          const link = nameOf(href, lang)
          return <li key={href}><Link href={link.href} className="inline-block py-1.5 text-purple-300 underline-offset-4 hover:underline">{link.name}</Link></li>
        })}
      </ul>
      <h2 className="mt-10 text-2xl font-bold text-white">{t.related}</h2>
      <ul className="mt-3">
        {related.map((other) => <li key={other.slug}><Link href={`${base(lang)}/${other.slug}`} className="inline-block py-1.5 text-purple-300 underline-offset-4 hover:underline">{other[lang].q}</Link></li>)}
      </ul>
      <h2 className="mt-10 text-lg font-semibold text-white">{t.sources}</h2>
      <ul className="mt-2 text-base text-gray-400">
        {question.sources.map((id) => <li key={id}><a href={SOURCES[id][1]} rel="noopener" target="_blank" className="inline-block py-1 underline underline-offset-4 hover:text-white" dir="ltr">{SOURCES[id][0]}</a></li>)}
      </ul>
    </article>
  )
}
