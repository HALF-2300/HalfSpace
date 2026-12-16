import type { Vec3 } from './ephemeris'

/**
 * Frames and scales for the explorer beyond the Solar System.
 *
 * The cosmic scene works in light-years in the heliocentric Galactic frame: x towards the
 * Galactic centre, y towards Galactic longitude 90° (the direction of the Sun's orbit), z towards
 * the north Galactic pole. Like the Solar System scene, the renderer's world frame has y up:
 * world = (x, z, -y), so the Galactic plane is horizontal.
 *
 * This module has no runtime imports so it can be unit-tested directly with Node.
 */

export const KM_PER_LY = 9_460_730_472_580.8
export const LY_PER_PC = 3.261563777
/** R0 = 8.15 kpc, the Sun–centre distance assumed by the spiral-arm model of Reid et al. (2019). */
export const GALACTIC_CENTRE_LY = 8150 * LY_PER_PC
/** Comoving radius of the observable universe (particle horizon). */
export const OBSERVABLE_UNIVERSE_LY = 46.5e9

const DEG = Math.PI / 180

/** ICRS -> Galactic rotation matrix (Hipparcos catalogue, vol. 1, sect. 1.5.3). */
const A_G: readonly Vec3[] = [
  [-0.0548755604162154, -0.873437090234885, -0.4838350155487132],
  [0.4941094278755837, -0.4448296299600112, 0.7469822444972189],
  [-0.8676661490190047, -0.1980763734312015, 0.4559837761750669],
]

const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

export function equatorialToGalactic(v: Vec3): Vec3 {
  return [dot(A_G[0], v), dot(A_G[1], v), dot(A_G[2], v)]
}

/** Galactic Cartesian -> cosmic-scene world frame (y up). */
export function galacticToWorld([x, y, z]: Vec3): Vec3 {
  return [x, z, -y]
}

export function worldToGalactic([x, y, z]: Vec3): Vec3 {
  return [x, -z, y]
}

/** Direction (scaled by `distance`) of a point at J2000 right ascension and declination, in the world frame. */
export function raDecToWorld(raDeg: number, decDeg: number, distance = 1): Vec3 {
  const ra = raDeg * DEG, dec = decDeg * DEG
  const g = equatorialToGalactic([Math.cos(dec) * Math.cos(ra), Math.cos(dec) * Math.sin(ra), Math.sin(dec)])
  return galacticToWorld([g[0] * distance, g[1] * distance, g[2] * distance])
}

/** Galactic longitude and latitude (degrees) of a world-frame direction. */
export function worldToLonLat(v: Vec3): { l: number; b: number } {
  const [x, y, z] = worldToGalactic(v)
  const r = Math.hypot(x, y, z)
  return { l: ((Math.atan2(y, x) / DEG) + 360) % 360, b: Math.asin(z / r) / DEG }
}

/** Same value as ephemeris.ts (tests check they agree). */
export const OBLIQUITY_J2000_DEG = 23.4392911
const COS_OBL = Math.cos(OBLIQUITY_J2000_DEG * DEG)
const SIN_OBL = Math.sin(OBLIQUITY_J2000_DEG * DEG)

/** Solar System scene world frame (ecliptic J2000, y up) -> cosmic scene world frame. */
function solarWorldToCosmicWorld([wx, wy, wz]: Vec3): Vec3 {
  const [ex, ey, ez] = [wx, -wz, wy] // world -> ecliptic
  const eq: Vec3 = [ex, ey * COS_OBL - ez * SIN_OBL, ey * SIN_OBL + ez * COS_OBL] // ecliptic -> equatorial
  return galacticToWorld(equatorialToGalactic(eq))
}

/** Row-major 3×3 rotation from the Solar System scene's world frame to the cosmic scene's. */
export const SOLAR_TO_COSMIC: readonly number[] = (() => {
  const c0 = solarWorldToCosmicWorld([1, 0, 0])
  const c1 = solarWorldToCosmicWorld([0, 1, 0])
  const c2 = solarWorldToCosmicWorld([0, 0, 1])
  return [c0[0], c1[0], c2[0], c0[1], c1[1], c2[1], c0[2], c1[2], c2[2]]
})()

export function solarToCosmic(v: Vec3): Vec3 {
  const m = SOLAR_TO_COSMIC
  return [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]]
}

export function cosmicToSolar(v: Vec3): Vec3 {
  const m = SOLAR_TO_COSMIC
  return [m[0] * v[0] + m[3] * v[1] + m[6] * v[2], m[1] * v[0] + m[4] * v[1] + m[7] * v[2], m[2] * v[0] + m[5] * v[1] + m[8] * v[2]]
}

// ------------------------------------------------------------------ levels

export type CosmicLevel = 'stars' | 'milky-way' | 'local-group' | 'cosmic-web' | 'observable-universe'
export const COSMIC_LEVELS: CosmicLevel[] = ['stars', 'milky-way', 'local-group', 'cosmic-web', 'observable-universe']

export interface LevelView {
  /** Point the camera orbits, world frame, light-years. */
  target: Vec3
  /** Camera distance from the target, light-years. */
  distance: number
  /** Camera elevation above the Galactic plane and azimuth around the target (0: on the anticentre side). */
  elevationDeg: number
  azimuthDeg: number
}

/** Andromeda (M31), from McConnachie (2012): world-frame position in light-years. */
export const ANDROMEDA_LY: Vec3 = raDecToWorld(10.6846, 41.2692, 2_553_804)

export const LEVEL_VIEWS: Record<CosmicLevel, LevelView> = {
  stars: { target: [0, 0, 0], distance: 75, elevationDeg: 28, azimuthDeg: 20 },
  'milky-way': { target: [GALACTIC_CENTRE_LY * 0.45, 0, 0], distance: 150_000, elevationDeg: 58, azimuthDeg: 0 },
  'local-group': {
    target: [ANDROMEDA_LY[0] * 0.4, ANDROMEDA_LY[1] * 0.4, ANDROMEDA_LY[2] * 0.4],
    distance: 9e6,
    elevationDeg: 32,
    azimuthDeg: 60,
  },
  'cosmic-web': { target: [0, 0, 0], distance: 2.6e9, elevationDeg: 24, azimuthDeg: 35 },
  'observable-universe': { target: [0, 0, 0], distance: 1.55e11, elevationDeg: 18, azimuthDeg: 35 },
}

/** Unit vector from the target towards the camera for a level view. */
export function viewDirection(view: Pick<LevelView, 'elevationDeg' | 'azimuthDeg'>): Vec3 {
  const el = view.elevationDeg * DEG, az = view.azimuthDeg * DEG
  return [-Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)]
}

/** The scale a camera distance corresponds to (for the interface). */
export function levelForDistance(distanceLy: number): CosmicLevel {
  if (distanceLy < 3_000) return 'stars'
  if (distanceLy < 1.2e6) return 'milky-way'
  if (distanceLy < 8e7) return 'local-group'
  if (distanceLy < 1.2e10) return 'cosmic-web'
  return 'observable-universe'
}

/**
 * Orientation of a galaxy's disc from its sky position, the position angle of its major axis
 * (east of north) and its inclination (0° face-on). Which side is nearer is not determined by
 * these two angles; this picks one consistently.
 */
export function discOrientation(raDeg: number, decDeg: number, paDeg: number, inclinationDeg: number): { normal: Vec3; major: Vec3 } {
  const ra = raDeg * DEG, dec = decDeg * DEG, pa = paDeg * DEG, inc = inclinationDeg * DEG
  const toWorld = (v: Vec3) => galacticToWorld(equatorialToGalactic(v))
  const los = toWorld([Math.cos(dec) * Math.cos(ra), Math.cos(dec) * Math.sin(ra), Math.sin(dec)])
  const north = toWorld([-Math.sin(dec) * Math.cos(ra), -Math.sin(dec) * Math.sin(ra), Math.cos(dec)])
  const east = toWorld([-Math.sin(ra), Math.cos(ra), 0])
  const major: Vec3 = [0, 1, 2].map((k) => Math.cos(pa) * north[k] + Math.sin(pa) * east[k]) as Vec3
  const minor: Vec3 = [0, 1, 2].map((k) => -Math.sin(pa) * north[k] + Math.cos(pa) * east[k]) as Vec3
  const normal: Vec3 = [0, 1, 2].map((k) => -Math.cos(inc) * los[k] + Math.sin(inc) * minor[k]) as Vec3
  return { normal, major }
}
