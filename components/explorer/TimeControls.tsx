'use client'

import { formatUtc } from '@/lib/explorer/format'

export const RATES = [
  { rate: 0, label: 'Pause', short: '❚❚' },
  { rate: 1, label: 'Real time', short: '1×' },
  { rate: 3600, label: '1 hour per second', short: '1 h/s' },
  { rate: 86400, label: '1 day per second', short: '1 d/s' },
  { rate: 86400 * 7, label: '1 week per second', short: '1 wk/s' },
] as const

interface Props {
  time: number | null
  rate: number
  live: boolean
  onRate: (rate: number) => void
  onNow: () => void
}

export default function TimeControls({ time, rate, live, onRate, onNow }: Props) {
  return (
    <div
      role="group"
      data-ux-obstacle
      aria-label="Simulation time"
      className="glass pointer-events-auto rounded-2xl border border-purple-500/30 px-3 py-2 text-white"
      style={{ background: 'rgba(10, 14, 39, 0.78)' }}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-xs text-gray-200" aria-live="off">
          {time !== null ? formatUtc(time) : '—'}
        </p>
        {live ? (
          <span className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Now
          </span>
        ) : (
          <button
            type="button"
            onClick={onNow}
            className="rounded-md px-1.5 text-[11px] font-semibold uppercase tracking-wider text-purple-300 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
          >
            Back to now
          </button>
        )}
      </div>
      <div className="mt-1.5 flex gap-1">
        {RATES.map((option) => (
          <button
            key={option.rate}
            type="button"
            onClick={() => onRate(option.rate)}
            aria-pressed={rate === option.rate}
            aria-label={option.label}
            title={option.label}
            className={`rounded-lg px-2 py-1 text-xs font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
              rate === option.rate ? 'bg-purple-500/40 text-white' : 'text-gray-300 hover:bg-white/10'
            }`}
          >
            {option.short}
          </button>
        ))}
      </div>
    </div>
  )
}
