'use client'

import { useId, useState } from 'react'
import { BODIES, PLANETS } from '@/lib/explorer/catalog'
import { SOLAR_SYSTEM_INFO } from '@/lib/explorer/cosmicCatalog'
import { distance, type BodyId } from '@/lib/explorer/ephemeris'
import type { EngineSnapshot, Stop } from '@/lib/explorer/engine'
import { formatAu, formatLightTime } from '@/lib/explorer/format'
import SizeComparison from './SizeComparison'

interface Props {
  snapshot: EngineSnapshot | null
  onTravel: (stop: Stop) => void
  onClose: () => void
}

/** NASA Planetary Fact Sheet values: orbital period (days), moons. */
const ORBIT: Record<string, { period: string; moons: string }> = {
  mercury: { period: '88 days', moons: '0' },
  venus: { period: '225 days', moons: '0' },
  earth: { period: '365 days', moons: '1' },
  mars: { period: '687 days', moons: '2' },
  jupiter: { period: '11.9 years', moons: '95' },
  saturn: { period: '29.4 years', moons: '274' },
  uranus: { period: '84 years', moons: '28' },
  neptune: { period: '165 years', moons: '16' },
}

type Sort = 'order' | 'earth' | 'size'

/** The whole Solar System: where each planet is right now, and how they compare. */
export default function SolarSystemPanel({ snapshot, onTravel, onClose }: Props) {
  const headingId = useId()
  const [sort, setSort] = useState<Sort>('order')
  const p = snapshot?.positions
  const rows = PLANETS.map((id) => ({
    id,
    fromSun: p ? distance(p[id], p.sun) : null,
    fromEarth: p && id !== 'earth' ? distance(p[id], p.earth) : null,
  }))
  if (sort === 'earth') rows.sort((a, b) => (a.fromEarth ?? 0) - (b.fromEarth ?? 0))
  if (sort === 'size') rows.sort((a, b) => BODIES[b.id].radiusKm.mean - BODIES[a.id].radiusKm.mean)

  return (
    <section
      aria-labelledby={headingId}
      className="glass ux-fade-in pointer-events-auto flex max-h-full flex-col overflow-hidden rounded-2xl border border-purple-500/30 text-white shadow-2xl"
      style={{ background: 'rgba(10, 14, 39, 0.82)' }}
    >
      <header className="flex items-start justify-between gap-3 border-b border-white/10 px-5 pb-3 pt-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-purple-300">{SOLAR_SYSTEM_INFO.scale}</p>
          <h2 id={headingId} className="text-3xl font-bold text-gradient">
            {SOLAR_SYSTEM_INFO.name}
          </h2>
          <p className="mt-1 text-sm text-gray-300">{SOLAR_SYSTEM_INFO.tagline}</p>
        </div>
        <CloseButton onClose={onClose} />
      </header>
      <div className="overflow-y-auto px-5 pb-5 pt-3 [scrollbar-width:thin]">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400">The planets right now</h3>
          <div role="group" aria-label="Sort planets" className="flex gap-1 text-[11px]">
            {(
              [
                ['order', 'From Sun'],
                ['earth', 'From Earth'],
                ['size', 'Size'],
              ] as [Sort, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setSort(id)}
                aria-pressed={sort === id}
                className={`rounded-md px-1.5 py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${sort === id ? 'bg-purple-500/30 text-white' : 'text-gray-400 hover:text-white'}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <table className="mt-2 w-full text-left text-sm">
          <caption className="sr-only">Planets: distance from the Sun and from Earth now, orbital period and number of moons</caption>
          <thead>
            <tr className="text-[11px] uppercase tracking-wider text-gray-500">
              <th scope="col" className="py-1 font-medium">Planet</th>
              <th scope="col" className="py-1 text-right font-medium">From Sun</th>
              <th scope="col" className="py-1 text-right font-medium">From Earth</th>
              <th scope="col" className="hidden py-1 pl-3 text-right font-medium min-[420px]:table-cell">Year</th>
              <th scope="col" className="py-1 pl-3 text-right font-medium">Moons</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {rows.map(({ id, fromSun, fromEarth }) => (
              <tr key={id}>
                <th scope="row" className="py-1.5 font-normal">
                  <button
                    type="button"
                    onClick={() => onTravel(id as BodyId)}
                    className="flex items-center gap-2 rounded text-gray-100 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                  >
                    <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: BODIES[id].color }} />
                    {BODIES[id].name}
                  </button>
                </th>
                <td className="py-1.5 text-right font-mono text-xs">{fromSun !== null ? formatAu(fromSun) : '—'}</td>
                <td className="py-1.5 text-right font-mono text-xs">
                  {fromEarth !== null ? (
                    <>
                      {formatAu(fromEarth)}
                      <span className="block text-[10px] text-gray-500">light {formatLightTime(fromEarth)}</span>
                    </>
                  ) : (
                    '—'
                  )}
                </td>
                <td className="hidden py-1.5 pl-3 text-right text-xs text-gray-300 min-[420px]:table-cell">{ORBIT[id].period}</td>
                <td className="py-1.5 pl-3 text-right text-xs text-gray-300">{ORBIT[id].moons}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-1 text-xs text-gray-500">
          Distances in astronomical units (1 AU = Earth’s mean distance from the Sun, 149.6 million km), computed for the displayed time from
          JPL orbital elements. Periods and moon counts: NASA Planetary Fact Sheets.
        </p>

        <h3 className="mt-5 text-xs font-semibold uppercase tracking-widest text-gray-400">Sizes, to scale</h3>
        <SizeComparison />
        <p className="text-xs text-gray-400">Jupiter is 11 times Earth’s diameter; the Sun, 10 times Jupiter’s.</p>

        <div className="mt-5 space-y-3 text-sm leading-relaxed text-gray-300">
          <p>
            <span className="font-semibold text-white">Mostly empty.</span> Planets are drawn at their true size, so from this far out they are far
            smaller than a pixel: labels mark where they are. If the Sun were a large grapefruit, Earth would be a grain of sand about 15 metres away and
            Neptune one of rice nearly half a kilometre away.
          </p>
          <p>
            <span className="font-semibold text-white">Keep zooming out</span> or choose <em>Nearby stars</em> to leave the planets behind. The
            nearest star is about 9,000 times farther away than Neptune.
          </p>
        </div>
      </div>
    </section>
  )
}

export function CloseButton({ onClose }: { onClose: () => void }) {
  return (
    <button
      type="button"
      onClick={onClose}
      className="rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
      aria-label="Hide details"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    </button>
  )
}
