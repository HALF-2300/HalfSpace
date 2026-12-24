import { LIGHT_KM_PER_S } from '../explorer/ephemeris.ts'
import { equatorial, type SkyBody } from './astro.ts'
import { ANDROMEDA, NAMED_STARS } from './namedStars.ts'

export const KM_PER_LY = 9_460_730_472_580.8

export type LightArrival = {
  id: string
  kind: 'body' | 'star' | 'galaxy'
  km: number
  seconds: number
}

const BODIES: SkyBody[] = ['moon', 'sun', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune']

export function lightSecondsFromKm(km: number) {
  return km / LIGHT_KM_PER_S
}

export function lightSecondsFromLy(ly: number) {
  return (ly * KM_PER_LY) / LIGHT_KM_PER_S
}

/** How old the light is that is arriving from each object right now. Planet distances are live. */
export function lightArrivingNow(time: number): LightArrival[] {
  const bodies = BODIES.map((id) => {
    const km = equatorial(id, time).km
    return { id, kind: 'body' as const, km, seconds: lightSecondsFromKm(km) }
  })
  const stars = NAMED_STARS.map((star) => ({
    id: star.id,
    kind: 'star' as const,
    km: star.ly * KM_PER_LY,
    seconds: lightSecondsFromLy(star.ly),
  }))
  const galaxy = {
    id: ANDROMEDA.id,
    kind: 'galaxy' as const,
    km: ANDROMEDA.ly * KM_PER_LY,
    seconds: lightSecondsFromLy(ANDROMEDA.ly),
  }
  return [...bodies, ...stars, galaxy].sort((a, b) => a.seconds - b.seconds)
}

export function formatLookback(seconds: number, lang: 'en' | 'ar' | 'es' | 'zh' = 'en') {
  const YEAR = 365.25 * 86_400
  if (seconds < 2) {
    const value = seconds.toFixed(2)
    return lang === 'ar' ? `${value} ثانية` : lang === 'es' ? `${value} s` : lang === 'zh' ? `${value} 秒` : `${value} seconds`
  }
  if (seconds < 90) {
    const value = seconds.toFixed(1)
    return lang === 'ar' ? `${value} ثانية` : lang === 'es' ? `${value} s` : lang === 'zh' ? `${value} 秒` : `${value} seconds`
  }
  if (seconds < 3600) {
    const minutes = Math.floor(seconds / 60)
    const rest = Math.round(seconds - minutes * 60)
    if (lang === 'ar') return `${minutes} د ${rest} ث`
    if (lang === 'zh') return `${minutes} 分 ${rest} 秒`
    return `${minutes} min ${rest} s`
  }
  if (seconds < 86_400) {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.round((seconds - hours * 3600) / 60)
    if (lang === 'ar') return `${hours} س ${minutes} د`
    if (lang === 'zh') return `${hours} 小时 ${minutes} 分`
    return `${hours} h ${minutes} min`
  }
  const years = seconds / YEAR
  if (years < 1000) {
    const value = years < 20 ? years.toFixed(1) : Math.round(years).toString()
    return lang === 'ar' ? `${value} سنة` : lang === 'es' ? `${value} años` : lang === 'zh' ? `${value} 年` : `${value} years`
  }
  if (years < 1_000_000) {
    const value = Math.round(years).toLocaleString('en-US')
    return lang === 'ar' ? `${value} سنة` : lang === 'es' ? `${value} años` : lang === 'zh' ? `${value} 年` : `${value} years`
  }
  const millions = (years / 1_000_000).toFixed(2)
  return lang === 'ar' ? `${millions} مليون سنة` : lang === 'es' ? `${millions} millones de años` : lang === 'zh' ? `${millions} 百万年` : `${millions} million years`
}
