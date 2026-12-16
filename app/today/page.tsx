'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { DailyDiscovery, NextDiscoveryCountdown } from '@/components/discovery'
import NextInSky from '@/components/live/NextInSky'
import { CosmicStreak } from '@/components/streak'

export default function TodayInSpacePage() {
  const [date, setDate] = useState('')
  useEffect(() => setDate(new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })), [])

  return (
    <div className="mx-auto min-h-screen max-w-5xl px-4 pb-16 pt-28">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-white md:text-5xl">Today in Space</h1>
        <p className="mt-3 min-h-7 text-lg text-gray-300">{date}</p>
        <p className="mt-1 text-gray-300">One new discovery every day, and what is coming up in the sky.</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <DailyDiscovery showJump />
        <div className="space-y-6">
          <NextInSky />
          <CosmicStreak />
          <NextDiscoveryCountdown />
        </div>
      </div>

      <p className="mt-12 flex flex-wrap justify-center gap-3">
        {[['/play/daily', 'Today’s puzzle'], ['/live', 'News and missions'], ['/journeys', 'Guided journeys']].map(([href, label]) => (
          <Link key={href} href={href} className="rounded-full border border-white/20 px-5 py-2.5 text-white hover:bg-white/10">{label}</Link>
        ))}
      </p>
    </div>
  )
}
