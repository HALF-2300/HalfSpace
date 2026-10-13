import { KM_PER_AU, LIGHT_KM_PER_S } from './ephemeris'

const grouped = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })
const oneDecimal = new Intl.NumberFormat('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

export function formatKm(km: number): string {
  if (km >= 1e9) return `${oneDecimal.format(km / 1e9)} billion km`
  if (km >= 1e6) return `${oneDecimal.format(km / 1e6)} million km`
  if (km >= 100) return `${grouped.format(km)} km`
  return `${oneDecimal.format(km)} km`
}

export function formatAu(km: number): string {
  return `${(km / KM_PER_AU).toFixed(km > 10 * KM_PER_AU ? 2 : 3)} AU`
}

/** One-way light travel time over a distance. */
export function formatLightTime(km: number): string {
  const s = km / LIGHT_KM_PER_S
  if (s < 60) return `${s.toFixed(2)} s`
  const minutes = Math.floor(s / 60)
  if (minutes < 60) return `${minutes} min ${Math.round(s - minutes * 60)} s`
  return `${Math.floor(minutes / 60)} h ${minutes % 60} min`
}

export function formatUtc(ms: number): string {
  const d = new Date(ms)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())} UTC`
}

export function moonPhaseName(illuminated: number, waxing: boolean): string {
  if (illuminated < 0.02) return 'New Moon'
  if (illuminated > 0.98) return 'Full Moon'
  if (Math.abs(illuminated - 0.5) < 0.04) return waxing ? 'First Quarter' : 'Last Quarter'
  return `${waxing ? 'Waxing' : 'Waning'} ${illuminated < 0.5 ? 'Crescent' : 'Gibbous'}`
}
