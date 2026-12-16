'use client'

import { useEffect, useState } from 'react'
import { distance, heliocentricPositions, julianDateTT, moonPhase } from '@/lib/explorer/ephemeris'
import { formatKm, formatLightTime, moonPhaseName } from '@/lib/explorer/format'
import type { Locale } from '@/data/sitemap'

/**
 * The sky computed for this moment, in the browser, from the same ephemeris as the 3D explorer
 * (JPL orbital elements and a lunar theory checked against JPL Horizons).
 */

interface Sky {
  phase: string
  illuminated: number
  waxing: boolean
  moonKm: number
  sunKm: number
  marsLight: string
  jupiterLight: string
  neptuneLight: string
}

const PHASES_AR: Record<string, string> = {
  'New Moon': 'محاق',
  'Full Moon': 'بدر',
  'First Quarter': 'تربيع أول',
  'Last Quarter': 'تربيع أخير',
  'Waxing Crescent': 'هلال متزايد',
  'Waning Crescent': 'هلال متناقص',
  'Waxing Gibbous': 'أحدب متزايد',
  'Waning Gibbous': 'أحدب متناقص',
}

const COPY = {
  en: {
    title: 'Right now',
    note: 'Computed in your browser for this moment from JPL orbital elements.',
    moon: 'The Moon',
    lit: 'lit',
    moonDistance: 'Moon from Earth',
    sun: 'Earth from the Sun',
    light: 'Light from Mars takes',
    jupiter: 'from Jupiter',
    neptune: 'from Neptune',
    open: 'See it in 3D →',
  },
  ar: {
    title: 'الآن',
    note: 'محسوبة في متصفحك لهذه اللحظة من العناصر المدارية لمختبر الدفع النفاث (JPL).',
    moon: 'القمر',
    lit: 'مضاء',
    moonDistance: 'بُعد القمر عن الأرض',
    sun: 'بُعد الأرض عن الشمس',
    light: 'يصل ضوء المريخ في',
    jupiter: 'من المشتري',
    neptune: 'من نبتون',
    open: 'شاهده بالأبعاد الثلاثية ←',
  },
}

function compute(): Sky {
  const p = heliocentricPositions(julianDateTT(Date.now()))
  const phase = moonPhase(p.earth, p.moon)
  return {
    phase: moonPhaseName(phase.illuminated, phase.waxing),
    illuminated: phase.illuminated,
    waxing: phase.waxing,
    moonKm: distance(p.moon, p.earth),
    sunKm: distance(p.earth, p.sun),
    marsLight: formatLightTime(distance(p.mars, p.earth)),
    jupiterLight: formatLightTime(distance(p.jupiter, p.earth)),
    neptuneLight: formatLightTime(distance(p.neptune, p.earth)),
  }
}

/** A small drawing of the Moon's lit fraction (northern-hemisphere orientation). */
function MoonGlyph({ illuminated, waxing }: { illuminated: number; waxing: boolean }) {
  // The terminator is an ellipse whose half-width runs from +r (new) through 0 (quarter) to −r (full).
  const r = 26
  const k = r * (1 - 2 * illuminated)
  const lit = waxing ? 1 : 0 // waxing: lit on the right
  const path = `M 32 ${32 - r} A ${r} ${r} 0 0 ${lit} 32 ${32 + r} A ${Math.abs(k)} ${r} 0 0 ${k > 0 ? 1 - lit : lit} 32 ${32 - r} Z`
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r={r} fill="#1f2433" />
      <path d={path} fill="#e8e4da" />
    </svg>
  )
}

export default function RightNow({ locale }: { locale: Locale }) {
  const t = locale === 'ar' ? COPY.ar : COPY.en
  // Computed after mount, so the server and the browser never disagree about "now".
  const [sky, setSky] = useState<Sky | null>(null)
  useEffect(() => {
    setSky(compute())
    const timer = window.setInterval(() => setSky(compute()), 60_000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section className="glass flex h-full flex-col rounded-2xl border border-purple-500/25 p-6" aria-labelledby="right-now">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="right-now" className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-300">
          {t.title}
        </h2>
        <span className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Live
        </span>
      </div>
      {sky ? (
        <>
          <div className="mt-4 flex items-center gap-4">
            <MoonGlyph illuminated={sky.illuminated} waxing={sky.waxing} />
            <div>
              <p className="text-sm text-gray-400">{t.moon}</p>
              <p className="text-xl font-semibold text-white">{locale === 'ar' ? PHASES_AR[sky.phase] ?? sky.phase : sky.phase}</p>
              <p className="text-sm text-gray-300">
                {Math.round(sky.illuminated * 100)}% {t.lit}
              </p>
            </div>
          </div>
          <dl className="mt-4 divide-y divide-white/5 text-sm">
            <div className="flex justify-between gap-3 py-2">
              <dt className="text-gray-400">{t.moonDistance}</dt>
              <dd className="font-mono text-white">{formatKm(sky.moonKm)}</dd>
            </div>
            <div className="flex justify-between gap-3 py-2">
              <dt className="text-gray-400">{t.sun}</dt>
              <dd className="font-mono text-white">{formatKm(sky.sunKm)}</dd>
            </div>
            <div className="flex justify-between gap-3 py-2">
              <dt className="text-gray-400">{t.light}</dt>
              <dd className="text-right font-mono text-white">
                {sky.marsLight}
                <span className="block text-xs text-gray-400">
                  {sky.jupiterLight} {t.jupiter} · {sky.neptuneLight} {t.neptune}
                </span>
              </dd>
            </div>
          </dl>
        </>
      ) : (
        <p className="mt-4 h-[188px] text-sm text-gray-400" role="status">
          …
        </p>
      )}
      <p className="mt-auto pt-3 text-xs text-gray-500">{t.note}</p>
      <a href="/universe#moon" className="mt-2 text-sm font-semibold text-purple-300 hover:text-purple-200">
        {t.open}
      </a>
    </section>
  )
}
