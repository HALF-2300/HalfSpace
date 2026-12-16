/**
 * Positions and orientations of Solar System bodies, computed in the browser for any date.
 *
 * - Planets: JPL "Keplerian Elements for Approximate Positions of the Major Planets"
 *   (E. M. Standish, JPL Solar System Dynamics), Table 1, valid 1800–2050.
 *   https://ssd.jpl.nasa.gov/planets/approx_pos.html
 * - Moon: the simplified lunar theory of P. Schlyter, "How to compute planetary positions"
 *   (main perturbation terms; about 0.05° in direction and a few hundred km in distance).
 *   https://stjarnhimlen.se/comp/ppcomp.html
 * - Orientation: IAU Working Group on Cartographic Coordinates and Rotational Elements
 *   (Archinal et al. 2011/2018) pole and prime-meridian models.
 *
 * Accuracy is checked against JPL Horizons in tests/explorer-ephemeris.test.ts. It is meant for
 * visualization, not navigation.
 *
 * Frames: positions are heliocentric, ecliptic and equinox J2000, in kilometres. `toWorld`
 * converts them to the renderer's frame (three.js, y up): world = (x, z, -y), so the ecliptic
 * plane is horizontal and ecliptic north points up.
 *
 * This module has no imports so it can be unit-tested directly with Node.
 */

export type Vec3 = [number, number, number]

export const KM_PER_AU = 149_597_870.7
export const LIGHT_KM_PER_S = 299_792.458
export const J2000_JD = 2451545.0
export const OBLIQUITY_J2000_DEG = 23.4392911
/** TT − UTC since 2017-01-01 (37 leap seconds + 32.184 s). */
const TT_MINUS_UTC_S = 69.184
/** Moon mass / (Earth + Moon mass): places Earth relative to the Earth–Moon barycentre. */
const MOON_MASS_FRACTION = 1 / (1 + 81.30056)
const EARTH_EQUATORIAL_RADIUS_KM = 6378.14

const DEG = Math.PI / 180

/** Julian date in Terrestrial Time for a UTC instant. */
export function julianDateTT(date: Date | number): number {
  const ms = typeof date === 'number' ? date : date.getTime()
  return ms / 86_400_000 + 2440587.5 + TT_MINUS_UTC_S / 86_400
}

type Element = readonly [value: number, ratePerCentury: number]
interface OrbitalElements {
  a: Element // semi-major axis, au
  e: Element // eccentricity
  I: Element // inclination, deg
  L: Element // mean longitude, deg
  varpi: Element // longitude of perihelion, deg
  node: Element // longitude of the ascending node, deg
}

/** JPL approximate elements, Table 1 (1800 AD – 2050 AD), J2000 ecliptic and equinox. */
const PLANET_ELEMENTS = {
  mercury: {
    a: [0.38709927, 0.00000037],
    e: [0.20563593, 0.00001906],
    I: [7.00497902, -0.00594749],
    L: [252.2503235, 149472.67411175],
    varpi: [77.45779628, 0.16047689],
    node: [48.33076593, -0.12534081],
  },
  venus: {
    a: [0.72333566, 0.0000039],
    e: [0.00677672, -0.00004107],
    I: [3.39467605, -0.0007889],
    L: [181.9790995, 58517.81538729],
    varpi: [131.60246718, 0.00268329],
    node: [76.67984255, -0.27769418],
  },
  emb: {
    a: [1.00000261, 0.00000562],
    e: [0.01671123, -0.00004392],
    I: [-0.00001531, -0.01294668],
    L: [100.46457166, 35999.37244981],
    varpi: [102.93768193, 0.32327364],
    node: [0, 0],
  },
  mars: {
    a: [1.52371034, 0.00001847],
    e: [0.0933941, 0.00007882],
    I: [1.84969142, -0.00813131],
    L: [-4.55343205, 19140.30268499],
    varpi: [-23.94362959, 0.44441088],
    node: [49.55953891, -0.29257343],
  },
  jupiter: {
    a: [5.202887, -0.00011607],
    e: [0.04838624, -0.00013253],
    I: [1.30439695, -0.00183714],
    L: [34.39644051, 3034.74612775],
    varpi: [14.72847983, 0.21252668],
    node: [100.47390909, 0.20469106],
  },
  saturn: {
    a: [9.53667594, -0.0012506],
    e: [0.05386179, -0.00050991],
    I: [2.48599187, 0.00193609],
    L: [49.95424423, 1222.49362201],
    varpi: [92.59887831, -0.41897216],
    node: [113.66242448, -0.28867794],
  },
  uranus: {
    a: [19.18916464, -0.00196176],
    e: [0.04725744, -0.00004397],
    I: [0.77263783, -0.00242939],
    L: [313.23810451, 428.48202785],
    varpi: [170.9542763, 0.40805281],
    node: [74.01692503, 0.04240589],
  },
  neptune: {
    a: [30.06992276, 0.00026291],
    e: [0.00859048, 0.00005105],
    I: [1.77004347, 0.00035372],
    L: [-55.12002969, 218.45945325],
    varpi: [44.96476227, -0.32241464],
    node: [131.78422574, -0.00508664],
  },
} satisfies Record<string, OrbitalElements>

export type PlanetId = keyof typeof PLANET_ELEMENTS

function solveKepler(meanAnomaly: number, e: number): number {
  let E = meanAnomaly + e * Math.sin(meanAnomaly)
  for (let i = 0; i < 12; i++) {
    const dE = (E - e * Math.sin(E) - meanAnomaly) / (1 - e * Math.cos(E))
    E -= dE
    if (Math.abs(dE) < 1e-12) break
  }
  return E
}

function wrapDeg180(deg: number): number {
  return ((((deg + 180) % 360) + 360) % 360) - 180
}

/** Osculating elements of a planet (or the Earth–Moon barycentre) at a Julian date. */
export function planetElements(id: PlanetId, jd: number) {
  const T = (jd - J2000_JD) / 36525
  const el = PLANET_ELEMENTS[id]
  const at = ([value, rate]: Element) => value + rate * T
  const a = at(el.a)
  const e = at(el.e)
  const I = at(el.I)
  const L = at(el.L)
  const varpi = at(el.varpi)
  const node = at(el.node)
  return { a, e, I, L, varpi, node, argPeri: varpi - node, meanAnomaly: wrapDeg180(L - varpi) }
}

/** Point on an orbit (au, J2000 ecliptic) for given elements and eccentric anomaly. */
export function orbitPoint(
  el: { a: number; e: number; I: number; node: number; argPeri: number },
  eccentricAnomaly: number,
): Vec3 {
  const xp = el.a * (Math.cos(eccentricAnomaly) - el.e)
  const yp = el.a * Math.sqrt(1 - el.e * el.e) * Math.sin(eccentricAnomaly)
  const w = el.argPeri * DEG
  const O = el.node * DEG
  const I = el.I * DEG
  const cw = Math.cos(w), sw = Math.sin(w), cO = Math.cos(O), sO = Math.sin(O), cI = Math.cos(I), sI = Math.sin(I)
  return [
    (cw * cO - sw * sO * cI) * xp + (-sw * cO - cw * sO * cI) * yp,
    (cw * sO + sw * cO * cI) * xp + (-sw * sO + cw * cO * cI) * yp,
    sw * sI * xp + cw * sI * yp,
  ]
}

/** Heliocentric position of a planet (or the Earth–Moon barycentre) in km, J2000 ecliptic. */
export function planetHeliocentric(id: PlanetId, jd: number): Vec3 {
  const el = planetElements(id, jd)
  const E = solveKepler(el.meanAnomaly * DEG, el.e)
  const [x, y, z] = orbitPoint(el, E)
  return [x * KM_PER_AU, y * KM_PER_AU, z * KM_PER_AU]
}

/** Geocentric position of the Moon in km, J2000 ecliptic (Schlyter's simplified lunar theory). */
export function moonGeocentric(jd: number): Vec3 {
  const d = jd - 2451543.5 // Schlyter's day number: 0.0 at 2000 Jan 0.0
  const N = 125.1228 - 0.0529538083 * d
  const i = 5.1454
  const w = 318.0634 + 0.1643573223 * d
  const a = 60.2666 // Earth equatorial radii
  const e = 0.0549
  const M = 115.3654 + 13.0649929509 * d
  const ws = 282.9404 + 4.70935e-5 * d
  const Ms = 356.047 + 0.9856002585 * d

  const E = solveKepler(wrapDeg180(M) * DEG, e)
  const xv = a * (Math.cos(E) - e)
  const yv = a * Math.sqrt(1 - e * e) * Math.sin(E)
  const v = Math.atan2(yv, xv)
  let r = Math.hypot(xv, yv)

  const Nr = N * DEG, ir = i * DEG, vw = v + w * DEG
  const xh = r * (Math.cos(Nr) * Math.cos(vw) - Math.sin(Nr) * Math.sin(vw) * Math.cos(ir))
  const yh = r * (Math.sin(Nr) * Math.cos(vw) + Math.cos(Nr) * Math.sin(vw) * Math.cos(ir))
  const zh = r * Math.sin(vw) * Math.sin(ir)
  let lon = Math.atan2(yh, xh) / DEG
  let lat = Math.atan2(zh, Math.hypot(xh, yh)) / DEG

  // Perturbations (degrees; distance in Earth radii).
  const Ls = Ms + ws
  const Lm = M + w + N
  const D = (Lm - Ls) * DEG
  const F = (Lm - N) * DEG
  const Mr = M * DEG
  const Msr = Ms * DEG
  lon +=
    -1.274 * Math.sin(Mr - 2 * D) + // evection
    0.658 * Math.sin(2 * D) + // variation
    -0.186 * Math.sin(Msr) + // yearly equation
    -0.059 * Math.sin(2 * Mr - 2 * D) +
    -0.057 * Math.sin(Mr - 2 * D + Msr) +
    0.053 * Math.sin(Mr + 2 * D) +
    0.046 * Math.sin(2 * D - Msr) +
    0.041 * Math.sin(Mr - Msr) +
    -0.035 * Math.sin(D) + // parallactic equation
    -0.031 * Math.sin(Mr + Msr) +
    -0.015 * Math.sin(2 * F - 2 * D) +
    0.011 * Math.sin(Mr - 4 * D)
  lat +=
    -0.173 * Math.sin(F - 2 * D) +
    -0.055 * Math.sin(Mr - F - 2 * D) +
    -0.046 * Math.sin(Mr + F - 2 * D) +
    0.033 * Math.sin(F + 2 * D) +
    0.017 * Math.sin(2 * Mr + F)
  r += -0.58 * Math.cos(Mr - 2 * D) - 0.46 * Math.cos(2 * D)

  // Ecliptic of date -> ecliptic of J2000 (general precession in longitude).
  lon -= 3.82394e-5 * d

  const rKm = r * EARTH_EQUATORIAL_RADIUS_KM
  const lonR = lon * DEG, latR = lat * DEG
  return [rKm * Math.cos(latR) * Math.cos(lonR), rKm * Math.cos(latR) * Math.sin(lonR), rKm * Math.sin(latR)]
}

export type GalileanMoon = 'io' | 'europa' | 'ganymede' | 'callisto'
export const GALILEAN_MOONS: GalileanMoon[] = ['io', 'europa', 'ganymede', 'callisto']
const JUPITER_EQUATORIAL_RADIUS_KM = 71_492

/**
 * Jovicentric positions (km, J2000 ecliptic) of the Galilean moons: the low-accuracy theory of
 * J. Meeus, "Astronomical Algorithms" (2nd ed.), chapter 44, without the light-time and
 * Earth-view terms, placed in Jupiter's equatorial plane. Longitudes there are counted from
 * the direction of the Sun as seen from Jupiter (checked against JPL Horizons: within about
 * 0.12 Jupiter radii).
 */
export function galileanMoons(jd: number): Record<GalileanMoon, Vec3> {
  const s = (x: number) => Math.sin(x * DEG)
  const c = (x: number) => Math.cos(x * DEG)
  const d = jd - J2000_JD
  const V = 172.74 + 0.00111588 * d
  const N = 20.02 + 0.0830853 * d + 0.329 * s(V) // Jupiter's mean anomaly
  const B = 5.555 * s(N) + 0.168 * s(2 * N) // its equation of the centre
  const u1 = 163.8069 + 203.4058646 * d - B
  const u2 = 358.414 + 101.2916335 * d - B
  const u3 = 5.7176 + 50.234518 * d - B
  const u4 = 224.8092 + 21.48798 * d - B
  const G = 331.18 + 50.310482 * d
  const H = 87.45 + 21.569231 * d
  // Main mutual perturbations (degrees; distances in Jupiter equatorial radii).
  const longitudes = [u1 + 0.473 * s(2 * (u1 - u2)), u2 + 1.065 * s(2 * (u2 - u3)), u3 + 0.165 * s(G), u4 + 0.843 * s(H)]
  const radii = [5.9057 - 0.0244 * c(2 * (u1 - u2)), 9.3966 - 0.0882 * c(2 * (u2 - u3)), 14.9883 - 0.0216 * c(G), 26.3627 - 0.1939 * c(H)]

  const { ra, dec } = rotationElements('jupiter', jd)
  const pole = equatorialToEcliptic([c(dec) * c(ra), c(dec) * s(ra), s(dec)])
  // Towards the Sun from Jupiter, projected onto Jupiter's equator; `ahead` completes the plane
  // in the direction the moons orbit.
  const j = planetHeliocentric('jupiter', jd)
  const along = -(j[0] * pole[0] + j[1] * pole[1] + j[2] * pole[2])
  const sunward: Vec3 = [-j[0] - along * pole[0], -j[1] - along * pole[1], -j[2] - along * pole[2]]
  const length = Math.hypot(...sunward)
  const a: Vec3 = [sunward[0] / length, sunward[1] / length, sunward[2] / length]
  const ahead: Vec3 = [pole[1] * a[2] - pole[2] * a[1], pole[2] * a[0] - pole[0] * a[2], pole[0] * a[1] - pole[1] * a[0]]

  const position = (i: number): Vec3 => {
    const r = radii[i] * JUPITER_EQUATORIAL_RADIUS_KM
    const cu = c(longitudes[i]), su = s(longitudes[i])
    return [r * (cu * a[0] + su * ahead[0]), r * (cu * a[1] + su * ahead[1]), r * (cu * a[2] + su * ahead[2])]
  }
  return { io: position(0), europa: position(1), ganymede: position(2), callisto: position(3) }
}

export type BodyId = 'sun' | 'mercury' | 'venus' | 'earth' | 'moon' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune'

/** Planets with their own heliocentric orbit (everything except the Sun, Earth and the Moon). */
export const ORBITING_PLANETS = ['mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'] as const

/** Heliocentric positions (km, J2000 ecliptic) of every body the explorer draws. */
export function heliocentricPositions(jd: number): Record<BodyId, Vec3> {
  const emb = planetHeliocentric('emb', jd)
  const moon = moonGeocentric(jd)
  const earth: Vec3 = [
    emb[0] - moon[0] * MOON_MASS_FRACTION,
    emb[1] - moon[1] * MOON_MASS_FRACTION,
    emb[2] - moon[2] * MOON_MASS_FRACTION,
  ]
  return {
    sun: [0, 0, 0],
    mercury: planetHeliocentric('mercury', jd),
    venus: planetHeliocentric('venus', jd),
    earth,
    moon: [earth[0] + moon[0], earth[1] + moon[1], earth[2] + moon[2]],
    mars: planetHeliocentric('mars', jd),
    jupiter: planetHeliocentric('jupiter', jd),
    saturn: planetHeliocentric('saturn', jd),
    uranus: planetHeliocentric('uranus', jd),
    neptune: planetHeliocentric('neptune', jd),
  }
}

/** IAU pole (right ascension, declination) and prime-meridian angle W, in degrees. */
export function rotationElements(id: BodyId, jd: number): { ra: number; dec: number; W: number } {
  const d = jd - J2000_JD
  const T = d / 36525
  switch (id) {
    case 'sun':
      return { ra: 286.13, dec: 63.87, W: 84.176 + 14.1844 * d }
    case 'mercury':
      return { ra: 281.0103 - 0.0328 * T, dec: 61.4155 - 0.0049 * T, W: 329.5988 + 6.1385108 * d }
    case 'venus':
      return { ra: 272.76, dec: 67.16, W: 160.2 - 1.4813688 * d }
    case 'earth':
      return { ra: -0.641 * T, dec: 90 - 0.557 * T, W: 190.147 + 360.9856235 * d }
    case 'mars':
      return { ra: 317.68143 - 0.1061 * T, dec: 52.8865 - 0.0609 * T, W: 176.63 + 350.89198226 * d }
    case 'jupiter':
      return { ra: 268.056595 - 0.006499 * T, dec: 64.495303 + 0.002413 * T, W: 284.95 + 870.536 * d }
    case 'saturn':
      return { ra: 40.589 - 0.036 * T, dec: 83.537 - 0.004 * T, W: 38.9 + 810.7939024 * d }
    case 'uranus':
      return { ra: 257.311, dec: -15.175, W: 203.81 - 501.1600928 * d }
    case 'neptune': {
      const N = (357.85 + 52.316 * T) * DEG
      return { ra: 299.36 + 0.7 * Math.sin(N), dec: 43.46 - 0.51 * Math.cos(N), W: 249.978 + 541.1397757 * d - 0.48 * Math.sin(N) }
    }
    case 'moon': {
      const s = (x: number) => Math.sin(x * DEG)
      const c = (x: number) => Math.cos(x * DEG)
      const E1 = 125.045 - 0.0529921 * d
      const E2 = 250.089 - 0.1059842 * d
      const E3 = 260.008 + 13.0120009 * d
      const E4 = 176.625 + 13.3407154 * d
      const E5 = 357.529 + 0.9856003 * d
      const E6 = 311.589 + 26.4057084 * d
      const E7 = 134.963 + 13.064993 * d
      const E8 = 276.617 + 0.3287146 * d
      const E9 = 34.226 + 1.7484877 * d
      const E10 = 15.134 - 0.1589763 * d
      const E11 = 119.743 + 0.0036096 * d
      const E12 = 239.961 + 0.1643573 * d
      const E13 = 25.053 + 12.9590088 * d
      return {
        ra:
          269.9949 + 0.0031 * T - 3.8787 * s(E1) - 0.1204 * s(E2) + 0.07 * s(E3) - 0.0172 * s(E4) +
          0.0072 * s(E6) - 0.0052 * s(E10) + 0.0043 * s(E13),
        dec:
          66.5392 + 0.013 * T + 1.5419 * c(E1) + 0.0239 * c(E2) - 0.0278 * c(E3) + 0.0068 * c(E4) -
          0.0029 * c(E6) + 0.0009 * c(E7) + 0.0008 * c(E10) - 0.0009 * c(E13),
        W:
          38.3213 + 13.17635815 * d - 1.4e-12 * d * d + 3.561 * s(E1) + 0.1208 * s(E2) - 0.0642 * s(E3) +
          0.0158 * s(E4) + 0.0252 * s(E5) - 0.0066 * s(E6) - 0.0047 * s(E7) - 0.0046 * s(E8) +
          0.0028 * s(E9) + 0.0052 * s(E10) + 0.004 * s(E11) + 0.0019 * s(E12) - 0.0044 * s(E13),
      }
    }
  }
}

const COS_OBL = Math.cos(OBLIQUITY_J2000_DEG * DEG)
const SIN_OBL = Math.sin(OBLIQUITY_J2000_DEG * DEG)

/** ICRF/J2000 equatorial -> J2000 ecliptic. */
export function equatorialToEcliptic([x, y, z]: Vec3): Vec3 {
  return [x, y * COS_OBL + z * SIN_OBL, -y * SIN_OBL + z * COS_OBL]
}

/** J2000 ecliptic -> renderer world frame (y up). */
export function toWorld([x, y, z]: Vec3): Vec3 {
  return [x, z, -y]
}

/** Renderer world frame -> J2000 ecliptic. */
export function fromWorld([x, y, z]: Vec3): Vec3 {
  return [x, -z, y]
}

/** Unit vector (world frame) for a direction on the sky given in J2000 RA/Dec degrees. */
export function skyDirection(raDeg: number, decDeg: number): Vec3 {
  const ra = raDeg * DEG, dec = decDeg * DEG
  return toWorld(equatorialToEcliptic([Math.cos(dec) * Math.cos(ra), Math.cos(dec) * Math.sin(ra), Math.sin(dec)]))
}

/**
 * Body-fixed axes in the world frame, as the columns of the rotation that takes a three.js
 * SphereGeometry (longitude 0 on +x, 90° E on -z, north pole on +y; equirectangular maps from
 * -180° at u = 0) to the body's true orientation.
 */
export function bodyBasis(id: BodyId, jd: number): [Vec3, Vec3, Vec3] {
  const { ra, dec, W } = rotationElements(id, jd)
  const a = ra * DEG, dl = dec * DEG, w = W * DEG
  const pole: Vec3 = [Math.cos(dl) * Math.cos(a), Math.cos(dl) * Math.sin(a), Math.sin(dl)]
  const node: Vec3 = [-Math.sin(a), Math.cos(a), 0] // ascending node of the body's equator on the ICRF equator
  const east: Vec3 = [-Math.sin(dl) * Math.cos(a), -Math.sin(dl) * Math.sin(a), Math.cos(dl)] // pole × node
  const cw = Math.cos(w), sw = Math.sin(w)
  const lon0: Vec3 = [cw * node[0] + sw * east[0], cw * node[1] + sw * east[1], cw * node[2] + sw * east[2]]
  const lon90: Vec3 = [-sw * node[0] + cw * east[0], -sw * node[1] + cw * east[1], -sw * node[2] + cw * east[2]]
  const world = (v: Vec3) => toWorld(equatorialToEcliptic(v))
  const y = world(lon90)
  return [world(lon0), world(pole), [-y[0], -y[1], -y[2]]]
}

export function distance(a: Vec3, b: Vec3): number {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
}

/** Angle in degrees at `vertex` between the directions to `a` and `b`. */
export function angleAt(vertex: Vec3, a: Vec3, b: Vec3): number {
  const u: Vec3 = [a[0] - vertex[0], a[1] - vertex[1], a[2] - vertex[2]]
  const v: Vec3 = [b[0] - vertex[0], b[1] - vertex[1], b[2] - vertex[2]]
  const dot = u[0] * v[0] + u[1] * v[1] + u[2] * v[2]
  return Math.acos(Math.max(-1, Math.min(1, dot / (Math.hypot(...u) * Math.hypot(...v))))) / DEG
}

/**
 * The Moon's phase as seen from Earth: illuminated fraction (0–1) and whether it is waxing.
 * Positions are heliocentric (km, J2000 ecliptic).
 */
export function moonPhase(earth: Vec3, moon: Vec3): { illuminated: number; waxing: boolean; phaseAngle: number } {
  const phaseAngle = angleAt(moon, [0, 0, 0], earth) // Sun–Moon–Earth
  // Waxing while the Moon's ecliptic longitude runs ahead of the Sun's (0–180°), as seen from Earth.
  const sunLon = Math.atan2(-earth[1], -earth[0])
  const moonLon = Math.atan2(moon[1] - earth[1], moon[0] - earth[0])
  const elongation = (((moonLon - sunLon) / DEG) % 360 + 360) % 360
  return { illuminated: (1 + Math.cos(phaseAngle * DEG)) / 2, waxing: elongation < 180, phaseAngle }
}
