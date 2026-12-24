/**
 * What a day is like on other worlds. One table of measured values, and the few formulas that turn
 * them into things a visitor can feel. Values are NASA planetary fact sheet figures, rounded.
 * Every page that shows one of these numbers should read it from here.
 */

export const EARTH_G = 9.81
/** The Sun's width in Earth's sky, in degrees, at 1 astronomical unit. */
export const SUN_DEG_AT_1AU = 0.533
/** Direct sunlight on Earth is about 400,000 times as bright as the full Moon. */
export const SUN_OVER_FULL_MOON = 400_000
export const HOURS_PER_DAY = 24

export type WorldId = 'mercury' | 'venus' | 'earth' | 'moon' | 'mars' | 'jupiter' | 'titan' | 'pluto'

export type World = {
  id: WorldId
  /** Surface gravity in m/s². For Jupiter, at the cloud tops where pressure is 1 bar. */
  gravity: number
  /** Sunrise to sunrise, in Earth hours. */
  solarDayHours: number
  /** Average distance from the Sun in astronomical units. */
  distanceAu: number
  /** Surface pressure in bar. 0 means no air to speak of. */
  pressureBar: number
  /** Coldest and warmest surface temperatures in °C. One value twice where it barely changes. */
  tempC: [number, number]
  /** True if the Sun rises in the west, because the world spins backwards. */
  retrograde: boolean
  /** True if thick cloud or haze hides the Sun's disc from the ground. */
  sunHidden: boolean
  /** False where there is no solid ground to stand on. */
  surface: boolean
  /** Screen colours: the sky at midday, near sunset, and the ground. Illustrative, from lander images where they exist. */
  sky: { day: string; dusk: string; ground: string }
  /** The page about this world. */
  href: string
}

export const WORLDS: World[] = [
  { id: 'mercury', gravity: 3.7, solarDayHours: 176 * 24, distanceAu: 0.387, pressureBar: 0, tempC: [-180, 430], retrograde: false, sunHidden: false, surface: true, sky: { day: '#000000', dusk: '#000000', ground: '#6b6660' }, href: '/mercury' },
  { id: 'venus', gravity: 8.87, solarDayHours: 116.75 * 24, distanceAu: 0.723, pressureBar: 92, tempC: [465, 465], retrograde: true, sunHidden: true, surface: true, sky: { day: '#c9a24a', dusk: '#7a5a22', ground: '#5c4526' }, href: '/venus' },
  { id: 'earth', gravity: 9.81, solarDayHours: 24, distanceAu: 1, pressureBar: 1.013, tempC: [-89, 57], retrograde: false, sunHidden: false, surface: true, sky: { day: '#5b9be0', dusk: '#e0823a', ground: '#3d5a34' }, href: '/earth' },
  { id: 'moon', gravity: 1.62, solarDayHours: 29.53 * 24, distanceAu: 1, pressureBar: 0, tempC: [-173, 127], retrograde: false, sunHidden: false, surface: true, sky: { day: '#000000', dusk: '#000000', ground: '#8a8a88' }, href: '/moon' },
  { id: 'mars', gravity: 3.71, solarDayHours: 24.66, distanceAu: 1.524, pressureBar: 0.006, tempC: [-153, 20], retrograde: false, sunHidden: false, surface: true, sky: { day: '#c8a57e', dusk: '#6f8fb5', ground: '#8f4a2a' }, href: '/mars' },
  { id: 'jupiter', gravity: 24.79, solarDayHours: 9.93, distanceAu: 5.2, pressureBar: 1, tempC: [-108, -108], retrograde: false, sunHidden: false, surface: false, sky: { day: '#7f9cc0', dusk: '#b98a5c', ground: '#c9b08a' }, href: '/jupiter' },
  { id: 'titan', gravity: 1.352, solarDayHours: 15.95 * 24, distanceAu: 9.58, pressureBar: 1.45, tempC: [-179, -179], retrograde: false, sunHidden: true, surface: true, sky: { day: '#b9772e', dusk: '#5e3c17', ground: '#4f3a22' }, href: '/titan' },
  { id: 'pluto', gravity: 0.62, solarDayHours: 153.3, distanceAu: 39.5, pressureBar: 0.00001, tempC: [-233, -223], retrograde: true, sunHidden: false, surface: true, sky: { day: '#05070d', dusk: '#0d1a33', ground: '#9a8f86' }, href: '/pluto' },
]

export const findWorld = (id: string) => WORLDS.find((world) => world.id === id)

/** The Sun's apparent width, in degrees. */
export const sunDegrees = (world: World) => SUN_DEG_AT_1AU / world.distanceAu
/** Sunlight compared with Earth's, above any atmosphere. 1 is the same. */
export const sunlight = (world: World) => 1 / world.distanceAu ** 2
/** Midday sunlight above the atmosphere, counted in full Moons as seen from Earth. */
export const fullMoons = (world: World) => SUN_OVER_FULL_MOON * sunlight(world)
/** What bathroom scales would read for someone of this mass on Earth. */
export const scaleReading = (world: World, massKg: number) => (massKg * world.gravity) / EARTH_G
/** How high the same push-off lifts you. Ignores a spacesuit, and air, which matters on Venus and Titan. */
export const jumpHeight = (world: World, onEarthM = 0.5) => (onEarthM * EARTH_G) / world.gravity
/** Seconds for a dropped object to fall this far, with no air in the way. */
export const fallSeconds = (world: World, metres = 1) => Math.sqrt((2 * metres) / world.gravity)
/** The solar day in Earth days. */
export const dayInEarthDays = (world: World) => world.solarDayHours / HOURS_PER_DAY

/**
 * Where the Sun is at a fraction of the local day (0 = sunrise, 0.25 = midday, 0.5 = sunset), for an
 * observer on the equator at an equinox. Altitude runs from -1 (straight below) to 1 (overhead).
 * Across runs from 0 at the eastern horizon to 1 at the western one while the Sun is up.
 */
export function sunAt(world: World, dayFraction: number): { altitude: number; across: number; up: boolean } {
  const f = ((dayFraction % 1) + 1) % 1
  const altitude = Math.sin(2 * Math.PI * f)
  const up = f < 0.5
  const east = up ? f * 2 : (1 - f) * 2
  return { altitude, across: world.retrograde ? 1 - east : east, up }
}

/** Local time on a clock that always gives the day 24 local hours, with sunrise at 06:00. */
export function localClock(dayFraction: number): string {
  const f = ((dayFraction % 1) + 1) % 1
  const minutes = Math.round(((f * 24 + 6) % 24) * 60) % 1440
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
}
