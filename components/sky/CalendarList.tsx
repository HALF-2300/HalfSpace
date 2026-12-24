'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { Locale } from '@/lib/locale'
import type { EventKind, SkyEvent } from '@/lib/sky/events'
import { localizedSkyHref, localizeSkyEvent, skyLocale } from '@/lib/sky/skyCopy'

const KINDS: Record<Locale, [EventKind, string, string][]> = {
  en: [['eclipse', 'Eclipses', '🌘'], ['meteors', 'Meteor showers', '☄️'], ['planet', 'Planets', '🪐'], ['moon', 'Moon phases', '🌕'], ['season', 'Seasons', '🌍']],
  ar: [['eclipse', 'الكسوف والخسوف', '🌘'], ['meteors', 'زخات الشهب', '☄️'], ['planet', 'الكواكب', '🪐'], ['moon', 'أطوار القمر', '🌕'], ['season', 'الفصول', '🌍']],
  es: [['eclipse', 'Eclipses', '🌘'], ['meteors', 'Lluvias de meteoros', '☄️'], ['planet', 'Planetas', '🪐'], ['moon', 'Fases de la Luna', '🌕'], ['season', 'Estaciones', '🌍']],
  zh: [['eclipse', '日食和月食', '🌘'], ['meteors', '流星雨', '☄️'], ['planet', '行星', '🪐'], ['moon', '月相', '🌕'], ['season', '季节', '🌍']],
}

const COPY: Record<Locale, { show: string; utc: string; local: string; empty: string }> = {
  en: { show: 'Show', utc: 'Universal Time (UTC)', local: 'your device’s time zone', empty: 'Choose at least one kind of event above.' },
  ar: { show: 'اعرض', utc: 'التوقيت العالمي', local: 'المنطقة الزمنية لجهازك', empty: 'اختر نوعًا واحدًا على الأقل من الأحداث أعلاه.' },
  es: { show: 'Mostrar', utc: 'tiempo universal (UTC)', local: 'la zona horaria de tu dispositivo', empty: 'Elige al menos un tipo de suceso arriba.' },
  zh: { show: '显示', utc: '世界时（UTC）', local: '你设备的时区', empty: '请至少选择上面的一种事件。' },
}

/** The whole calendar is in the page; the browser hides past events and shows local times. */
export default function CalendarList({ events, lang = 'en' }: { events: SkyEvent[]; lang?: Locale }) {
  const [now, setNow] = useState<number | null>(null)
  const [hidden, setHidden] = useState<EventKind[]>([])
  useEffect(() => setNow(Date.now()), [])

  const kinds = KINDS[lang]
  const t = COPY[lang]
  const zone = now === null ? 'UTC' : undefined
  const format = (time: number, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(skyLocale(lang), { ...options, timeZone: zone }).format(time)
  const shown = events.filter((e) => !hidden.includes(e.kind) && (now === null || e.time > now - 86_400_000))
  const months: [string, SkyEvent[]][] = []
  for (const event of shown) {
    const month = format(event.time, { month: 'long', year: 'numeric' })
    if (months[months.length - 1]?.[0] !== month) months.push([month, []])
    months[months.length - 1][1].push(event)
  }

  return (
    <>
      <div role="group" aria-label={t.show} className="mt-8 flex flex-wrap gap-2">
        {kinds.map(([kind, name, icon]) => {
          const on = !hidden.includes(kind)
          return (
            <button
              key={kind}
              type="button"
              aria-pressed={on}
              onClick={() => setHidden(on ? [...hidden, kind] : hidden.filter((k) => k !== kind))}
              className={`min-h-11 rounded-full border px-4 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${on ? 'border-purple-300/50 bg-purple-600/40 text-white' : 'border-white/20 text-gray-400'}`}
            >
              <span aria-hidden="true">{icon}</span> {name}
            </button>
          )
        })}
      </div>
      <p className="mt-3 text-sm text-gray-400">{lang === 'zh' ? `时间为${now === null ? t.utc : t.local}。` : lang === 'ar' ? `المواعيد بـ${now === null ? t.utc : t.local}.` : lang === 'es' ? `Las horas están en ${now === null ? t.utc : t.local}.` : `Times are in ${now === null ? t.utc : t.local}.`}</p>
      {months.map(([month, list]) => (
        <section key={month} aria-label={month} className="mt-10">
          <h2 className="text-2xl font-bold text-white">{month}</h2>
          <ul className="mt-3 divide-y divide-white/10">
            {list.map((event) => {
              const text = localizeSkyEvent(event, lang)
              return (
                <li key={`${event.time}${event.title}`} className="grid gap-1 py-4 sm:grid-cols-[150px_1fr]">
                  <time dateTime={new Date(event.time).toISOString()} className="text-sm font-medium text-purple-200">
                    {format(event.time, { weekday: 'short', day: 'numeric', month: 'short' })}, {format(event.time, { hour: '2-digit', minute: '2-digit' })}
                  </time>
                  <div>
                    <h3 className="font-semibold text-white">
                      <span aria-hidden="true">{kinds.find(([k]) => k === event.kind)?.[2]}</span>{' '}
                      {event.href ? <Link href={localizedSkyHref(event.href, lang) ?? event.href} className="underline decoration-purple-400/60 underline-offset-4 hover:decoration-purple-300">{text.title}</Link> : text.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-300">{text.detail}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
      {!months.length && <p className="mt-10 text-gray-300">{t.empty}</p>}
    </>
  )
}
