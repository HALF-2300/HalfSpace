'use client'

import { BODIES, SOLAR_DESTINATIONS } from '@/lib/explorer/catalog'
import type { FlightState, Stop } from '@/lib/explorer/engine'
import { nextStop, SCALES, scaleOf, stopColor, stopName, type ScaleId } from './stops'

interface Props {
  stop: Stop
  flight: FlightState | null
  /** The body to return to when "Planets" is chosen from further out. */
  lastBody: Stop
  onTravel: (stop: Stop) => void
}

/**
 * The journey from a single world to the observable universe: a ladder of scales and, at the
 * planetary scale, every body in the Solar System.
 */
export default function JourneyBar({ stop, flight, lastBody, onTravel }: Props) {
  const heading = flight ? flight.to : stop
  const scale = scaleOf(heading)
  const next = nextStop(heading)
  const showBodies = scale === 'planets' || scale === 'solar-system'
  const goScale = (id: ScaleId) => onTravel(id === 'planets' ? lastBody : id)

  return (
    <nav aria-label="Journey" data-ux-obstacle className="pointer-events-auto flex max-w-full flex-col items-center gap-1.5">
      {showBodies && (
        <ol
          aria-label="Solar System"
          className="glass flex max-w-full items-center gap-0.5 overflow-x-auto rounded-2xl border border-white/10 p-1 [scrollbar-width:none]"
          style={{ background: 'rgba(10, 14, 39, 0.7)' }}
        >
          {SOLAR_DESTINATIONS.map((id) => {
            const current = id === stop && !flight
            const target = flight?.to === id
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => onTravel(id)}
                  aria-current={current ? 'location' : undefined}
                  title={BODIES[id].name}
                  className={`flex items-center gap-1.5 whitespace-nowrap rounded-xl px-2 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
                    current ? 'bg-purple-500/30 text-white' : target ? 'bg-blue-500/20 text-blue-100' : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-full ${target ? 'animate-pulse' : ''}`}
                    style={{ background: BODIES[id].color, boxShadow: current ? `0 0 8px ${BODIES[id].color}` : undefined }}
                  />
                  <span className={current || target ? '' : 'hidden md:inline'}>{BODIES[id].name}</span>
                </button>
              </li>
            )
          })}
        </ol>
      )}
      <div className="flex max-w-full items-center gap-2">
        <ol
          aria-label="Scale"
          className="glass flex max-w-full items-center gap-0.5 overflow-x-auto rounded-2xl border border-purple-500/30 p-1.5 [scrollbar-width:none]"
          style={{ background: 'rgba(10, 14, 39, 0.82)' }}
        >
          {SCALES.map((item, i) => {
            const current = item.id === scaleOf(stop) && !flight
            const target = flight !== null && item.id === scale
            return (
              <li key={item.id} className="flex items-center">
                {i > 0 && <span aria-hidden="true" className="mx-0.5 hidden h-px w-3 bg-gradient-to-r from-purple-500/30 to-blue-400/60 xl:block" />}
                <button
                  type="button"
                  onClick={() => goScale(item.id)}
                  aria-current={current ? 'location' : undefined}
                  className={`flex items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 sm:text-sm ${
                    current ? 'bg-purple-500/30 text-white' : target ? 'bg-blue-500/20 text-blue-100' : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="sm:hidden">{item.short}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                  <kbd className="hidden rounded bg-white/10 px-1 text-[10px] text-gray-400 lg:inline">{i + 1}</kbd>
                </button>
              </li>
            )
          })}
        </ol>
        {next && !flight && (
          <button
            type="button"
            onClick={() => onTravel(next)}
            aria-label={`Next stop: ${stopName(next)}`}
            className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 px-3 py-3 text-sm font-semibold text-white shadow-lg hover:from-purple-500 hover:to-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 min-[420px]:px-4"
          >
            <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: stopColor(next) }} />
            <span className="hidden min-[420px]:inline">Next:</span>
            {stopName(next)} →
          </button>
        )}
      </div>
    </nav>
  )
}
