/**
 * Distances and times in a flat expanding universe of matter and dark energy (flat ΛCDM).
 * Radiation is left out, which changes the results by well under 1% up to redshift 20.
 */
export const C_KM_S = 299_792.458
export const MPC_TO_LY = 3.261563777e6
const HUBBLE_TIME_GYR = 977.792221 // 1 / (1 km/s/Mpc) in billions of Julian years

export type Cosmology = {
  comovingMpc: number
  luminosityMpc: number
  lookbackGyr: number
  ageNowGyr: number
  /** The straight-line shortcut d = cz / H0, only reasonable at small redshift. */
  linearMpc: number
}

const within = (value: number, min: number, max: number, name: string) => {
  if (!Number.isFinite(value) || value < min || value > max) throw new RangeError(`${name} must be between ${min} and ${max}.`)
}

function simpson(f: (x: number) => number, to: number, steps = 2000): number {
  if (to === 0) return 0
  const h = to / steps
  let sum = f(0) + f(to)
  for (let i = 1; i < steps; i++) sum += f(i * h) * (i % 2 ? 4 : 2)
  return (sum * h) / 3
}

export function cosmology(z: number, h0: number, omegaM: number): Cosmology {
  within(z, 0, 20, 'Redshift')
  within(h0, 40, 110, 'H₀')
  within(omegaM, 0.05, 0.95, 'Matter share')
  const omegaL = 1 - omegaM
  const e = (x: number) => Math.sqrt(omegaM * (1 + x) ** 3 + omegaL)
  const comovingMpc = (C_KM_S / h0) * simpson((x) => 1 / e(x), z)
  return {
    comovingMpc,
    luminosityMpc: comovingMpc * (1 + z),
    lookbackGyr: (HUBBLE_TIME_GYR / h0) * simpson((x) => 1 / ((1 + x) * e(x)), z),
    ageNowGyr: ((HUBBLE_TIME_GYR / h0) * 2 * Math.asinh(Math.sqrt(omegaL / omegaM))) / (3 * Math.sqrt(omegaL)),
    linearMpc: (C_KM_S * z) / h0,
  }
}

/** Time passing for a traveller versus someone at rest, at constant speed (fraction of light speed). */
export function timeDilation(beta: number, properYears: number) {
  if (!Number.isFinite(beta) || beta < 0 || beta >= 1) throw new RangeError('Speed must be from 0 up to, but not including, 1.')
  within(properYears, 0, 1e9, 'Travel time')
  const gamma = 1 / Math.sqrt((1 - beta) * (1 + beta))
  return { gamma, years: gamma * properYears }
}
