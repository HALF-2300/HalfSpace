'use client'

import { useId, useState } from 'react'
import { BODIES, GALILEAN } from '@/lib/explorer/catalog'
import { distance, GALILEAN_MOONS, moonPhase } from '@/lib/explorer/ephemeris'
import type { Destination, EngineSnapshot } from '@/lib/explorer/engine'
import { formatAu, formatKm, formatLightTime, moonPhaseName } from '@/lib/explorer/format'
import type { ImageryStatus } from '@/lib/explorer/textures'
import SizeComparison from './SizeComparison'

interface Props {
  body: Destination
  snapshot: EngineSnapshot | null
  imagery: ImageryStatus | undefined
  onOpenHalfMap: () => void
  onViewJupiterMoons: () => void
  onClose: () => void
}

function LiveRow({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-1">
      <dt className="text-gray-400 text-sm">{label}</dt>
      <dd className="text-right font-mono text-sm text-white">
        {value}
        {detail && <span className="block text-xs text-gray-400">{detail}</span>}
      </dd>
    </div>
  )
}

function liveRows(body: Destination, snapshot: EngineSnapshot) {
  const p = snapshot.positions
  const rows: { label: string; value: string; detail?: string }[] = []
  const fromSun = distance(p[body], p.sun)
  if (body === 'earth') {
    rows.push({ label: 'Distance from the Sun', value: formatKm(fromSun), detail: `${formatAu(fromSun)} · sunlight takes ${formatLightTime(fromSun)}` })
    const moon = distance(p.moon, p.earth)
    rows.push({ label: 'Distance to the Moon', value: formatKm(moon) })
  } else {
    const fromEarth = distance(p[body], p.earth)
    rows.push({
      label: 'Distance from Earth',
      value: formatKm(fromEarth),
      detail: `light takes ${formatLightTime(fromEarth)} one way`,
    })
    if (body === 'moon') {
      const phase = moonPhase(p.earth, p.moon)
      rows.push({ label: 'Phase seen from Earth', value: moonPhaseName(phase.illuminated, phase.waxing), detail: `${Math.round(phase.illuminated * 100)}% illuminated` })
    } else {
      rows.push({ label: 'Distance from the Sun', value: formatKm(fromSun), detail: formatAu(fromSun) })
    }
  }
  return rows
}

export default function InfoPanel({ body, snapshot, imagery, onOpenHalfMap, onViewJupiterMoons, onClose }: Props) {
  const info = BODIES[body]
  const headingId = useId()
  const [showAllFacts, setShowAllFacts] = useState(false)
  const facts = showAllFacts ? info.facts : info.facts.slice(0, 6)
  const diameterRatio = info.radiusKm.equatorial / BODIES.earth.radiusKm.equatorial
  const altitude = snapshot && snapshot.focus === body && !snapshot.flight ? snapshot.altitudeKm : null

  return (
    <section
      aria-labelledby={headingId}
      className="glass ux-fade-in pointer-events-auto flex max-h-full flex-col overflow-hidden rounded-2xl border border-purple-500/30 text-white shadow-2xl"
      style={{ background: 'rgba(10, 14, 39, 0.82)' }}
    >
      <header className="flex items-start justify-between gap-3 border-b border-white/10 px-5 pb-3 pt-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-purple-300">{info.kind}</p>
          <h2 id={headingId} className="text-3xl font-bold text-gradient">
            {info.name}
          </h2>
          <p className="mt-1 text-sm text-gray-300">{info.tagline}</p>
        </div>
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
      </header>

      <div className="overflow-y-auto px-5 pb-5 pt-3 [scrollbar-width:thin]">
        {body === 'earth' && (
          <button
            type="button"
            onClick={onOpenHalfMap}
            className="mb-4 flex w-full items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 px-4 py-3 text-left font-semibold shadow-lg hover:from-cyan-500 hover:to-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <span>
              Explore the surface in HalfMap
              <span className="block text-xs font-normal text-cyan-100">Opens the map at the place below you</span>
            </span>
            <span aria-hidden="true">🌍 →</span>
          </button>
        )}

        <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400">Right now</h3>
        {snapshot ? (
          <dl className="mt-1 divide-y divide-white/5">
            {liveRows(body, snapshot).map((row) => (
              <LiveRow key={row.label} {...row} />
            ))}
            {altitude !== null && <LiveRow label="Your altitude" value={formatKm(Math.max(0, altitude))} />}
          </dl>
        ) : (
          <p className="text-sm text-gray-400">Calculating…</p>
        )}
        <p className="mt-1 text-xs text-gray-500">Computed for the displayed time from JPL orbital elements.</p>

        {body === 'jupiter' && snapshot && (
          <>
            <h3 className="mt-5 text-xs font-semibold uppercase tracking-widest text-gray-400">The four large moons, right now</h3>
            <dl className="mt-1 divide-y divide-white/5">
              {GALILEAN_MOONS.map((id) => {
                const km = Math.hypot(...snapshot.moons[id])
                return (
                  <LiveRow
                    key={id}
                    label={GALILEAN[id].name}
                    value={formatKm(km)}
                    detail={`from Jupiter · orbits every ${GALILEAN[id].periodDays} days`}
                  />
                )
              })}
            </dl>
            <button
              type="button"
              onClick={onViewJupiterMoons}
              className="mt-2 w-full rounded-xl border border-amber-300/30 bg-amber-500/10 px-4 py-2.5 text-left text-sm font-semibold text-amber-100 hover:bg-amber-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              Show the moons’ orbits
              <span className="block text-xs font-normal text-amber-200/80">Then try 1 d/s to watch Io lap Jupiter in under two days</span>
            </button>
            <p className="mt-2 text-xs text-gray-500">
              Positions from Meeus’s theory of the Galilean satellites (within about 8,500 km of JPL Horizons). The moons are
              drawn as plain spheres in their typical colours, without surface imagery.
            </p>
          </>
        )}

        <h3 className="mt-5 text-xs font-semibold uppercase tracking-widest text-gray-400">Size, to scale</h3>
        <SizeComparison focus={body} />
        {body !== 'earth' && (
          <p className="text-xs text-gray-400">
            {diameterRatio > 1 ? `${diameterRatio.toFixed(1)}×` : `${diameterRatio.toFixed(2)}×`} Earth’s diameter
          </p>
        )}

        <h3 className="mt-5 text-xs font-semibold uppercase tracking-widest text-gray-400">Measured</h3>
        <dl className="mt-1 divide-y divide-white/5">
          {facts.map((fact) => (
            <LiveRow key={fact.label} label={fact.label} value={fact.value} detail={fact.note} />
          ))}
        </dl>
        {info.facts.length > 6 && (
          <button
            type="button"
            onClick={() => setShowAllFacts((v) => !v)}
            className="mt-1 text-sm text-purple-300 hover:text-purple-200 focus:outline-none focus-visible:underline"
            aria-expanded={showAllFacts}
          >
            {showAllFacts ? 'Fewer facts' : `All ${info.facts.length} facts`}
          </button>
        )}
        <p className="mt-1 text-xs text-gray-500">Source: NASA Planetary Fact Sheet.</p>

        {info.sections.map((section) => (
          <div key={section.title} className="mt-5">
            <h3 className="text-base font-semibold text-white">{section.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-gray-300">{section.body}</p>
          </div>
        ))}

        {info.imagery && (
          <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-3 text-xs leading-relaxed text-gray-400">
            <p>
              <span className="font-semibold text-gray-300">Imagery: </span>
              {imagery === 'fallback' ? 'Could not be loaded, so a simplified colour rendering is shown. ' : info.imagery.credit}
            </p>
            {info.imagery.note && imagery !== 'fallback' && <p className="mt-1">{info.imagery.note}</p>}
          </div>
        )}

        <h3 className="mt-5 text-xs font-semibold uppercase tracking-widest text-gray-400">Sources</h3>
        <ul className="mt-1 space-y-1 text-sm">
          {info.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-purple-300 underline-offset-2 hover:underline">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
