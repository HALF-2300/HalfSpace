'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { Locale } from '@/lib/locale'
import { calendar, type SkyEvent } from '@/lib/sky/events'
import { localizedSkyHref, localizeSkyEvent, skyLocale } from '@/lib/sky/skyCopy'

const DAY = 86_400_000

const COPY: Record<Locale, { title: string; tonight: string; calendar: string }> = {
  en: { title: 'Next in the sky', tonight: 'Tonight’s sky from your city', calendar: 'Full calendar' },
  ar: { title: 'التالي في السماء', tonight: 'سماء الليلة من مدينتك', calendar: 'التقويم الكامل' },
  es: { title: 'Próximo en el cielo', tonight: 'El cielo de esta noche desde tu ciudad', calendar: 'Calendario completo' },
  zh: { title: '天空接下来', tonight: '从你的城市看今夜星空', calendar: '完整日历' },
}

/** The next sky events, worked out from today's date and shown in the visitor’s language. */
export default function NextInSky({ count = 4, locale = 'en' }: { count?: number; locale?: Locale }) {
  const t = COPY[locale]
  const [events, setEvents] = useState<SkyEvent[]>([])
  useEffect(() => {
    const now = Date.now()
    setEvents(calendar(now, now + 45 * DAY).slice(0, count))
  }, [count])

  return (
    <section className="rounded-2xl border border-white/15 bg-white/5 p-5 sm:p-6" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <h2 className="text-xl font-bold text-white">{t.title}</h2>
      <ul className="mt-4 space-y-3">
        {events.map((event) => {
          const text = localizeSkyEvent(event, locale)
          const href = localizedSkyHref(event.href, locale)
          return (
            <li key={`${event.time}${event.title}`} className="text-white/90">
              <span className="block text-sm text-white/70">{new Date(event.time).toLocaleDateString(skyLocale(locale), { weekday: 'long', day: 'numeric', month: 'long' })}</span>
              {href ? <Link href={href} className="underline underline-offset-4 hover:text-purple-200">{text.title}</Link> : text.title}
              <span className="mt-1 block text-sm text-white/70">{text.detail}</span>
            </li>
          )
        })}
      </ul>
      <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-purple-300">
        <Link href={locale === 'en' ? '/tonight' : `/${locale}/tonight`} className="underline underline-offset-4">{t.tonight}</Link>
        <Link href={locale === 'en' ? '/calendar' : `/${locale}/calendar`} className="underline underline-offset-4">{t.calendar}</Link>
      </p>
    </section>
  )
}
