/**
 * A two-stage rocket leaving Earth. Newtonian gravity toward Earth's centre, exponential air,
 * and the rocket equation: the craft gets lighter as it burns. Distances in metres, speeds in m/s.
 * Simplifications are listed on the page: Earth is a sphere with no spin, the air is still, and
 * the engines have a single exhaust speed each.
 */

export const EARTH = {
  radius: 6_371_000,
  mu: 3.986004418e14,
  rho0: 1.225,
  scaleHeight: 8_500,
  g0: 9.80665,
} as const

export const ORBIT_MIN_M = 150_000
export const KARMAN_M = 100_000

export type Stage = {
  dryKg: number
  fuelKg: number
  thrustN: number
  ispS: number
}

export type Design = {
  payloadKg: number
  stages: [Stage, Stage]
  areaM2: number
  cd: number
}

export type Flight = {
  t: number
  x: number
  y: number
  vx: number
  vy: number
  stage: 0 | 1
  fuel: [number, number]
  throttle: number
  /** Degrees from local horizontal: 90 is straight up, 0 is east along the ground. */
  pitch: number
  status: 'pad' | 'flying' | 'orbit' | 'space' | 'crash' | 'escape' | 'empty'
}

export const DEFAULT_DESIGN: Design = {
  payloadKg: 800,
  areaM2: 4.2,
  cd: 0.32,
  stages: [
    { dryKg: 4_200, fuelKg: 52_000, thrustN: 1_250_000, ispS: 282 },
    { dryKg: 1_400, fuelKg: 11_500, thrustN: 190_000, ispS: 348 },
  ],
}

export const PRESETS: { id: string; name: string; nameAr: string; design: Design }[] = [
  { id: 'scout', name: 'Scout', nameAr: 'الكشّاف', design: DEFAULT_DESIGN },
  {
    id: 'heavy',
    name: 'Heavy lifter',
    nameAr: 'الرافع الثقيل',
    design: {
      payloadKg: 2_400,
      areaM2: 8,
      cd: 0.35,
      stages: [
        { dryKg: 9_000, fuelKg: 110_000, thrustN: 2_800_000, ispS: 290 },
        { dryKg: 2_800, fuelKg: 24_000, thrustN: 420_000, ispS: 352 },
      ],
    },
  },
  {
    id: 'light',
    name: 'Too light',
    nameAr: 'خفيف أكثر من اللازم',
    design: {
      payloadKg: 800,
      areaM2: 3.4,
      cd: 0.32,
      stages: [
        { dryKg: 3_200, fuelKg: 18_000, thrustN: 900_000, ispS: 270 },
        { dryKg: 1_100, fuelKg: 4_000, thrustN: 120_000, ispS: 330 },
      ],
    },
  },
]

export const exhaust = (ispS: number) => ispS * EARTH.g0

export function massOf(design: Design, flight: Pick<Flight, 'stage' | 'fuel'>): number {
  const [a, b] = design.stages
  const first = flight.stage === 0 ? a.dryKg + flight.fuel[0] : 0
  return design.payloadKg + b.dryKg + flight.fuel[1] + first
}

export function deltaV(design: Design): number {
  const [a, b] = design.stages
  const m2wet = design.payloadKg + b.dryKg + b.fuelKg
  const m2dry = design.payloadKg + b.dryKg
  const m1wet = m2wet + a.dryKg + a.fuelKg
  const m1dry = m2wet + a.dryKg
  return exhaust(a.ispS) * Math.log(m1wet / m1dry) + exhaust(b.ispS) * Math.log(m2wet / m2dry)
}

export function startFlight(design: Design): Flight {
  return {
    t: 0,
    x: 0,
    y: EARTH.radius,
    vx: 0,
    vy: 0,
    stage: 0,
    fuel: [design.stages[0].fuelKg, design.stages[1].fuelKg],
    throttle: 0,
    pitch: 90,
    status: 'pad',
  }
}

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n))

export function altitude(f: Flight) {
  return Math.hypot(f.x, f.y) - EARTH.radius
}

export function speed(f: Flight) {
  return Math.hypot(f.vx, f.vy)
}

/** Apoapsis and periapsis of the current path, or null if the path hits Earth or is not bound. */
export function apsides(f: Flight): { peri: number; apo: number } | null {
  const r = Math.hypot(f.x, f.y)
  const v2 = f.vx * f.vx + f.vy * f.vy
  const energy = v2 / 2 - EARTH.mu / r
  if (energy >= 0) return null
  const h = f.x * f.vy - f.y * f.vx
  const a = -EARTH.mu / (2 * energy)
  const e = Math.sqrt(Math.max(0, 1 + (2 * energy * h * h) / (EARTH.mu * EARTH.mu)))
  return { peri: a * (1 - e) - EARTH.radius, apo: a * (1 + e) - EARTH.radius }
}

export function classify(f: Flight): Flight['status'] {
  if (f.status === 'pad') return 'pad'
  const r = Math.hypot(f.x, f.y)
  if (r <= EARTH.radius) return 'crash'
  const energy = (f.vx * f.vx + f.vy * f.vy) / 2 - EARTH.mu / r
  if (energy >= 0 && r > EARTH.radius + KARMAN_M) return 'escape'
  const ends = apsides(f)
  if (ends && ends.peri >= ORBIT_MIN_M && ends.apo >= ORBIT_MIN_M) return 'orbit'
  if (altitude(f) >= KARMAN_M && speed(f) < 200) return 'space'
  return 'flying'
}

export function step(design: Design, flight: Flight, dt: number, controls: { throttle: number; pitch: number }): Flight {
  if (flight.status !== 'pad' && flight.status !== 'flying' && flight.status !== 'space') return flight
  const next: Flight = {
    ...flight,
    fuel: [...flight.fuel] as [number, number],
    throttle: clamp(controls.throttle, 0, 1),
    pitch: clamp(controls.pitch, 0, 90),
  }
  if (next.status === 'pad' && next.throttle <= 0) return next
  next.status = 'flying'

  const r = Math.hypot(next.x, next.y) || EARTH.radius
  const upX = next.x / r
  const upY = next.y / r
  const eastX = upY
  const eastY = -upX
  const pitch = (next.pitch * Math.PI) / 180
  const dirX = Math.cos(pitch) * eastX + Math.sin(pitch) * upX
  const dirY = Math.cos(pitch) * eastY + Math.sin(pitch) * upY

  const stage = design.stages[next.stage]
  const ve = exhaust(stage.ispS)
  let mass = massOf(design, next)
  const want = next.throttle * stage.thrustN
  const burn = Math.min(next.fuel[next.stage], (want / ve) * dt)
  next.fuel[next.stage] -= burn
  const thrust = dt > 0 ? (burn / dt) * ve : 0
  mass = massOf(design, next) + burn / 2

  const h = Math.max(0, r - EARTH.radius)
  const rho = h < 120_000 ? EARTH.rho0 * Math.exp(-h / EARTH.scaleHeight) : 0
  const v = Math.hypot(next.vx, next.vy)
  const drag = v > 0.1 ? (0.5 * rho * v * v * design.cd * design.areaM2) / mass : 0
  const g = EARTH.mu / (r * r)

  const ax = (thrust / mass) * dirX - g * upX - (v > 0.1 ? (drag * next.vx) / v : 0)
  const ay = (thrust / mass) * dirY - g * upY - (v > 0.1 ? (drag * next.vy) / v : 0)

  next.vx += ax * dt
  next.vy += ay * dt
  next.x += next.vx * dt
  next.y += next.vy * dt
  next.t += dt

  if (next.fuel[next.stage] <= 0 && next.stage === 0) {
    next.stage = 1
    next.fuel[0] = 0
  }
  if (next.fuel[0] <= 0 && next.fuel[1] <= 0 && next.throttle > 0 && altitude(next) < ORBIT_MIN_M) {
    const later = classify({ ...next, status: 'flying' })
    if (later !== 'orbit' && later !== 'escape') next.status = later === 'crash' ? 'crash' : 'empty'
  }

  const judged = classify(next)
  if (judged !== 'flying' && judged !== 'space' && judged !== 'pad') next.status = judged
  else if (judged === 'space') next.status = 'space'
  return next
}

/** Pitch for a simple climb: up, then lean east so the path can become an orbit. */
export function autoPitch(f: Flight): number {
  const h = altitude(f)
  if (h < 800) return 90
  if (h < 15_000) return 90 - ((h - 800) / 14_200) * 35
  if (h < 80_000) return 55 - ((h - 15_000) / 65_000) * 40
  return 8
}

/** Test pilot: climb, coast to apoapsis, then burn sideways to lift periapsis. */
export function orbitPilot(f: Flight): { throttle: number; pitch: number } {
  const ends = apsides(f)
  const h = altitude(f)
  if (ends && ends.apo > 160_000 && h > 120_000) {
    const climbing = f.x * f.vx + f.y * f.vy > 0
    if (!climbing || Math.abs(ends.apo - h) < 30_000) return { throttle: 1, pitch: 0 }
    return { throttle: 0, pitch: 0 }
  }
  return { throttle: 1, pitch: autoPitch(f) }
}

export function flyUntil(design: Design, seconds: number, dt = 0.05, controls?: (f: Flight) => { throttle: number; pitch: number }): Flight {
  let f = startFlight(design)
  f = { ...f, throttle: 1, status: 'flying' }
  const n = Math.round(seconds / dt)
  for (let i = 0; i < n; i++) {
    const c = controls ? controls(f) : orbitPilot(f)
    f = step(design, f, dt, c)
    if (f.status !== 'flying' && f.status !== 'space' && f.status !== 'pad') break
  }
  return f
}
