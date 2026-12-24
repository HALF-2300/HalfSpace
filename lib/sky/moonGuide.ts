/**
 * Tonight’s Moon for a city: rise, direction, evening viewing, tomorrow, and the next full Moon.
 * Times come from the site ephemeris in astro.ts. Predictions never include weather.
 */
import { bodyHorizontal, compass, crossings, DAY, moonPhaseName, moonState, type Place } from './astro.ts'
import { moonPhases } from './events.ts'

const HORIZON = -0.833

export type ZonedParts = { year: number; month: number; day: number; hour: number; minute: number; second: number }

export function zonedParts(time: number, zone: string): ZonedParts {
  const bag: Record<string, string> = {}
  for (const part of new Intl.DateTimeFormat('en-GB', {
    timeZone: zone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(time))) {
    if (part.type !== 'literal') bag[part.type] = part.value
  }
  return {
    year: Number(bag.year),
    month: Number(bag.month),
    day: Number(bag.day),
    hour: Number(bag.hour),
    minute: Number(bag.minute),
    second: Number(bag.second),
  }
}

/** UTC instant of a civil clock time in an IANA zone, including daylight-saving changes. */
export function zonedTime(year: number, month: number, day: number, hour: number, minute: number, zone: string) {
  let guess = Date.UTC(year, month - 1, day, hour, minute, 0)
  for (let i = 0; i < 4; i++) {
    const p = zonedParts(guess, zone)
    const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second)
    const wanted = Date.UTC(year, month - 1, day, hour, minute, 0)
    guess += wanted - asUtc
  }
  return guess
}

export function localDayBounds(time: number, zone: string) {
  const p = zonedParts(time, zone)
  const start = zonedTime(p.year, p.month, p.day, 0, 0, zone)
  const next = zonedParts(start + 36 * 3_600_000, zone)
  const end = zonedTime(next.year, next.month, next.day, 0, 0, zone)
  return { start, end, year: p.year, month: p.month, day: p.day }
}

export type MoonDay = {
  dateLabel: string
  rise: number | null
  set: number | null
  riseAz: number | null
  riseDirection: string | null
  daylightRise: boolean
  alwaysUp: boolean
  alwaysDown: boolean
  sunset: number | null
  sunrise: number | null
  eveningStart: number | null
  eveningEnd: number | null
  eveningOpportunity: boolean
  phase: string
  illuminated: number
}

export type MoonGuide = {
  available: boolean
  reason?: string
  zone: string
  today: MoonDay | null
  tomorrow: MoonDay | null
  nextFullMoon: number | null
  nextRise: number | null
  nextEvening: number | null
}

function sunUp(time: number, place: Place) {
  return bodyHorizontal('sun', time, place).alt > HORIZON
}

function moonUp(time: number, place: Place) {
  return bodyHorizontal('moon', time, place).alt > HORIZON
}

function describeDay(time: number, place: Place, zone: string): MoonDay {
  const { start, end } = localDayBounds(time, zone)
  const moon = crossings('moon', HORIZON, start, end, place)
  const sun = crossings('sun', HORIZON, start, end, place)
  const rise = moon.find((c) => c.rising)?.time ?? null
  const set = moon.find((c) => !c.rising)?.time ?? null
  const sunset = sun.find((c) => !c.rising)?.time ?? null
  const sunrise = sun.find((c) => c.rising)?.time ?? null
  const risePos = rise === null ? null : bodyHorizontal('moon', rise, place)
  const daylightRise = rise !== null && sunUp(rise, place)
  const noon = (start + end) / 2
  const alwaysUp = rise === null && set === null && moonUp(noon, place)
  const alwaysDown = rise === null && set === null && !moonUp(noon, place)

  let eveningStart: number | null = null
  let eveningEnd: number | null = null
  const nightFrom = sunset ?? start + 18 * 3_600_000
  const nextSunrise = crossings('sun', HORIZON, nightFrom, nightFrom + DAY, place).find((c) => c.rising)?.time ?? end
  if (moonUp(nightFrom, place) || (rise !== null && rise >= nightFrom && rise < nextSunrise)) {
    eveningStart = moonUp(nightFrom, place) ? nightFrom : rise
    const laterSet = crossings('moon', HORIZON, eveningStart!, nextSunrise, place).find((c) => !c.rising)
    eveningEnd = laterSet?.time ?? nextSunrise
  }

  const state = moonState((start + end) / 2)
  const p = zonedParts(time, zone)
  return {
    dateLabel: `${p.year}-${String(p.month).padStart(2, '0')}-${String(p.day).padStart(2, '0')}`,
    rise,
    set,
    riseAz: risePos?.az ?? null,
    riseDirection: risePos ? compass(risePos.az) : null,
    daylightRise,
    alwaysUp,
    alwaysDown,
    sunset,
    sunrise,
    eveningStart,
    eveningEnd,
    eveningOpportunity: eveningStart !== null,
    phase: moonPhaseName(state.elongation),
    illuminated: state.illuminated,
  }
}

function nextCrossing(from: number, place: Place, rising: boolean) {
  const found = crossings('moon', HORIZON, from, from + 3 * DAY, place).find((c) => c.rising === rising)
  return found?.time ?? null
}

export function moonGuide(now: number, place: Place, zone: string): MoonGuide {
  try {
    if (!Number.isFinite(now) || !Number.isFinite(place.lat) || !Number.isFinite(place.lon) || !zone) {
      return { available: false, reason: 'Place or time is missing.', zone, today: null, tomorrow: null, nextFullMoon: null, nextRise: null, nextEvening: null }
    }
    const today = describeDay(now, place, zone)
    const tomorrow = describeDay(localDayBounds(now, zone).end + 3_600_000, place, zone)
    const nextFullMoon = moonPhases(180, now, now + 40 * DAY)[0] ?? null
    const nextRise = today.rise && today.rise > now ? today.rise : nextCrossing(now, place, true)
    let nextEvening = today.eveningOpportunity && (today.eveningEnd ?? 0) > now ? Math.max(now, today.eveningStart ?? now) : null
    if (nextEvening === null) {
      for (let i = 1; i <= 4 && nextEvening === null; i++) {
        const later = describeDay(now + i * DAY, place, zone)
        if (later.eveningOpportunity) nextEvening = later.eveningStart
      }
    }
    return { available: true, zone, today, tomorrow, nextFullMoon, nextRise, nextEvening }
  } catch {
    return { available: false, reason: 'The Moon times could not be calculated.', zone, today: null, tomorrow: null, nextFullMoon: null, nextRise: null, nextEvening: null }
  }
}

export function clockLabel(time: number | null, zone: string, locale = 'en-GB') {
  if (time === null) return null
  return new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone: zone }).format(time)
}

export function dateLabel(time: number, zone: string, locale = 'en-GB') {
  return new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: zone }).format(time)
}

export function calendarStamp(time: number) {
  return new Date(time).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')
}
