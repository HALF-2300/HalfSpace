'use client'

import { BODIES, JOURNEY } from '@/lib/explorer/catalog'
import type { Destination, FlightState } from '@/lib/explorer/engine'

interface Props {
  focus: Destination
  flight: FlightState | null
  onTravel: (id: Destination) => void
}

/** Earth → Moon → Mars → Jupiter, with the current stop and any flight in progress. */
export default function JourneyBar({ focus, flight, onTravel }: Props) {
  const stops = JOURNEY as Destination[]
  const index = stops.indexOf(flight ? flight.to : focus)
  const next = stops[index + 1]
  return (
    <nav aria-label="Journey" data-ux-obstacle className="pointer-events-auto flex items-center gap-2">
      <ol className="glass flex items-center gap-1 rounded-2xl border border-purple-500/30 p-1.5" style={{ background: 'rgba(10, 14, 39, 0.78)' }}>
        {stops.map((id, i) => {
          const current = id === focus && !flight
          const target = flight?.to === id
          return (
            <li key={id} className="flex items-center">
              {i > 0 && (
                <span aria-hidden="true" className="mx-0.5 hidden h-px w-4 bg-gradient-to-r from-purple-500/30 to-blue-400/60 sm:block" />
              )}
              <button
                type="button"
                onClick={() => onTravel(id)}
                aria-current={current ? 'location' : undefined}
                className={`flex flex-col items-center gap-1 rounded-xl px-2 py-1.5 text-[11px] font-medium min-[420px]:flex-row min-[420px]:gap-2 min-[420px]:px-2.5 min-[420px]:py-2 min-[420px]:text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 sm:px-3 ${
                  current
                    ? 'bg-purple-500/30 text-white'
                    : target
                      ? 'bg-blue-500/20 text-blue-100'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${target ? 'animate-pulse' : ''}`}
                  style={{ background: BODIES[id].color, boxShadow: current ? `0 0 10px ${BODIES[id].color}` : undefined }}
                />
                <span>{BODIES[id].name}</span>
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
          aria-label={`Next stop: ${BODIES[next].name}`}
          className="whitespace-nowrap rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 px-3 py-3 min-[420px]:px-4 text-sm font-semibold text-white shadow-lg hover:from-purple-500 hover:to-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
        >
          <span className="hidden min-[420px]:inline">Next: </span>
          {BODIES[next].name} →
        </button>
      )}
    </nav>
  )
}
