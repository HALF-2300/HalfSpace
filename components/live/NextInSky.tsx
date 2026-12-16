'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { calendar, type SkyEvent } from '@/lib/sky/events'

const DAY = 86_400_000

/** The next sky events, worked out from today's date. */
export default function NextInSky({ count = 4 }: { count?: number }) {
  const [events, setEvents] = useState<SkyEvent[]>([])
  useEffect(() => {
    const now = Date.now()
    setEvents(calendar(now, now + 45 * DAY).slice(0, count))
  }, [count])

  return (
    <section className="rounded-2xl border border-white/15 bg-white/5 p-5 sm:p-6">
      <h2 className="text-xl font-bold text-white">Next in the sky</h2>
      <ul className="mt-4 space-y-3">
        {events.map((event) => (
          <li key={`${event.time}${event.title}`} className="text-white/90">
            <span className="block text-sm text-white/70">{new Date(event.time).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
            {event.href ? <Link href={event.href} className="underline underline-offset-4 hover:text-purple-200">{event.title}</Link> : event.title}
          </li>
        ))}
      </ul>
      <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-purple-300">
        <Link href="/tonight" className="underline underline-offset-4">Tonight’s sky from your city</Link>
        <Link href="/calendar" className="underline underline-offset-4">Full calendar</Link>
      </p>
    </section>
  )
}
