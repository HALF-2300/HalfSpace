'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { DailyDiscovery, NextDiscoveryCountdown } from '@/components/discovery'
import NextInSky from '@/components/live/NextInSky'
import { CosmicStreak } from '@/components/streak'

const COPY = {
  en: {
    title: 'Today in Space',
    lead: 'One new discovery every day, and what is coming up in the sky.',
    locale: 'en-GB',
    links: [
      ['/play/daily', 'Today’s puzzle'],
      ['/live', 'News and missions'],
      ['/journeys', 'Guided journeys'],
      ['/moon-phases', 'Moon from your city'],
    ] as [string, string][],
  },
  ar: {
    title: 'اليوم في الفضاء',
    lead: 'اكتشاف جديد كل يوم، وما سيظهر في السماء قريبًا.',
    locale: 'ar',
    links: [
      ['/ar/play/daily', 'لغز اليوم'],
      ['/live', 'الأخبار والبعثات (بالإنجليزية)'],
      ['/ar/journeys', 'رحلات مرشدة'],
      ['/ar/moon-phases', 'القمر من مدينتك'],
    ] as [string, string][],
  },
}

export default function TodayPage({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const t = COPY[locale]
  const [date, setDate] = useState('')
  useEffect(() => setDate(new Date().toLocaleDateString(t.locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })), [t.locale])

  return (
    <div className="mx-auto min-h-screen max-w-5xl px-4 pb-16 pt-28" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-white md:text-5xl">{t.title}</h1>
        <p className="mt-3 min-h-7 text-lg text-gray-300">{date}</p>
        <p className="mt-1 text-gray-300">{t.lead}</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <DailyDiscovery showJump locale={locale} />
        <div className="space-y-6">
          <NextInSky locale={locale} />
          <CosmicStreak />
          <NextDiscoveryCountdown locale={locale} />
        </div>
      </div>

      <p className="mt-12 flex flex-wrap justify-center gap-3">
        {t.links.map(([href, label]) => (
          <Link key={href} href={href} className="rounded-full border border-white/20 px-5 py-2.5 text-white hover:bg-white/10">
            {label}
          </Link>
        ))}
      </p>
    </div>
  )
}
