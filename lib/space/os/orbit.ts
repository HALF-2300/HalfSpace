/**
 * Two-body (Kepler) orbits of a light object around one spherical body: exact Newtonian
 * solutions from universal variables, valid for circles, ellipses, parabolas and hyperbolas.
 * The object starts moving at right angles to the line to the centre. Units: km, s, km/s.
 */

/** Gravitational parameters GM (km³/s²) and mean equatorial radii (km): NASA JPL / IAU values. */
export const CENTRAL_BODIES = {
  sun: { name: 'Sun', mu: 1.32712440018e11, radiusKm: 695_700 },
  earth: { name: 'Earth', mu: 398_600.4418, radiusKm: 6_378.137 },
  moon: { name: 'Moon', mu: 4_902.8, radiusKm: 1_737.4 },
  mars: { name: 'Mars', mu: 42_828.37, radiusKm: 3_396.2 },
  jupiter: { name: 'Jupiter', mu: 1.26686534e8, radiusKm: 71_492 },
} as const
export type CentralBodyId = keyof typeof CENTRAL_BODIES

export const AU_KM = 149_597_870.7
export const C_KM_S = 299_792.458

export type OrbitPoint = { t: number; x: number; y: number; r: number; v: number }
export type Orbit = {
  shape: 'circular' | 'elliptical' | 'parabolic' | 'hyperbolic'
  eccentricity: number
  periapsisKm: number
  apoapsisKm: number | null
  periodS: number | null
  circularSpeed: number
  escapeSpeed: number
  /** The path reaches the body's surface; the points stop there. */
  impact: boolean
  points: OrbitPoint[]
}

/** Stumpff functions C(z) and S(z), with series near zero where the formulas lose precision. */
function stumpff(z: number): [number, number] {
  if (Math.abs(z) < 1e-3) return [1 / 2 - z / 24 + (z * z) / 720, 1 / 6 - z / 120 + (z * z) / 5040]
  const s = Math.sqrt(Math.abs(z))
  return z > 0
    ? [(1 - Math.cos(s)) / z, (s - Math.sin(s)) / (s * s * s)]
    : [(Math.cosh(s) - 1) / -z, (Math.sinh(s) - s) / (s * s * s)]
}

export function computeOrbit(bodyId: CentralBodyId, distanceKm: number, speed: number, samples = 360): Orbit {
  const { mu, radiusKm } = CENTRAL_BODIES[bodyId]
  if (!Number.isFinite(distanceKm) || distanceKm <= radiusKm || distanceKm > 1e13) {
    throw new RangeError(`The distance must be more than the body's radius (${radiusKm.toLocaleString('en-US')} km).`)
  }
  if (!Number.isFinite(speed) || speed <= 0 || speed > 0.1 * C_KM_S) {
    throw new RangeError('The speed must be above 0 and at most 10% of light speed: this model has no relativity.')
  }
  const alpha = 2 / distanceKm - (speed * speed) / mu // 1 / semi-major axis
  const signed = (distanceKm * speed * speed) / mu - 1
  const eccentricity = Math.abs(signed)
  const parabolic = Math.abs(eccentricity - 1) < 1e-9 && signed > 0
  const bound = !parabolic && alpha > 0
  const other = bound ? 2 / alpha - distanceKm : null // the opposite end of the ellipse
  const periapsisKm = other === null ? distanceKm : Math.min(distanceKm, other)
  const impact = periapsisKm <= radiusKm

  const at = (chi: number): OrbitPoint => {
    const z = alpha * chi * chi
    const [c, s] = stumpff(z)
    const r = chi * chi * c + distanceKm * (1 - z * c)
    const t = ((1 - alpha * distanceKm) * chi ** 3 * s + distanceKm * chi) / Math.sqrt(mu)
    const f = 1 - (chi * chi * c) / distanceKm
    const g = t - (chi ** 3 * s) / Math.sqrt(mu)
    return { t, x: f * distanceKm, y: g * speed, r, v: Math.sqrt(Math.max(0, mu * (2 / r - alpha))) }
  }

  // One full turn of a closed orbit, or an open one out to ten times the starting distance.
  let end = bound ? 2 * Math.PI / Math.sqrt(alpha) : Math.sqrt(distanceKm)
  if (!bound) while (at(end).r < 10 * distanceKm) end *= 1.1
  if (impact) {
    // The object starts at the far end, so its distance falls steadily until the surface.
    let low = 0
    let high = end / 2
    for (let i = 0; i < 80; i++) {
      const mid = (low + high) / 2
      if (at(mid).r > radiusKm) low = mid
      else high = mid
    }
    end = high
  }
  const points = Array.from({ length: samples + 1 }, (_, i) => at((end * i) / samples))
  return {
    shape: parabolic ? 'parabolic' : !bound ? 'hyperbolic' : eccentricity < 1e-3 ? 'circular' : 'elliptical',
    eccentricity,
    periapsisKm,
    apoapsisKm: other === null ? null : Math.max(distanceKm, other),
    periodS: bound ? 2 * Math.PI * Math.sqrt(1 / alpha ** 3 / mu) : null,
    circularSpeed: Math.sqrt(mu / distanceKm),
    escapeSpeed: Math.sqrt((2 * mu) / distanceKm),
    impact,
    points,
  }
}
