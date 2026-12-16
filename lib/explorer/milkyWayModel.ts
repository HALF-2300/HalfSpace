import type { Vec3 } from './ephemeris'

/**
 * An illustrative model of the Milky Way as a particle cloud, for viewing the Galaxy from
 * outside. It is built from published structure, not imagery (no image of our galaxy from
 * outside exists):
 *
 * - Spiral arms: the log-periodic fits of Reid et al. (2019, ApJ 885, 131, Table 2) to maser
 *   parallaxes, with R0 = 8.15 kpc. Where an arm runs beyond the azimuths those parallaxes
 *   cover (mostly the far side of the Galaxy), it is continued at a constant pitch of about 10°,
 *   joining Norma to the Outer arm and Scutum–Centaurus to the Outer Scutum–Centaurus arm as
 *   that paper's four-arm picture suggests. These continuations are extrapolations.
 * - A long bar about 5 kpc in half-length at about 28° to the Sun–centre line (Wegg et al. 2015).
 * - An exponential disc with a 2.6 kpc scale length (Bland-Hawthorn & Gerhard 2016).
 *
 * Coordinates: Reid et al.'s plan view has the centre at (0, 0) and the Sun at (0, R0), with X
 * towards Galactic longitude 90°; Galactocentric azimuth β is measured from the Sun's direction
 * in the sense of Galactic rotation. Output positions are in the cosmic scene's world frame, in
 * light-years.
 *
 * This module has no runtime imports so it can be unit-tested directly with Node.
 */

const DEG = Math.PI / 180
/** Light-years per kiloparsec, and R0 = 8.15 kpc, as in cosmic.ts (tests check they agree). */
export const KPC = 3261.563777
export const R0 = 8.15

/** Galactic Cartesian -> the cosmic scene's world frame (as cosmic.ts). */
const galacticToWorld = ([x, y, z]: Vec3): Vec3 => [x, z, -y]

/** Deterministic pseudo-random numbers (mulberry32), so the model is the same on every visit. */
function random(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Reid et al. (2019) log-periodic spiral with a kink: ln(R/Rkink) = −(β − βkink) tan ψ. */
const spiral = (betaKink: number, rKink: number, psiBelow: number, psiAbove: number) => (beta: number) =>
  rKink * Math.exp(-(beta - betaKink) * DEG * Math.tan((beta < betaKink ? psiBelow : psiAbove) * DEG))

/** A constant-pitch spiral through two points: the extrapolated continuation of an arm. */
const connector = (b0: number, r0: number, b1: number, r1: number) => (beta: number) =>
  r0 * Math.exp((Math.log(r1 / r0) * (beta - b0)) / (b1 - b0))

interface ArmPiece {
  from: number
  to: number
  radius: (beta: number) => number
  /** Gaussian 1σ width at the kink radius (kpc) and the radius it applies at. */
  width: [number, number]
  measured: boolean
}

export type ArmId = 'norma-outer' | 'scutum-centaurus' | 'sagittarius-carina' | 'perseus' | 'local' | 'three-kpc'

export const ARM_NAMES: Record<ArmId, string> = {
  'norma-outer': 'Norma–Outer Arm',
  'scutum-centaurus': 'Scutum–Centaurus Arm',
  'sagittarius-carina': 'Sagittarius–Carina Arm',
  perseus: 'Perseus Arm',
  local: 'Local Arm',
  'three-kpc': '3-kpc arms',
}

/** Colours for the arms (and their masers) in the interface. */
export const ARM_COLOURS: Record<ArmId | 'other', string> = {
  'norma-outer': '#f87171',
  'scutum-centaurus': '#60a5fa',
  'sagittarius-carina': '#c084fc',
  perseus: '#fbbf24',
  local: '#34d399',
  'three-kpc': '#fde68a',
  other: '#e5e7eb',
}

function arms(): Record<ArmId, ArmPiece[]> {
  const norma = spiral(18, 4.46, -1.0, 19.5)
  const outer = spiral(18, 12.24, 3.0, 9.4)
  const outerUnwrapped = (b: number) => outer(b + 360) // the Outer arm, one turn further out
  const sct = spiral(23, 4.91, 14.1, 12.1)
  const sgr = spiral(24, 6.04, 17.1, 1.0)
  const per = spiral(40, 8.87, 10.3, 8.7)
  const loc = spiral(9, 8.26, 11.4, 11.4)
  return {
    'norma-outer': [
      { from: -5, to: 60, radius: norma, width: [0.14, 4.46], measured: true },
      { from: -289, to: -5, radius: connector(-5, norma(-5), -289, outerUnwrapped(-289)), width: [0.35, 7], measured: false },
      { from: -376, to: -289, radius: outerUnwrapped, width: [0.65, 12.24], measured: true },
      { from: -420, to: -376, radius: outerUnwrapped, width: [0.65, 12.24], measured: false },
    ],
    'scutum-centaurus': [
      { from: 0, to: 104, radius: sct, width: [0.23, 4.91], measured: true },
      { from: 104, to: 112, radius: sct, width: [0.23, 4.91], measured: false },
      { from: -340, to: 0, radius: connector(0, sct(0), -340, sct(0) * Math.exp(340 * DEG * Math.tan(10 * DEG))), width: [0.4, 9], measured: false },
    ],
    'sagittarius-carina': [
      { from: 2, to: 97, radius: sgr, width: [0.27, 6.04], measured: true },
      { from: -60, to: 2, radius: sgr, width: [0.27, 6.04], measured: false },
      { from: 97, to: 200, radius: connector(97, sgr(97), 200, 4.3), width: [0.3, 5], measured: false },
      { from: -200, to: -60, radius: connector(-60, sgr(-60), -200, 14.6), width: [0.45, 12], measured: false },
    ],
    perseus: [
      { from: -23, to: 115, radius: per, width: [0.35, 8.87], measured: true },
      { from: 115, to: 260, radius: per, width: [0.35, 8.87], measured: false },
      { from: -110, to: -23, radius: per, width: [0.35, 8.87], measured: false },
    ],
    local: [{ from: -25, to: 45, radius: loc, width: [0.31, 8.26], measured: true }],
    'three-kpc': [
      { from: -40, to: 70, radius: () => 3.52, width: [0.18, 3.52], measured: false },
      { from: 140, to: 250, radius: () => 3.52, width: [0.18, 3.52], measured: false },
    ],
  }
}

/** Reid et al. plan-view coordinates (kpc) -> world frame (light-years). */
function toWorld(X: number, Y: number, Z: number): Vec3 {
  return galacticToWorld([(R0 - Y) * KPC, X * KPC, Z * KPC])
}

function armPoint(beta: number, r: number): [number, number] {
  return [r * Math.sin(beta * DEG), r * Math.cos(beta * DEG)]
}

export interface ParticleCloud {
  positions: Float32Array
  colors: Float32Array
  /** Physical size of each particle, light-years. */
  sizes: Float32Array
  count: number
}

function cloud(capacity: number, sizeScale = 1) {
  const positions = new Float32Array(capacity * 3)
  const colors = new Float32Array(capacity * 3)
  const sizes = new Float32Array(capacity)
  let count = 0
  return {
    push(p: Vec3, c: Vec3, size: number) {
      if (count >= capacity) return
      positions.set(p, count * 3)
      colors.set(c, count * 3)
      sizes[count] = size * sizeScale
      count++
    },
    done(): ParticleCloud {
      return { positions: positions.subarray(0, count * 3), colors: colors.subarray(0, count * 3), sizes: sizes.subarray(0, count), count }
    },
  }
}

export interface MilkyWayModel {
  light: ParticleCloud
  dust: ParticleCloud
  /** Where each arm's name is shown, world frame, light-years. */
  armLabels: { id: ArmId; position: Vec3 }[]
  /** Centre lines of the arms, measured and extrapolated parts separately, world frame. */
  armLines: { id: ArmId; measured: boolean; points: Vec3[] }[]
}

/** Builds the model. `scale` (0–1) trims the particle count for slower devices. */
export function buildMilkyWay(scale = 1): MilkyWayModel {
  const rand = random(20191010)
  const gauss = () => {
    const u = Math.max(1e-9, rand())
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand())
  }
  const n = (k: number) => Math.round(k * scale)
  // Particles a little larger than the stars they stand for, so the disc reads as a glow.
  const light = cloud(n(180_000), 1.7)
  const dust = cloud(n(36_000), 1.5)
  const jitter = (c: Vec3, amount: number): Vec3 => {
    const f = 1 + (rand() - 0.5) * amount
    return [c[0] * f, c[1] * f, c[2] * f]
  }

  // Bulge and long bar, aligned with the bar.
  const barAngle = 28 * DEG
  const ux = Math.sin(barAngle), uy = Math.cos(barAngle) // towards the near end (first quadrant)
  const vx = Math.cos(barAngle), vy = -Math.sin(barAngle)
  const ellipsoid = (count: number, a: number, b: number, c: number, colour: Vec3, size: number) => {
    for (let i = 0; i < count; i++) {
      const s = gauss() * a, t = gauss() * b, z = gauss() * c
      light.push(toWorld(s * ux + t * vx, s * uy + t * vy, z), jitter(colour, 0.25), size * (0.6 + rand() * 0.8))
    }
  }
  ellipsoid(n(11_000), 0.9, 0.55, 0.45, [0.75, 0.6, 0.41], 260) // boxy/peanut bulge
  ellipsoid(n(9_000), 2.3, 0.55, 0.18, [0.8, 0.68, 0.5], 240) // long bar
  ellipsoid(n(3_000), 0.25, 0.25, 0.2, [0.8, 0.7, 0.56], 160) // nuclear region

  // Smooth disc of older stars: surface density ∝ exp(−R/Rd), so R follows a gamma(2) law.
  const Rd = 2.6
  for (let i = 0, made = 0; made < n(50_000) && i < n(200_000); i++) {
    const R = -Rd * Math.log(Math.max(1e-9, rand() * rand()))
    if (R < 1.5 || R > 16) continue
    const phi = rand() * 2 * Math.PI
    const h = 0.3 * (R > 9 ? 1 + (R - 9) * 0.08 : 1) // gentle flaring
    const z = h * Math.log(Math.max(1e-9, rand())) * (rand() < 0.5 ? -1 : 1) * 0.5
    light.push(toWorld(R * Math.sin(phi), R * Math.cos(phi), z), jitter([1.0, 0.9, 0.78], 0.2), 220 + rand() * 260)
    made++
  }

  // Arms: young blue stars, pink star-forming clumps and dark dust lanes on the inner edge.
  const armDefs = arms()
  const pieces = Object.entries(armDefs).flatMap(([id, list]) => list.map((piece) => ({ id: id as ArmId, ...piece })))
  const lengthOf = (p: (typeof pieces)[number]) => {
    let length = 0
    for (let b = p.from; b < p.to; b += 1) length += p.radius(b + 0.5) * DEG
    return length
  }
  const lengths = pieces.map(lengthOf)
  const total = lengths.reduce((a, b) => a + b, 0)
  pieces.forEach((piece, k) => {
    const share = lengths[k] / total
    const weight = piece.id === 'three-kpc' ? 0.5 : piece.id === 'local' ? 0.8 : 1
    const count = Math.round(n(78_000) * share * weight)
    const rMax = Math.max(piece.radius(piece.from), piece.radius(piece.to))
    for (let i = 0; i < count; i++) {
      // Uniform along the arm's length (dβ weighted by radius).
      let beta = piece.from + rand() * (piece.to - piece.from)
      for (let tries = 0; tries < 6 && rand() > piece.radius(beta) / rMax; tries++) beta = piece.from + rand() * (piece.to - piece.from)
      const R = piece.radius(beta)
      const width = Math.max(0.12, piece.width[0] + 0.042 * (R - piece.width[1]))
      const r = R + gauss() * width
      const z = gauss() * 0.09
      const [X, Y] = armPoint(beta, r)
      const young = rand() < 0.75
      const colour: Vec3 = young ? [0.68, 0.8, 1.0] : [1.0, 0.95, 0.88]
      light.push(toWorld(X, Y, z), jitter(colour, 0.2), 160 + rand() * 220)
      if (rand() < 0.012) {
        // A star-forming complex.
        for (let j = 0; j < 14; j++) {
          const [cx, cy] = armPoint(beta + gauss() * 0.4, r + gauss() * 0.06)
          light.push(toWorld(cx, cy, z + gauss() * 0.02), jitter([1.0, 0.42, 0.62], 0.25), 70 + rand() * 90)
        }
      }
      if (rand() < 0.45) {
        const [dx, dy] = armPoint(beta + gauss() * 0.6, R - width * 0.9 + gauss() * width * 0.45)
        dust.push(toWorld(dx, dy, gauss() * 0.05), [0.55, 0.5, 0.45], 260 + rand() * 300)
      }
    }
  })

  const armLabels: MilkyWayModel['armLabels'] = (
    [
      ['perseus', 30, armDefs.perseus[0].radius],
      ['sagittarius-carina', 18, armDefs['sagittarius-carina'][0].radius],
      ['scutum-centaurus', 45, armDefs['scutum-centaurus'][0].radius],
      ['norma-outer', -330, armDefs['norma-outer'][2].radius],
      ['local', 15, armDefs.local[0].radius],
    ] as [ArmId, number, (b: number) => number][]
  ).map(([id, beta, radius]) => {
    const [X, Y] = armPoint(beta, radius(beta))
    return { id, position: toWorld(X, Y, 0) }
  })

  const armLines = pieces
    .filter((p) => p.id !== 'three-kpc')
    .map((p) => {
      const points: Vec3[] = []
      for (let b = p.from; b <= p.to + 1e-9; b += 2) {
        const [X, Y] = armPoint(b, p.radius(b))
        points.push(toWorld(X, Y, 0))
      }
      return { id: p.id, measured: p.measured, points }
    })

  return { light: light.done(), dust: dust.done(), armLabels, armLines }
}

/**
 * A generic disc galaxy as particles, for galaxies drawn as illustrations (Andromeda,
 * Triangulum, the Magellanic Clouds): `arms` = 0 gives an irregular, clumpy disc. Positions are
 * in light-years around `centre`, in the plane perpendicular to `normal`.
 */
export function buildDiscGalaxy(options: {
  count: number
  radiusLy: number
  centre: Vec3
  normal: Vec3
  major: Vec3
  arms: number
  pitchDeg?: number
  bulge?: number
  seed: number
  colour?: Vec3
}): ParticleCloud {
  const rand = random(options.seed)
  const gauss = () => Math.sqrt(-2 * Math.log(Math.max(1e-9, rand()))) * Math.cos(2 * Math.PI * rand())
  const { count, radiusLy, centre, arms } = options
  const n = normalise(options.normal)
  // In-plane axes: the major axis made perpendicular to the normal, and n × major.
  const m0 = options.major
  const d = m0[0] * n[0] + m0[1] * n[1] + m0[2] * n[2]
  const a = normalise([m0[0] - d * n[0], m0[1] - d * n[1], m0[2] - d * n[2]])
  const b: Vec3 = [n[1] * a[2] - n[2] * a[1], n[2] * a[0] - n[0] * a[2], n[0] * a[1] - n[1] * a[0]]
  const out = cloud(count)
  const scale = radiusLy / 4 // exponential scale length ≈ a quarter of the visible radius
  const pitch = Math.tan((options.pitchDeg ?? 14) * DEG)
  const bulge = options.bulge ?? 0.18
  const tint = options.colour ?? [1, 0.92, 0.8]
  const clumps: [number, number][] = arms === 0 ? Array.from({ length: 9 }, () => [gauss() * 0.35, gauss() * 0.25]) : []
  for (let i = 0; i < count; i++) {
    let u: number, v: number, h: number, colour: Vec3, size: number
    if (rand() < bulge) {
      const r = Math.abs(gauss()) * radiusLy * 0.09
      const phi = rand() * 2 * Math.PI
      u = r * Math.cos(phi)
      v = r * Math.sin(phi)
      h = gauss() * radiusLy * 0.05
      colour = [1, 0.82, 0.58]
      size = radiusLy * 0.012
    } else if (arms > 0) {
      const R = Math.min(radiusLy * 1.15, -scale * Math.log(Math.max(1e-9, rand() * rand())))
      const arm = Math.floor(rand() * arms)
      const theta = Math.log(Math.max(R, radiusLy * 0.05) / (radiusLy * 0.05)) / pitch + (arm * 2 * Math.PI) / arms
      const onArm = rand() < 0.6
      const phi = onArm ? theta + gauss() * 0.22 : rand() * 2 * Math.PI
      u = R * Math.cos(phi)
      v = R * Math.sin(phi)
      h = gauss() * radiusLy * 0.012
      colour = onArm ? [0.72, 0.82, 1] : tint
      size = radiusLy * (onArm ? 0.006 : 0.009)
    } else {
      const [cu, cv] = clumps[Math.floor(rand() * clumps.length)]
      const spread = rand() < 0.5 ? 0.18 : 0.45
      u = (cu + gauss() * spread) * radiusLy
      v = (cv + gauss() * spread * 0.6) * radiusLy
      h = gauss() * radiusLy * 0.06
      colour = rand() < 0.3 ? [0.75, 0.84, 1] : tint
      size = radiusLy * 0.01
    }
    out.push(
      [centre[0] + u * a[0] + v * b[0] + h * n[0], centre[1] + u * a[1] + v * b[1] + h * n[1], centre[2] + u * a[2] + v * b[2] + h * n[2]],
      colour,
      size * (0.6 + rand() * 0.8),
    )
  }
  return out.done()
}

function normalise(v: Vec3): Vec3 {
  const l = Math.hypot(v[0], v[1], v[2]) || 1
  return [v[0] / l, v[1] / l, v[2] / l]
}
