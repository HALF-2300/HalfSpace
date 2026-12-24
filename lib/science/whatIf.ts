/**
 * "What if?" worked out, not guessed. Every answer here comes from a physical law and a measured value:
 * the inverse-square law for light, Kepler's third law for orbits, the tidal law (one over distance cubed),
 * and the Schwarzschild radius. Constants: CODATA 2018 (G, c, Stefan-Boltzmann) and the NASA planetary
 * fact sheets (https://nssdc.gsfc.nasa.gov/planetary/factsheet/).
 */
import { SUN_DEG_AT_1AU } from './worlds.ts'

export const G = 6.6743e-11
export const C = 299_792_458
export const STEFAN_BOLTZMANN = 5.670374419e-8
export const AU_KM = 149_597_870.7
/** Sunlight arriving at Earth's distance, W/m² (the "solar constant"). */
export const SOLAR_CONSTANT = 1361
/** The share of sunlight Earth reflects straight back to space (Bond albedo). */
export const EARTH_ALBEDO = 0.294
/** Earth's measured average surface temperature, °C. The air's greenhouse effect is the gap to the balance value. */
export const EARTH_SURFACE_C = 15

export const MASS_KG = { sun: 1.9885e30, earth: 5.9722e24, moon: 7.346e22, jupiter: 1.89813e27 } as const
export const EARTH_RADIUS_KM = 6371
export const EARTH_DENSITY = 5514
export const MOON_DENSITY = 3344
export const MOON_DISTANCE_KM = 384_400
export const MOON_PERIGEE_KM = 363_300
export const MOON_APOGEE_KM = 405_500
export const MOON_RADIUS_KM = 1737.4
/** One trip of the Moon around Earth against the stars, in days. */
export const MOON_MONTH_DAYS = 27.3217
export const YEAR_DAYS = 365.256

// ── Move Earth ────────────────────────────────────────────────────────────────────────────────

/** Sunlight compared with Earth's today (1 = the same). */
export const sunlightAt = (au: number) => 1 / au ** 2
/** Width of the Sun in the sky, in degrees. */
export const sunWidthAt = (au: number) => SUN_DEG_AT_1AU / au
/** Length of the year in Earth years: Kepler's third law around the same Sun. */
export const yearAt = (au: number) => au ** 1.5
/**
 * The temperature at which a planet that reflects like Earth, with no greenhouse effect, gives off
 * as much heat as it takes in, °C. Real surfaces are warmer by whatever their air traps: 33 °C on Earth.
 */
export const balanceTempC = (au: number, albedo = EARTH_ALBEDO) => ((SOLAR_CONSTANT * sunlightAt(au) * (1 - albedo)) / (4 * STEFAN_BOLTZMANN)) ** 0.25 - 273.15
/** Minutes for sunlight to arrive. */
export const lightMinutes = (au: number) => (au * AU_KM * 1000) / C / 60
/** The orbits of the planets, for marks on the slider. */
export const ORBITS_AU = { mercury: 0.387, venus: 0.723, earth: 1, mars: 1.524, jupiter: 5.204, saturn: 9.583, uranus: 19.191, neptune: 30.07 } as const

// ── Move the Moon ─────────────────────────────────────────────────────────────────────────────

/** Width of the Moon in the sky, in degrees, at `times` its present average distance. */
export const moonWidth = (times: number) => (2 * Math.atan(MOON_RADIUS_KM / (MOON_DISTANCE_KM * times)) * 180) / Math.PI
/** Pull of the Moon's tide compared with today: it falls with the cube of the distance. */
export const moonTide = (times: number) => 1 / times ** 3
/** Brightness of the full Moon compared with today. */
export const moonLight = (times: number) => 1 / times ** 2
/** Days for one orbit: Kepler's third law around the same Earth. */
export const moonMonth = (times: number) => MOON_MONTH_DAYS * times ** 1.5
/** The Sun's tide on Earth compared with the Moon's present one. It does not change when the Moon moves. */
export const SUN_TIDE = (MASS_KG.sun / MASS_KG.moon) * (MOON_DISTANCE_KM / AU_KM) ** 3
/**
 * Inside this distance from Earth's centre a moon held together only by its own gravity is pulled apart
 * (the Roche limit for a fluid body), km.
 */
export const ROCHE_KM = 2.44 * EARTH_RADIUS_KM * (EARTH_DENSITY / MOON_DENSITY) ** (1 / 3)
/** How much of the Sun's width the Moon covers. At 1 or more, a total solar eclipse is possible. */
export const moonCoversSun = (times: number) => moonWidth(times) / SUN_DEG_AT_1AU

// ── Squeeze it into a black hole ──────────────────────────────────────────────────────────────

/** The radius, in metres, inside which this mass becomes a black hole (Schwarzschild radius). */
export const schwarzschildM = (kg: number) => (2 * G * kg) / C ** 2

export type Squeezed = { id: 'person' | 'moon' | 'earth' | 'jupiter' | 'sun' | 'sgrA' | 'm87'; kg: number; real?: boolean }
/**
 * Things to squeeze. The last two are real black holes: Sagittarius A* at the centre of the Milky Way,
 * about 4.3 million Suns (GRAVITY Collaboration 2022), and M87*, about 6.5 billion Suns
 * (Event Horizon Telescope Collaboration 2019).
 */
export const SQUEEZED: Squeezed[] = [
  { id: 'person', kg: 70 },
  { id: 'moon', kg: MASS_KG.moon },
  { id: 'earth', kg: MASS_KG.earth },
  { id: 'jupiter', kg: MASS_KG.jupiter },
  { id: 'sun', kg: MASS_KG.sun },
  { id: 'sgrA', kg: 4.3e6 * MASS_KG.sun, real: true },
  { id: 'm87', kg: 6.5e9 * MASS_KG.sun, real: true },
]

/** Width of a proton, metres (twice its measured charge radius, 0.8414 fm, CODATA 2018). */
export const PROTON_WIDTH_M = 1.6828e-15

/** A length in metres as a number and a unit people can picture. 'underProton' counts how many times smaller than a proton it is. */
export function readable(metres: number): { value: number; unit: 'underProton' | 'mm' | 'm' | 'km' | 'au' } {
  if (metres < 1e-6) return { value: PROTON_WIDTH_M / metres, unit: 'underProton' }
  if (metres < 1) return { value: metres * 1000, unit: 'mm' }
  if (metres < 1000) return { value: metres, unit: 'm' }
  if (metres < 0.01 * AU_KM * 1000) return { value: metres / 1000, unit: 'km' }
  return { value: metres / (AU_KM * 1000), unit: 'au' }
}
