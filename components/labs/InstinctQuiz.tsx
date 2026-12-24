'use client'

import { useMemo, useState } from 'react'
import type { Lang } from '@/data/reference/types'
import { QUESTIONS } from '@/data/questions'
import { QUIZ_PACKS } from '@/lib/content'
import { recordQuiz } from '@/lib/progress'

const T = {
  en: { title: 'Check Your Instinct', next: 'Next', share: 'Copy result', copied: 'Copied', score: 'Score', pick: 'Choose the short answer that belongs to this question.' },
  ar: { title: 'اختبر حدسك', next: 'التالي', share: 'انسخ النتيجة', copied: 'تم النسخ', score: 'النتيجة', pick: 'اختر الإجابة القصيرة التي تخص هذا السؤال.' },
  es: { title: 'Pon a prueba tu intuición', next: 'Siguiente', share: 'Copiar resultado', copied: 'Copiado', score: 'Puntuación', pick: 'Elige la respuesta corta que corresponde a esta pregunta.' },
  zh: { title: '检验你的直觉', next: '下一题', share: '复制结果', copied: '已复制', score: '得分', pick: '选出属于这个问题的简短答案。' },
}

export default function InstinctQuiz({ lang, packId = 'instinct-home' }: { lang: Lang; packId?: string }) {
  const t = T[lang]
  const pack = QUIZ_PACKS.find((item) => item.id === packId) ?? QUIZ_PACKS[0]
  const questions = pack.questionSlugs.map((slug) => QUESTIONS.find((item) => item.slug === slug)).filter(Boolean)
  const [step, setStep] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const current = questions[step]
  const options = useMemo(() => {
    if (!current) return []
    return [...questions].sort((a, b) => a!.slug.localeCompare(b!.slug)).map((item) => item![lang].short)
  }, [current, questions, lang])
  if (!current) return null
  const done = step >= questions.length
  const share = `${t.title}: ${score}/${questions.length} — HalfSPACE`
  if (done) {
    return (
      <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-5" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <h2 className="text-2xl font-bold text-white">{t.title}</h2>
        <p className="mt-3 text-lg text-white">{t.score}: <span dir="ltr">{score}/{questions.length}</span></p>
        <button type="button" className="mt-4 min-h-11 rounded-xl border border-white/20 px-4 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400" onClick={async () => { await navigator.clipboard.writeText(share); setCopied(true) }}>{copied ? t.copied : t.share}</button>
      </section>
    )
  }
  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-5" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <h2 className="text-2xl font-bold text-white">{t.title}</h2>
      <p className="mt-2 text-sm text-gray-300">{t.pick}</p>
      <p className="mt-4 text-lg text-white">{current[lang].q}</p>
      <p className="mt-1 text-sm text-purple-200" dir="ltr">{step + 1}/3</p>
      <ul className="mt-4 space-y-2">
        {options.map((option) => (
          <li key={option}>
            <button
              type="button"
              disabled={picked !== null}
              onClick={() => {
                const correct = option === current[lang].short
                setPicked(option)
                if (correct) setScore((value) => value + 1)
              }}
              className={`w-full rounded-xl border px-4 py-3 text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${picked === option ? 'border-purple-400 bg-purple-500/20 text-white' : 'border-white/15 text-gray-100'}`}
            >
              {option}
            </button>
          </li>
        ))}
      </ul>
      {picked && (
        <button
          type="button"
          className="mt-4 min-h-11 rounded-xl bg-purple-600 px-4 font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
          onClick={() => {
            const nextScore = score
            if (step + 1 >= questions.length) recordQuiz(nextScore, questions.length)
            setPicked(null)
            setStep((value) => value + 1)
          }}
        >
          {t.next}
        </button>
      )}
    </section>
  )
}
