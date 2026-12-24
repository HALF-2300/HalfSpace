'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import QuietPage from '@/components/QuietPage'
import ShareButton from '@/components/ShareButton'
import { arabicHref } from '@/lib/arabicHref'
import { PROGRESS_KEY, readProgress, saveStep } from '@/lib/journeys/progress'
import type { Journey as JourneyData, Lang, Step } from '@/data/journeys/types'
import { DesignActivity, DistanceActivity, DropActivity, ReviewActivity } from './activities'
import { HeightActivity, PushActivity, ThrowActivity, TransferActivity } from './orbitActivities'
import LandingActivity, { type FlightRecord } from './LandingActivity'

const T = {
  en: { steps: 'Steps', depth: 'How deep?', depths: ['Just the idea', 'Explain it', 'Show me the maths'], understand: 'Why it works this way', investigate: 'The maths and the limits', sources: 'Sources', next: 'Next:', done: 'Done', guess: 'First, make a guess', right: 'Right!', wrong: 'Not quite.', finished: 'Journey complete', sofar: (a: number, b: number) => `${a} of ${b} done`, after: 'Where next?', share: 'Share this journey', again: 'Start over' },
  ar: { steps: 'الخطوات', depth: 'ما مقدار التعمق؟', depths: ['الفكرة فقط', 'اشرح لي', 'أرني الرياضيات'], understand: 'لماذا يحدث ذلك', investigate: 'الرياضيات وحدود النموذج', sources: 'المصادر', next: 'التالي:', done: 'تم', guess: 'خمّن أولًا', right: 'صحيح!', wrong: 'ليس تمامًا.', finished: 'أكملت الرحلة', sofar: (a: number, b: number) => `أُنجز ${a} من ${b}`, after: 'إلى أين بعد ذلك؟', share: 'شارك هذه الرحلة', again: 'ابدأ من جديد' },
}
const DEPTH_KEY = 'halfspace_depth'

/**
 * Runs any journey from data/journeys. All the text is in the page from the start, for readers and search
 * engines alike; progress and the chosen depth are remembered in the browser.
 */
export default function Journey({ journey, lang }: { journey: JourneyData; lang: Lang }) {
  const t = T[lang]
  const ids = journey.steps.map((step) => step.id)
  const [done, setDone] = useState<string[]>([])
  const [depth, setDepth] = useState(1)
  const [current, setCurrent] = useState(ids[0])
  const [flight, setFlight] = useState<FlightRecord | null>(null)

  useEffect(() => {
    try {
      setDone(readProgress(localStorage.getItem(PROGRESS_KEY), journey.slug, ids))
      const saved = Number(localStorage.getItem(DEPTH_KEY) ?? 1)
      if ([0, 1, 2].includes(saved)) setDepth(saved)
    } catch {
      // Starts fresh.
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)),
      { rootMargin: '-35% 0px -60% 0px' },
    )
    ids.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // On a narrow screen the steps scroll sideways: keep the current one in view, without moving the page.
  const bar = useRef<HTMLOListElement>(null)
  useEffect(() => {
    const item = bar.current?.children[ids.indexOf(current)] as HTMLElement | undefined
    if (!bar.current || !item) return
    const [list, box] = [bar.current.getBoundingClientRect(), item.getBoundingClientRect()]
    if (box.left < list.left || box.right > list.right) bar.current.scrollBy({ left: box.left + box.width / 2 - list.left - list.width / 2, behavior: 'smooth' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current])

  const finish = useCallback(
    (id: string) => {
      setDone((before) => (before.includes(id) ? before : [...before, id]))
      saveStep(journey.slug, id)
    },
    [journey.slug],
  )
  const choose = (value: number) => {
    setDepth(value)
    try {
      localStorage.setItem(DEPTH_KEY, String(value))
    } catch {
      // Not remembered.
    }
  }
  const restart = () => {
    setDone([])
    setFlight(null)
    try {
      const all = JSON.parse(localStorage.getItem(PROGRESS_KEY) ?? '{}')
      delete all[journey.slug]
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(all))
    } catch {
      // Nothing to clear.
    }
    document.getElementById(ids[0])?.scrollIntoView({ behavior: 'smooth' })
  }

  const all = ids.every((id) => done.includes(id))
  return (
    <>
      <QuietPage />
      <div className="sticky top-20 z-30 -mx-4 mt-8 border-y border-white/10 bg-[#0a0e27]/95 px-4 sm:-mx-6 sm:px-6">
        <nav aria-label={t.steps} className="mx-auto max-w-5xl">
          <ol ref={bar} className="flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
            {journey.steps.map((step, i) => {
              const complete = done.includes(step.id)
              return (
                <li key={step.id} className="flex-1">
                  <a
                    href={`#${step.id}`}
                    aria-current={current === step.id ? 'step' : undefined}
                    className={`flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-3 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${current === step.id ? 'bg-purple-600/60 text-white' : 'text-gray-300 hover:bg-white/10'}`}
                  >
                    <span aria-hidden="true" className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs ${complete ? 'bg-emerald-400 text-black' : 'border border-white/40'}`}>{complete ? '✓' : i + 1}</span>
                    {step[lang].nav}
                    {complete && <span className="sr-only">, {t.done}</span>}
                  </a>
                </li>
              )
            })}
          </ol>
        </nav>
      </div>

      <div role="group" aria-label={t.depth} className="mt-6 flex flex-wrap items-center gap-2 text-sm">
        <span className="pe-2 text-gray-300">{t.depth}</span>
        {t.depths.map((name, i) => (
          <button key={name} type="button" aria-pressed={depth === i} onClick={() => choose(i)} className={`min-h-11 rounded-full border px-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${depth === i ? 'border-purple-300 bg-purple-600/60 text-white' : 'border-white/25 text-gray-300 hover:bg-white/10'}`}>
            {name}
          </button>
        ))}
      </div>

      {journey.steps.map((step, i) => (
        <StepSection
          key={step.id}
          step={step}
          number={i + 1}
          lang={lang}
          depth={depth}
          next={journey.steps[i + 1]}
          flight={flight}
          onFlight={setFlight}
          onDone={finish}
        />
      ))}

      <section aria-labelledby="journey-end" className="mt-20 rounded-3xl border border-purple-300/30 bg-gradient-to-br from-purple-800/50 to-blue-900/50 p-6 sm:p-10">
        <p className="text-sm font-semibold text-purple-200">{t.sofar(done.length, ids.length)}</p>
        <h2 id="journey-end" className="mt-1 text-3xl font-bold text-white">{all ? t.finished : t.after}</h2>
        {all && <p className="mt-3 max-w-2xl text-lg leading-relaxed text-gray-100">{journey[lang].end}</p>}
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {journey.next.map((item) => (
            <li key={item.href}>
              <Link href={lang === 'ar' ? arabicHref(item.href) : item.href} className="block h-full rounded-2xl border border-white/15 bg-[#0a0e27]/60 p-5 hover:border-white/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                <span className="block font-semibold text-white">{item[lang]}</span>
                <span className="mt-1 block text-sm text-gray-200">{item.why[lang]}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <ShareButton title={journey[lang].title} label={t.share} />
          {done.length > 0 && <button type="button" onClick={restart} className="min-h-11 rounded-xl px-5 text-sm font-semibold text-gray-200 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">{t.again}</button>}
        </div>
      </section>
    </>
  )
}

function StepSection({ step, number, lang, depth, next, flight, onFlight, onDone }: {
  step: Step
  number: number
  lang: Lang
  depth: number
  next?: Step
  flight: FlightRecord | null
  onFlight: (flight: FlightRecord) => void
  onDone: (id: string) => void
}) {
  const t = T[lang]
  const text = step[lang]
  const finished = useCallback(() => onDone(step.id), [onDone, step.id])
  return (
    <section id={step.id} aria-labelledby={`${step.id}-title`} className="scroll-mt-40 pt-16">
      <h2 id={`${step.id}-title`} className="text-3xl font-bold text-white sm:text-4xl">{number}. {text.title}</h2>
      <p className="mt-3 max-w-3xl text-xl text-purple-100">{text.question}</p>
      {step.predict && <Predict predict={step.predict} lang={lang} />}
      <div className="mt-6">
        {step.activity === 'distance' && <DistanceActivity lang={lang} onDone={finished} />}
        {step.activity === 'drop' && <DropActivity lang={lang} onDone={finished} />}
        {step.activity === 'landing' && <LandingActivity lang={lang} onDone={finished} onFlight={onFlight} />}
        {step.activity === 'review' && <ReviewActivity lang={lang} flight={flight} onDone={finished} />}
        {step.activity === 'design' && <DesignActivity lang={lang} onDone={finished} />}
        {step.activity === 'throw' && <ThrowActivity lang={lang} onDone={finished} />}
        {step.activity === 'height' && <HeightActivity lang={lang} onDone={finished} />}
        {step.activity === 'push' && <PushActivity lang={lang} onDone={finished} />}
        {step.activity === 'transfer' && <TransferActivity lang={lang} onDone={finished} />}
      </div>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-100">{text.discover}</p>
      {/* Opened by the chosen depth, and still free to open or close one by one. */}
      <Layer key={`u${depth}`} title={t.understand} open={depth >= 1} paragraphs={text.understand} />
      <Layer key={`i${depth}`} title={t.investigate} open={depth >= 2} paragraphs={text.investigate}>
        <p className="mt-3 text-sm text-gray-300">
          {t.sources}:{' '}
          {step.sources.map(([name, url], i) => (
            <span key={url}>{i > 0 && ' · '}<a href={url} target="_blank" rel="noopener" dir="ltr" className="underline underline-offset-4 hover:text-white">{name}</a></span>
          ))}
        </p>
      </Layer>
      {next && (
        <a href={`#${next.id}`} className="mt-8 inline-flex min-h-12 items-center rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 font-bold text-white hover:from-purple-500 hover:to-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
          {t.next} {next[lang].title}
        </a>
      )}
    </section>
  )
}

function Layer({ title, open, paragraphs, children }: { title: string; open: boolean; paragraphs: string[]; children?: React.ReactNode }) {
  return (
    <details open={open} className="mt-5 max-w-3xl border-s-2 border-purple-400/40 ps-5">
      <summary className="cursor-pointer py-2 font-semibold text-white">{title}</summary>
      {paragraphs.map((paragraph) => <p key={paragraph} className="mt-2 leading-relaxed text-gray-200">{paragraph}</p>)}
      {children}
    </details>
  )
}

function Predict({ predict, lang }: { predict: NonNullable<Step['predict']>; lang: Lang }) {
  const t = T[lang]
  const text = predict[lang]
  const [choice, setChoice] = useState<number | null>(null)
  const group = useRef<HTMLFieldSetElement>(null)
  return (
    <fieldset ref={group} className="mt-6 max-w-3xl rounded-2xl border border-white/15 bg-white/[0.04] p-5">
      <legend className="px-2 text-sm font-semibold text-purple-200">{t.guess}</legend>
      <p className="font-semibold text-white">{text.q}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {text.options.map((option, i) => {
          const state = choice === null ? '' : i === predict.answer ? 'border-emerald-300 bg-emerald-800/60' : i === choice ? 'border-amber-300 bg-amber-900/50' : 'opacity-60'
          return (
            <button key={option} type="button" disabled={choice !== null} onClick={() => setChoice(i)} className={`min-h-11 rounded-xl border border-white/25 px-4 text-white enabled:hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${state}`}>
              {option}
            </button>
          )
        })}
      </div>
      <p role="status" className="mt-3 leading-relaxed text-gray-100">{choice !== null && <><strong>{choice === predict.answer ? t.right : t.wrong}</strong> {text.why}</>}</p>
    </fieldset>
  )
}
