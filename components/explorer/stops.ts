import { BODIES } from '@/lib/explorer/catalog'
import { COSMIC_LEVELS, type CosmicLevel } from '@/lib/explorer/cosmic'
import { LEVELS, SOLAR_SYSTEM_INFO } from '@/lib/explorer/cosmicCatalog'
import { isCosmicLevel, JOURNEY, type Stop } from '@/lib/explorer/engine'

/** Names, colours and order of the explorer's stops, for the interface. */

export function stopName(stop: Stop): string {
  if (stop === 'solar-system') return SOLAR_SYSTEM_INFO.name
  if (isCosmicLevel(stop)) return LEVELS[stop].name
  return BODIES[stop].name
}

export function stopColor(stop: Stop): string {
  if (stop === 'solar-system') return '#ffd27a'
  if (isCosmicLevel(stop)) return LEVEL_COLOURS[stop]
  return BODIES[stop].color
}

const LEVEL_COLOURS: Record<CosmicLevel, string> = {
  stars: '#fde68a',
  'milky-way': '#c4b5fd',
  'local-group': '#93c5fd',
  'cosmic-web': '#fbbf24',
  'observable-universe': '#f87171',
}

export type ScaleId = 'planets' | 'solar-system' | CosmicLevel

/** The scale ladder, from a single world to everything visible. */
export const SCALES: { id: ScaleId; label: string; short: string }[] = [
  { id: 'planets', label: 'Planets', short: 'Planets' },
  { id: 'solar-system', label: 'Solar System', short: 'Solar Sys.' },
  ...COSMIC_LEVELS.map((id) => ({ id, label: LEVELS[id].short, short: LEVELS[id].short.replace('Nearby stars', 'Stars').replace('Local Group', 'Local Grp') })),
]

export function scaleOf(stop: Stop): ScaleId {
  if (stop === 'solar-system' || isCosmicLevel(stop)) return stop
  return 'planets'
}

/** Side trips (the Sun, Mercury, Venus) continue the journey from Earth. */
export function nextStop(stop: Stop): Stop | null {
  const index = JOURNEY.indexOf(stop)
  if (index < 0) return 'earth'
  return JOURNEY[index + 1] ?? null
}

export function previousStop(stop: Stop): Stop | null {
  const index = JOURNEY.indexOf(stop)
  if (index < 0) return null
  return JOURNEY[index - 1] ?? null
}

const grouped = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })
const oneDecimal = new Intl.NumberFormat('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const twoDecimals = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const AU_PER_LY = 63_241.077

/** A distance in light-years, in the most readable unit. */
export function formatLy(ly: number): string {
  if (ly < 0.02) return `${grouped.format(ly * AU_PER_LY)} AU`
  if (ly < 10) return `${twoDecimals.format(ly)} light-years`
  if (ly < 100) return `${oneDecimal.format(ly)} light-years`
  if (ly < 1e6) return `${grouped.format(ly)} light-years`
  if (ly < 1e9) return `${oneDecimal.format(ly / 1e6)} million light-years`
  return `${oneDecimal.format(ly / 1e9)} billion light-years`
}

/** How long light takes to cross a distance given in light-years. */
export function formatLightYears(ly: number): string {
  const hours = ly * 365.25 * 24
  if (hours < 48) return `${oneDecimal.format(hours)} hours`
  if (ly < 2) return `${grouped.format(ly * 365.25)} days`
  if (ly < 100) return `${oneDecimal.format(ly)} years`
  if (ly < 1e6) return `${grouped.format(ly)} years`
  if (ly < 1e9) return `${oneDecimal.format(ly / 1e6)} million years`
  return `${oneDecimal.format(ly / 1e9)} billion years`
}
