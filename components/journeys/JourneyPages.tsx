import Link from 'next/link'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { JOURNEYS } from '@/data/journeys'
import type { Journey as JourneyData, Lang } from '@/data/journeys/types'
import Journey from './Journey'

const base = (lang: Lang) => (lang === 'ar' ? '/ar/journeys' : '/journeys')
const T = {
  en: { all: 'Journeys', heading: 'Guided journeys', intro: 'Start with a question, try it for yourself, and find out why it works. Each journey saves your place as you go.', minutes: 'minutes', steps: 'steps', start: 'Start' },
  ar: { all: 'الرحلات', heading: 'رحلات مرشدة', intro: 'ابدأ بسؤال، وجرّب بنفسك، واكتشف لماذا يحدث ذلك. وتحفظ كل رحلة المكان الذي وصلت إليه.', minutes: 'دقيقة', steps: 'خطوات', start: 'ابدأ' },
}

export function JourneyIndex({ lang }: { lang: Lang }) {
  const t = T[lang]
  return (
    <div className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6">
      <Breadcrumbs lang={lang} items={[[t.all, base(lang)]]} />
      <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">{t.heading}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-300">{t.intro}</p>
      <ul className="mt-10 grid gap-4">
        {JOURNEYS.map((journey) => (
          <li key={journey.slug}>
            <Link href={`${base(lang)}/${journey.slug}`} className="flex flex-col gap-6 rounded-3xl border border-purple-300/30 bg-gradient-to-br from-purple-800/50 to-blue-900/50 p-6 hover:border-purple-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:flex-row sm:items-center sm:p-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={journey.image} alt="" width={140} height={140} className="h-28 w-28 shrink-0 rounded-full object-cover" />
              <span className="flex-1">
                <span className="block text-lg text-purple-100">{journey[lang].question}</span>
                <span className="block text-3xl font-bold text-white">{journey[lang].title}</span>
                <span className="mt-2 block leading-relaxed text-gray-200">{journey[lang].summary}</span>
                <span className="mt-2 block text-sm text-gray-300">{journey.steps.length} {t.steps} · {journey.minutes} {t.minutes}</span>
              </span>
              <span className="self-start rounded-xl bg-white px-6 py-3 font-bold text-purple-900 sm:self-center">{t.start}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function JourneyPage({ journey, lang }: { journey: JourneyData; lang: Lang }) {
  const t = T[lang]
  return (
    <div className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6">
      <Breadcrumbs lang={lang} items={[[t.all, base(lang)], [journey[lang].title, `${base(lang)}/${journey.slug}`]]} />
      <p className="mt-6 text-xl text-purple-200">{journey[lang].question}</p>
      <h1 className="mt-1 text-4xl font-bold text-white sm:text-6xl">{journey[lang].title}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-200">{journey[lang].summary}</p>
      <Journey journey={journey} lang={lang} />
    </div>
  )
}
