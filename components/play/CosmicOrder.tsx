'use client'

import { useEffect, useMemo, useState } from 'react'
import { guess, puzzle, puzzleNumber, readSaved, shareText, TRIES, type Lang, type Saved } from '@/lib/play/cosmicOrder'
import { stamp } from '@/lib/play/passport'

const KEY = 'halfspace_cosmic_order'
const T = {
  en: {
    help: 'Tap two to swap them, or use the arrows. Planets mark the ones in the right place.', check: 'Check my order', tries: (n: number) => `${n} ${n === 1 ? 'try' : 'tries'} left`,
    won: ['Perfect, first try!', 'Brilliant!', 'Well done!', 'Got it!'], lost: 'Not this time. Here is the right order:', share: 'Share my result', copied: 'Copied. Paste it anywhere.',
    next: 'Next puzzle in', streak: 'Streak', best: 'Best', rate: 'Solved', up: 'Move up', down: 'Move down', number: 'Puzzle', loading: 'Setting up today’s puzzle…', right: 'in the right place',
  },
  ar: {
    help: 'اضغط على عنصرين لتبديلهما أو استخدم الأسهم. علامة الكوكب تعني أن العنصر في مكانه الصحيح.', check: 'تحقق من ترتيبي', tries: (n: number) => `المحاولات المتبقية: ${n}`,
    won: ['ممتاز، من أول محاولة!', 'رائع!', 'أحسنت!', 'نجحت!'], lost: 'ليس هذه المرة. هذا هو الترتيب الصحيح:', share: 'شارك نتيجتي', copied: 'تم النسخ. الصقه حيث تشاء.',
    next: 'اللغز التالي بعد', streak: 'السلسلة', best: 'الأفضل', rate: 'المحلولة', up: 'إلى أعلى', down: 'إلى أسفل', number: 'اللغز', loading: 'جارٍ تجهيز لغز اليوم…', right: 'في مكانه الصحيح',
  },
}

export default function CosmicOrder({ lang }: { lang: Lang }) {
  const t = T[lang]
  const [saved, setSaved] = useState<Saved | null>(null)
  const [picked, setPicked] = useState<number | null>(null)
  const [copied, setCopied] = useState(false)
  const [left, setLeft] = useState('')

  useEffect(() => {
    const start = () => {
      let before = readSaved(null)
      try {
        before = readSaved(localStorage.getItem(KEY))
      } catch {
        // No storage: today's puzzle still works.
      }
      const today = puzzleNumber(new Date())
      setPicked(null)
      setSaved(before.number === today ? before : { ...before, number: today, order: puzzle(today).start, rows: [] })
    }
    start()
    let day = puzzleNumber(new Date())
    const timer = setInterval(() => {
      const now = new Date()
      const seconds = Math.max(0, Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() - now.getTime()) / 1000))
      setLeft([seconds / 3600, (seconds / 60) % 60, seconds % 60].map((n) => String(Math.floor(n)).padStart(2, '0')).join(':'))
      if (puzzleNumber(now) !== day) {
        day = puzzleNumber(now)
        start()
      }
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const today = useMemo(() => (saved ? puzzle(saved.number) : null), [saved?.number]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!saved || !today) return <p role="status" className="flex min-h-[480px] items-center justify-center text-gray-300">{t.loading}</p>

  const { round, answer } = today
  const last = saved.rows[saved.rows.length - 1]
  const won = !!last?.every(Boolean)
  const over = won || saved.rows.length >= TRIES
  // Places shown to be right stay locked.
  const locked = (position: number) => saved.rows.some((row) => row[position])
  const keep = (next: Saved) => {
    setSaved(next)
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      // Not remembered, that's all.
    }
    const last = next.rows[next.rows.length - 1]
    if (last?.every(Boolean)) stamp('daily', `puzzle ${next.number}`)
  }
  const swap = (a: number, b: number) => {
    const order = [...saved.order]
    ;[order[a], order[b]] = [order[b], order[a]]
    setPicked(null)
    keep({ ...saved, order })
  }
  const step = (from: number, by: number) => {
    let to = from + by
    while (to >= 0 && to < saved.order.length && locked(to)) to += by
    if (to >= 0 && to < saved.order.length) swap(from, to)
  }
  const share = async () => {
    const text = shareText(saved.number, saved.rows, lang, `${window.location.origin}${lang === 'ar' ? '/ar' : ''}/play/daily`)
    try {
      if (navigator.share && /android|iphone|ipad/i.test(navigator.userAgent)) await navigator.share({ text })
      else {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 4000)
      }
    } catch {
      // Closed without sharing.
    }
  }

  const shown = over ? answer.map((_, i) => i) : saved.order
  const arrow = 'h-9 w-11 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white'
  return (
    <div className="mx-auto max-w-xl">
      <div className="rounded-3xl border border-white/15 bg-[#0c1030]/90 p-4 sm:p-6">
        <p className="text-sm text-purple-200">{t.number} {saved.number}</p>
        <h2 className="mt-1 text-2xl font-bold text-white">{round.title[lang]}</h2>
        <p className="mt-5 text-sm font-semibold text-gray-300">↑ {round.ends[0][lang]}</p>
        <ol className="my-2 space-y-2">
          {shown.map((item, position) => {
            const [en, ar, value] = answer[item]
            const right = over || locked(position)
            const name = lang === 'ar' ? ar : en
            return (
              <li key={item} className={`flex min-h-[60px] items-stretch overflow-hidden rounded-2xl border transition-colors ${right ? 'border-emerald-400/50 bg-emerald-900/40' : picked === position ? 'border-white bg-purple-700/60' : 'border-white/15 bg-white/[0.06]'}`}>
                <button
                  type="button"
                  disabled={right}
                  aria-pressed={picked === position}
                  onClick={() => (picked === null ? setPicked(position) : picked === position ? setPicked(null) : swap(picked, position))}
                  className="flex min-w-0 flex-1 items-center gap-3 px-4 text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
                >
                  <span className="min-w-0 flex-1 font-semibold text-white">{name}</span>
                  {right && <span className="text-sm text-emerald-100"><span className="tabular-nums">{round.format(value, lang)}</span> <span aria-hidden="true">🪐</span><span className="sr-only">, {t.right}</span></span>}
                </button>
                {!right && (
                  <span className="flex flex-col justify-center pe-1">
                    <button type="button" aria-label={`${t.up}: ${name}`} onClick={() => step(position, -1)} className={arrow}>▲</button>
                    <button type="button" aria-label={`${t.down}: ${name}`} onClick={() => step(position, 1)} className={arrow}>▼</button>
                  </span>
                )}
              </li>
            )
          })}
        </ol>
        <p className="text-sm font-semibold text-gray-300">↓ {round.ends[1][lang]}</p>

        {saved.rows.length > 0 && (
          <p aria-hidden="true" className="mt-5 text-center text-2xl leading-tight" dir="ltr">
            {saved.rows.map((row, i) => <span key={i} className="block">{row.map((ok) => (ok ? '🪐' : '⚫')).join('')}</span>)}
          </p>
        )}
        <div role="status" className="mt-4 text-center">
          {over ? <p className="text-xl font-bold text-white">{won ? t.won[saved.rows.length - 1] : t.lost}</p> : <p className="text-sm text-gray-300">{t.tries(TRIES - saved.rows.length)}</p>}
        </div>
        {over ? (
          <button type="button" onClick={share} className="mt-4 min-h-[52px] w-full rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-lg font-bold text-white hover:from-purple-500 hover:to-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
            {copied ? t.copied : t.share}
          </button>
        ) : (
          <button type="button" onClick={() => { setPicked(null); keep(guess(saved)) }} className="mt-4 min-h-[52px] w-full rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-lg font-bold text-white hover:from-purple-500 hover:to-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
            {t.check}
          </button>
        )}
        {!over && <p className="mt-3 text-center text-sm text-gray-400">{t.help}</p>}
      </div>
      <dl className="mt-4 grid grid-cols-4 gap-2 text-center">
        {([[t.streak, `${saved.streak}${saved.streak > 1 ? ' 🔥' : ''}`], [t.best, saved.best], [t.rate, saved.played ? `${Math.round((saved.won / saved.played) * 100)}%` : '–'], [t.next, left || '…']] as const).map(([label, value]) => (
          <div key={label} className="flex flex-col-reverse justify-end rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <dt className="text-xs text-gray-400">{label}</dt>
            <dd className="text-lg font-bold tabular-nums text-white">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
