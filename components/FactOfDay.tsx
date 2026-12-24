'use client'

import { getFactOfTheDay } from '@/data/spaceFacts'

const labels: Record<string, { heading: string; more: string }> = {
  en: { heading: 'Fact of the day', more: 'More space facts →' },
  ar: { heading: 'حقيقة اليوم', more: '← المزيد من حقائق الفضاء' },
  es: { heading: 'Dato del día', more: 'Más datos del espacio →' },
  zh: { heading: '今日事实', more: '更多太空事实 →' },
}

export default function FactOfDay({ locale = 'en' }: { locale?: string }) {
  const fact = getFactOfTheDay()
  const isAr = locale === 'ar'
  const title = isAr ? fact.title_ar : fact.title_en
  const body = isAr ? fact.body_ar : fact.body_en
  const t = labels[locale] ?? labels.en

  return (
    <section
      className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-purple-500/25 bg-gradient-to-br from-purple-900/30 via-slate-950/40 to-blue-900/25 p-6"
      aria-labelledby="fact-of-day"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="fact-of-day" className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-300">
          {t.heading}
        </h2>
        <span className="rounded-full border border-white/10 px-2 py-0.5 text-[11px] text-gray-400">{fact.category}</span>
      </div>
      <p className="mt-4 text-2xl font-semibold leading-snug text-white">{title}</p>
      <p className="mt-3 text-base leading-relaxed text-gray-300">{body}</p>
      <a href="/space-facts" className="mt-auto pt-5 text-sm font-semibold text-purple-300 hover:text-purple-200">
        {isAr ? '← المزيد من حقائق الفضاء (بالإنجليزية)' : t.more}
      </a>
    </section>
  )
}
