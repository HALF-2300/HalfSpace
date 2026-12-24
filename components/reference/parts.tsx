'use client'

import { useId } from 'react'

/** Controls and read-outs shared by every experiment, so that they look and behave alike. */

export { chip, main, plain } from './styles'

export function Slider({ label, shown, value, min, max, step = 1, onChange }: { label: string; shown: string; value: number; min: number; max: number; step?: number; onChange: (value: number) => void }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="flex flex-wrap items-baseline justify-between gap-x-3 text-gray-200">
        {label} <strong className="text-xl tabular-nums text-white">{shown}</strong>
      </label>
      <input id={id} dir="ltr" type="range" min={min} max={max} step={step} value={value} aria-valuetext={shown} onChange={(e) => onChange(Number(e.target.value))} className="mt-1 block h-11 w-full accent-purple-400" />
    </div>
  )
}

export function Stats({ items }: { items: [label: string, value: string, note?: string][] }) {
  return (
    <dl className="grid grid-cols-2 gap-2 lg:grid-cols-4">
      {items.map(([label, value, note]) => (
        <div key={label} className="rounded-xl border border-white/10 bg-white/[0.05] p-3 sm:p-4">
          <dt className="text-sm text-gray-300">{label}</dt>
          <dd className="mt-0.5 text-lg font-bold leading-snug text-white sm:text-xl">{value}</dd>
          {note && <dd className="text-xs leading-relaxed text-gray-300">{note}</dd>}
        </div>
      ))}
    </dl>
  )
}

/** A number the way a person would say it: three figures, then thousand, million, billion. */
export function say(value: number, ar: boolean | 'en' | 'ar' | 'es' | 'zh' = false, figures = 3): string {
  if (!isFinite(value)) return '∞'
  const lang = ar === true ? 'ar' : ar === false ? 'en' : ar
  const size = Math.abs(value)
  const units: [number, string, string, string, string][] = [[1e24, '', '', '', ''], [1e12, 'trillion', 'تريليون', 'billones', '万亿'], [1e9, 'billion', 'مليار', 'mil millones', '十亿'], [1e6, 'million', 'مليون', 'millones', '百万']]
  if (size >= 1e15 || (size > 0 && size < 1e-4)) {
    const power = Math.floor(Math.log10(size))
    const digits = String(Math.abs(power)).replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])
    return `${Number((value / 10 ** power).toPrecision(2))} × 10${power < 0 ? '⁻' : ''}${digits}`
  }
  for (const [unit, en, arabic, es, zh] of units.slice(1)) if (size >= unit) return `${Number((value / unit).toPrecision(figures)).toLocaleString('en-US')} ${lang === 'ar' ? arabic : lang === 'es' ? es : lang === 'zh' ? zh : en}`
  return Number(value.toPrecision(figures)).toLocaleString('en-US', { maximumFractionDigits: 8 }).replace('-', '−')
}

/** A length of time in seconds, in the unit that suits it. */
export function sayTime(seconds: number, ar: boolean | 'en' | 'ar' | 'es' | 'zh' = false): string {
  const lang = ar === true ? 'ar' : ar === false ? 'en' : ar
  const units: [number, string, string, string, string][] = [[31_557_600, 'years', 'سنة', 'años', '年'], [86_400, 'days', 'يومًا', 'días', '天'], [3_600, 'hours', 'ساعة', 'horas', '小时'], [60, 'minutes', 'دقيقة', 'minutos', '分钟'], [1, 'seconds', 'ثانية', 'segundos', '秒'], [1e-3, 'milliseconds', 'ملّي ثانية', 'milisegundos', '毫秒'], [0, 'microseconds', 'ميكروثانية', 'microsegundos', '微秒']]
  const [unit, en, arabic, es, zh] = units.find(([size]) => seconds >= size * 2)!
  return `${say(seconds / (unit || 1e-6), lang)} ${lang === 'ar' ? arabic : lang === 'es' ? es : lang === 'zh' ? zh : en}`
}
