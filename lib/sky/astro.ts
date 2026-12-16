/**
 * Where things are in the sky for a place and time, from the site's own ephemeris (JPL orbital
 * elements and a lunar theory, checked against JPL Horizons). Accurate to a small fraction of a
 * degree, and rise and set times to a minute or two for a flat horizon: good for looking up, not for
 * navigation.
 */
import { equatorialToEcliptic, heliocentricPositions, julianDateTT, KM_PER_AU, LIGHT_KM_PER_S, OBLIQUITY_J2000_DEG, skyDirection, type Vec3 } from '../explorer/ephemeris.ts'

const DEG = Math.PI / 180
export const DAY = 86_400_000
const wrap = (deg: number) => ((deg % 360) + 360) % 360
/** An angle as −180…180. */
export const signed = (deg: number) => wrap(deg + 180) - 180

export const SKY_BODIES = ['moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'] as const
export type SkyBody = (typeof SKY_BODIES)[number] | 'sun'
export type Place = { lat: number; lon: number }
export type Equatorial = { ra: number; dec: number; km: number }
export type Horizontal = { alt: number; az: number }

/** Position seen from Earth's centre, in km, ecliptic J2000, allowing for the light's travel time. */
export function geocentric(body: SkyBody, time: number): Vec3 {
  const earth = heliocentricPositions(julianDateTT(time)).earth
  const from = (at: number): Vec3 => {
    const p = heliocentricPositions(julianDateTT(at))[body]
    return [p[0] - earth[0], p[1] - earth[1], p[2] - earth[2]]
  }
  if (body === 'moon' || body === 'sun') {
    const p = heliocentricPositions(julianDateTT(time))
    return [p[body][0] - earth[0], p[body][1] - earth[1], p[body][2] - earth[2]]
  }
  const now = from(time)
  return from(time - (Math.hypot(...now) / LIGHT_KM_PER_S) * 1000)
}

const longitude = (v: Vec3) => wrap(Math.atan2(v[1], v[0]) / DEG)
/** Ecliptic longitude and latitude (J2000), in degrees. */
export function ecliptic(body: SkyBody, time: number) {
  const v = geocentric(body, time)
  return { lon: longitude(v), lat: Math.asin(v[2] / Math.hypot(...v)) / DEG, km: Math.hypot(...v) }
}

/** Moves J2000 coordinates to the equator of the date (general precession). */
function precess(ra: number, dec: number, time: number) {
  const years = (time - Date.UTC(2000, 0, 1, 12)) / (365.25 * DAY)
  const d = Math.max(-89.5, Math.min(89.5, dec)) * DEG
  return {
    ra: wrap(ra + (years * (46.124 + 20.043 * Math.sin(ra * DEG) * Math.tan(d))) / 3600),
    dec: dec + (years * 20.043 * Math.cos(ra * DEG)) / 3600,
  }
}

export function equatorial(body: SkyBody, time: number): Equatorial {
  const [x, y, z] = geocentric(body, time)
  const e = OBLIQUITY_J2000_DEG * DEG
  const [ey, ez] = [y * Math.cos(e) - z * Math.sin(e), y * Math.sin(e) + z * Math.cos(e)]
  const km = Math.hypot(x, y, z)
  return { ra: wrap(Math.atan2(ey, x) / DEG), dec: Math.asin(ez / km) / DEG, km }
}

/** Local sidereal time in degrees (UT1 taken as UTC, under a second apart). */
export function siderealDegrees(time: number, lon: number) {
  return wrap(280.46061837 + 360.98564736629 * (time / DAY + 2440587.5 - 2451545) + lon)
}

/** Altitude above the horizon and azimuth (0 north, 90 east) of a J2000 position. */
export function toHorizontal(ra: number, dec: number, time: number, place: Place): Horizontal {
  const p = precess(ra, dec, time)
  const hour = (siderealDegrees(time, place.lon) - p.ra) * DEG
  const [lat, d] = [place.lat * DEG, p.dec * DEG]
  const alt = Math.asin(Math.sin(lat) * Math.sin(d) + Math.cos(lat) * Math.cos(d) * Math.cos(hour))
  const az = Math.atan2(-Math.cos(d) * Math.sin(hour), Math.sin(d) * Math.cos(lat) - Math.cos(d) * Math.cos(hour) * Math.sin(lat))
  return { alt: alt / DEG, az: wrap(az / DEG) }
}

export function bodyHorizontal(body: SkyBody, time: number, place: Place): Horizontal {
  const p = equatorial(body, time)
  const h = toHorizontal(p.ra, p.dec, time, place)
  // Seen from the surface, not Earth's centre: matters for the Moon (up to 1°).
  return { alt: h.alt - Math.asin((6378.14 / p.km) * Math.cos(h.alt * DEG)) / DEG, az: h.az }
}

/** Share of the Moon lit, and whether it is growing. */
export function moonState(time: number) {
  const elongation = wrap(ecliptic('moon', time).lon - ecliptic('sun', time).lon)
  const [m, s] = [geocentric('moon', time), geocentric('sun', time)]
  const toSun: Vec3 = [s[0] - m[0], s[1] - m[1], s[2] - m[2]]
  const cos = -(toSun[0] * m[0] + toSun[1] * m[1] + toSun[2] * m[2]) / (Math.hypot(...toSun) * Math.hypot(...m))
  return { illuminated: (1 + cos) / 2, waxing: elongation < 180, elongation, km: Math.hypot(...m) }
}

const PHASES = ['New Moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full Moon', 'Waning gibbous', 'Last quarter', 'Waning crescent']
/** The named phase; the four exact phases cover about a day either side. */
export function moonPhaseName(elongation: number) {
  const quarter = Math.round(elongation / 90) * 90
  if (Math.abs(elongation - quarter) < 7) return PHASES[(quarter / 45) % 8]
  return PHASES[Math.floor(elongation / 90) * 2 + 1]
}

/** Finds where a continuous function crosses zero between two times. */
export function crossing(f: (t: number) => number, from: number, to: number): number {
  const rising = f(to) > f(from)
  for (let i = 0; i < 40 && to - from > 500; i++) {
    const middle = (from + to) / 2
    if (f(middle) > 0 === rising) to = middle
    else from = middle
  }
  return (from + to) / 2
}

const STEP = 10 * 60_000
const HORIZON: Partial<Record<SkyBody, number>> = { sun: -0.833, moon: -0.833 }

/** Every time a body crosses an altitude in a period. */
export function crossings(body: SkyBody, altitude: number, from: number, to: number, place: Place) {
  const f = (t: number) => bodyHorizontal(body, t, place).alt - altitude
  const out: { time: number; rising: boolean }[] = []
  let before = f(from)
  for (let t = from + STEP; t <= to; t += STEP) {
    const now = f(t)
    if (now > 0 !== before > 0) out.push({ time: crossing(f, t - STEP, t), rising: now > 0 })
    before = now
  }
  return out
}

export type Sighting = {
  body: SkyBody
  /** Above the horizon in a sky dark enough to see it, at a useful height. */
  visible: boolean
  rise: number | null
  set: number | null
  /** The best moment: highest while the sky is dark enough. */
  best: number | null
  alt: number
  az: number
  from: number | null
  to: number | null
}
export type Night = {
  start: number
  end: number
  sunset: number | null
  sunrise: number | null
  /** Sun 18° down: fully dark. Null when it never gets there. */
  darkFrom: number | null
  darkTo: number | null
  sightings: Sighting[]
}

/** The night under way, or the coming one if the Sun is up, between two local solar noons. */
export function nightWindow(now: number, place: Place) {
  const noon = (12 - place.lon / 15) * 3_600_000
  let start = Math.floor((now - noon) / DAY) * DAY + noon
  const sunrise = crossings('sun', -0.833, start, start + DAY, place).find((c) => c.rising)
  if (sunrise && sunrise.time < now) start += DAY
  return { start, end: start + DAY }
}

/** How far down the Sun must be to pick each one out. */
const SUN_LIMIT: Partial<Record<SkyBody, number>> = { moon: 0, venus: -4, jupiter: -5, mercury: -6, mars: -8, saturn: -8, uranus: -15, neptune: -15 }
const MIN_ALT: Partial<Record<SkyBody, number>> = { moon: 2, mercury: 5, venus: 5, uranus: 20, neptune: 20 }

export function planNight(now: number, place: Place): Night {
  const { start, end } = nightWindow(now, place)
  const sun = crossings('sun', -0.833, start, end, place)
  const dark = crossings('sun', -18, start, end, place)
  const times: number[] = []
  for (let t = start; t <= end; t += STEP) times.push(t)
  const sunAlt = times.map((t) => bodyHorizontal('sun', t, place).alt)

  const sightings = SKY_BODIES.map((body): Sighting => {
    const track = times.map((t) => bodyHorizontal(body, t, place))
    const usable = times.map((_, i) => sunAlt[i] < (SUN_LIMIT[body] ?? -8) && track[i].alt > (MIN_ALT[body] ?? 8))
    let best = -1
    usable.forEach((ok, i) => {
      if (ok && (best < 0 || track[i].alt > track[best].alt)) best = i
    })
    const edges = crossings(body, HORIZON[body] ?? -0.567, start, end, place)
    return {
      body,
      visible: best >= 0,
      rise: edges.find((c) => c.rising)?.time ?? null,
      set: edges.find((c) => !c.rising)?.time ?? null,
      best: best >= 0 ? times[best] : null,
      alt: best >= 0 ? track[best].alt : 0,
      az: best >= 0 ? track[best].az : 0,
      from: best >= 0 ? times[usable.indexOf(true)] : null,
      to: best >= 0 ? times[usable.lastIndexOf(true)] : null,
    }
  })
  return {
    start,
    end,
    sunset: sun.find((c) => !c.rising)?.time ?? null,
    sunrise: sun.find((c) => c.rising)?.time ?? null,
    darkFrom: dark.find((c) => !c.rising)?.time ?? null,
    darkTo: dark.find((c) => c.rising)?.time ?? null,
    sightings,
  }
}

const COMPASS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west']
export const compass = (az: number) => COMPASS[Math.round(az / 45) % 8]

/** Angle in the sky between two bodies, in degrees. */
export function separation(a: SkyBody, b: SkyBody, time: number) {
  const [p, q] = [geocentric(a, time), geocentric(b, time)]
  const cos = (p[0] * q[0] + p[1] * q[1] + p[2] * q[2]) / (Math.hypot(...p) * Math.hypot(...q))
  return Math.acos(Math.max(-1, Math.min(1, cos))) / DEG
}

export const toAu = (km: number) => km / KM_PER_AU
export { equatorialToEcliptic, skyDirection }
