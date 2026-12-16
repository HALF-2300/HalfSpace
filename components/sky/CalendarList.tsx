'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { EventKind, SkyEvent } from '@/lib/sky/events'

const KINDS: [EventKind, string, string][] = [
  ['eclipse', 'Eclipses', '🌘'],
  ['meteors', 'Meteor showers', '☄️'],
  ['planet', 'Planets', '🪐'],
  ['moon', 'Moon phases', '🌕'],
  ['season', 'Seasons', '🌍'],
]

/** The whole calendar is in the page; the browser hides past events and shows local times. */
export default function CalendarList({ events }: { events: SkyEvent[] }) {
  const [now, setNow] = useState<number | null>(null)
  const [hidden, setHidden] = useState<EventKind[]>([])
  useEffect(() => setNow(Date.now()), [])

  const zone = now === null ? 'UTC' : undefined
  const format = (time: number, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { ...options, timeZone: zone }).format(time)
  const shown = events.filter((e) => !hidden.includes(e.kind) && (now === null || e.time > now - 86_400_000))
  const months: [string, SkyEvent[]][] = []
  for (const event of shown) {
    const month = format(event.time, { month: 'long', year: 'numeric' })
    if (months[months.length - 1]?.[0] !== month) months.push([month, []])
    months[months.length - 1][1].push(event)
  }

  return (
    <>
      <div role="group" aria-label="Show" className="mt-8 flex flex-wrap gap-2">
        {KINDS.map(([kind, name, icon]) => {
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
      <p className="mt-3 text-sm text-gray-400">Times are in {now === null ? 'Universal Time (UTC)' : 'your device’s time zone'}.</p>
      {months.map(([month, list]) => (
        <section key={month} aria-label={month} className="mt-10">
          <h2 className="text-2xl font-bold text-white">{month}</h2>
          <ul className="mt-3 divide-y divide-white/10">
            {list.map((event) => (
              <li key={`${event.time}${event.title}`} className="grid gap-1 py-4 sm:grid-cols-[150px_1fr]">
                <time dateTime={new Date(event.time).toISOString()} className="text-sm font-medium text-purple-200">
                  {format(event.time, { weekday: 'short', day: 'numeric', month: 'short' })}, {format(event.time, { hour: '2-digit', minute: '2-digit' })}
                </time>
                <div>
                  <h3 className="font-semibold text-white">
                    <span aria-hidden="true">{KINDS.find(([k]) => k === event.kind)?.[2]}</span>{' '}
                    {event.href ? <Link href={event.href} className="underline decoration-purple-400/60 underline-offset-4 hover:decoration-purple-300">{event.title}</Link> : event.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-300">{event.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {!months.length && <p className="mt-10 text-gray-300">Choose at least one kind of event above.</p>}
    </>
  )
}
