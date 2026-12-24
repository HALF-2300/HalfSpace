/**
 * The calculations behind the reference pages' experiments. Pure and tested (tests/reference.test.ts).
 * SI units unless a name says otherwise.
 */
export const G = 6.6743e-11
export const C = 299_792_458
export const SUN_KG = 1.98841e30
export const SUN_M = 6.957e8
export const AU_M = 1.495978707e11
const SUN_K = 5_772

// ------------------------------------------------------------------ black holes

/** Radius of the event horizon of a black hole that doesn't spin, in metres. */
export const horizonRadius = (suns: number) => (2 * G * suns * SUN_KG) / C ** 2
/** Difference in pull between the head and feet of someone `height` tall at distance r, in m/s². Newtonian, and exact for a free fall straight in. */
export const stretch = (suns: number, r: number, height = 1.8) => (2 * G * suns * SUN_KG * height) / r ** 3
/** How slowly time runs for a clock held still at distance r, compared with far away. */
export const clockRate = (suns: number, r: number) => Math.sqrt(Math.max(0, 1 - horizonRadius(suns) / r))

// ------------------------------------------------------------------ squeezing a star

export type Squeezed = { density: number; gravity: number; escape: number; spinSeconds: number }
/** One solar mass squeezed to a radius, keeping its mass and spin. The Sun turns once in 25.4 days to begin with. */
export function squeeze(radiusM: number): Squeezed {
  return {
    density: SUN_KG / ((4 / 3) * Math.PI * radiusM ** 3),
    gravity: (G * SUN_KG) / radiusM ** 2,
    escape: Math.sqrt((2 * G * SUN_KG) / radiusM),
    // Conservation of angular momentum for a ball that stays alike inside: period goes with radius squared.
    spinSeconds: 25.4 * 86_400 * (radiusM / SUN_M) ** 2,
  }
}

// ------------------------------------------------------------------ ordinary stars

export type Star = { luminosity: number; radius: number; kelvin: number; lifeYears: number; end: 'helium' | 'white' | 'neutron' | 'hole' }
/**
 * A star on the main sequence, from its mass in Suns. Textbook power laws: good to a factor of about two or
 * three, worse for the heaviest stars, whose luminosity rises more slowly than this.
 */
export function star(mass: number): Star {
  const luminosity = mass < 0.43 ? 0.23 * mass ** 2.3 : mass < 2 ? mass ** 4 : mass < 55 ? 1.4 * mass ** 3.5 : 32_000 * mass
  const radius = mass < 1 ? mass ** 0.8 : mass ** 0.57
  return {
    luminosity,
    radius,
    kelvin: SUN_K * (luminosity / radius ** 2) ** 0.25,
    lifeYears: (1e10 * mass) / luminosity,
    end: mass < 0.25 ? 'helium' : mass < 8 ? 'white' : mass < 20 ? 'neutron' : 'hole',
  }
}

// ------------------------------------------------------------------ planets and warmth

/** Temperature of a planet that reflects a share of the light and has no greenhouse effect, in kelvin. */
export const balanceKelvin = (luminosity: number, au: number, reflected = 0.3) => 278.6 * (1 - reflected) ** 0.25 * luminosity ** 0.25 / Math.sqrt(au)
/** Inner and outer edge of the habitable zone in AU: 0.99 and 1.70 for the Sun (Kopparapu 2013), scaled by the star's light only. */
export const habitableZone = (luminosity: number): [number, number] => [0.99 * Math.sqrt(luminosity), 1.7 * Math.sqrt(luminosity)]
/** Length of a year in days, for a planet much lighter than its star (Kepler's third law). */
export const yearDays = (mass: number, au: number) => 365.25 * Math.sqrt(au ** 3 / mass)

/** Approximate colour of a glowing body, for drawing. Fitted to the Planckian locus. */
export function starColor(kelvin: number): string {
  const t = Math.min(40_000, Math.max(1_500, kelvin)) / 100
  const clamp = (x: number) => Math.round(Math.min(255, Math.max(0, x)))
  const r = t <= 66 ? 255 : 329.7 * (t - 60) ** -0.1332
  const g = t <= 66 ? 99.47 * Math.log(t) - 161.1 : 288.1 * (t - 60) ** -0.0755
  const b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5 * Math.log(t - 10) - 305
  return `rgb(${clamp(r)}, ${clamp(g)}, ${clamp(b)})`
}
