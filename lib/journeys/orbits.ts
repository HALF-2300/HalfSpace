/**
 * Orbits around Earth, for the "Understanding orbits" journey: one light craft, one round planet, no air.
 * Kilometres, seconds, km/s. The motion is worked out step by step and tested against the exact solution.
 */
export const MU = 398_600.4418
export const EARTH = 6_378.137
/** Earth turns once against the stars in this many seconds. */
export const SIDEREAL_DAY = 86_164.1
export const LOW = 400
export const GEO = 35_786

export const circular = (height: number) => Math.sqrt(MU / (EARTH + height))
export const escape = (height: number) => Math.SQRT2 * circular(height)
/** Time for one circular orbit. */
export const period = (height: number) => 2 * Math.PI * Math.sqrt((EARTH + height) ** 3 / MU)

export type Point = { t: number; x: number; y: number }
export type Flight = { end: 'ground' | 'orbit' | 'escape'; seconds: number; lowest: number; highest: number; track: Point[] }

type State = [x: number, y: number, vx: number, vy: number]
const slope = ([x, y, vx, vy]: State): State => {
  const r3 = (x * x + y * y) ** 1.5
  return [vx, vy, (-MU * x) / r3, (-MU * y) / r3]
}
const plus = (s: State, d: State, h: number): State => [s[0] + d[0] * h, s[1] + d[1] * h, s[2] + d[2] * h, s[3] + d[3] * h]
/** One step of the classic fourth-order Runge–Kutta method. */
function advance(s: State, h: number): State {
  const a = slope(s)
  const b = slope(plus(s, a, h / 2))
  const c = slope(plus(s, b, h / 2))
  const d = slope(plus(s, c, h))
  return [0, 1, 2, 3].map((i) => s[i] + (h / 6) * (a[i] + 2 * b[i] + 2 * c[i] + d[i])) as State
}

/**
 * Let go at the top of the picture, `height` above the ground, moving sideways (to the right) at `speed`.
 * Follows the craft until it hits the ground, comes round once, or is on its way out for good.
 */
export function fly(height: number, speed: number): Flight {
  const r0 = EARTH + height
  // Energy says straight away whether it is bound.
  const free = speed ** 2 / 2 - MU / r0 >= 0
  let s: State = [0, r0, speed, 0]
  let [t, turned, lowest, highest] = [0, 0, height, height]
  let angle = Math.PI / 2
  const track: Point[] = [{ t, x: s[0], y: s[1] }]
  for (let i = 0; i < 60_000; i++) {
    const r = Math.hypot(s[0], s[1])
    // Short steps where gravity is strong, long ones far out.
    const h = 0.01 * Math.sqrt(r ** 3 / MU)
    const next = advance(s, h)
    const far = Math.hypot(next[0], next[1])
    const now = Math.atan2(next[1], next[0])
    let turn = angle - now
    if (turn < -Math.PI) turn += 2 * Math.PI
    if (turn > Math.PI) turn -= 2 * Math.PI
    if (far <= EARTH) {
      const part = (r - EARTH) / (r - far)
      t += h * part
      track.push({ t, x: s[0] + (next[0] - s[0]) * part, y: s[1] + (next[1] - s[1]) * part })
      return { end: 'ground', seconds: t, lowest: 0, highest, track }
    }
    if (turned + turn >= 2 * Math.PI) {
      t += (h * (2 * Math.PI - turned)) / turn
      track.push({ t, x: 0, y: r0 })
      return { end: 'orbit', seconds: t, lowest, highest, track }
    }
    s = next
    t += h
    angle = now
    turned += turn
    lowest = Math.min(lowest, far - EARTH)
    highest = Math.max(highest, far - EARTH)
    if (i % 4 === 0) track.push({ t, x: s[0], y: s[1] })
    if (free && far > 40 * EARTH) break
  }
  return { end: 'escape', seconds: t, lowest, highest: Infinity, track }
}

export type Transfer = {
  /** Height of the far end of the first orbit; Infinity if the first push was enough to escape. */
  reached: number
  /** Lowest and highest points after the second push. */
  low: number
  high: number
  /** From the first push to the second. */
  coast: number
  total: number
  result: 'short' | 'past' | 'lost' | 'oval' | 'done'
}

/** Two pushes along the direction of travel, in km/s: one in low orbit, one half an orbit later at the far end. */
export function transfer(first: number, second: number): Transfer {
  const r1 = EARTH + LOW
  const v1 = circular(LOW) + first
  const total = first + second
  const energy = v1 ** 2 / 2 - MU / r1
  if (energy >= 0) return { reached: Infinity, low: LOW, high: Infinity, coast: Infinity, total, result: 'lost' }
  const a = -MU / (2 * energy)
  const r2 = 2 * a - r1
  const coast = Math.PI * Math.sqrt(a ** 3 / MU)
  const v2 = (r1 * v1) / r2 + second
  const after = v2 ** 2 / 2 - MU / r2
  const other = after >= 0 ? Infinity : -MU / after - r2
  const [low, high] = [Math.min(r2, other) - EARTH, Math.max(r2, other) - EARTH]
  const reached = r2 - EARTH
  const near = (height: number) => Math.abs(height - GEO) <= 1000
  const result = !isFinite(high) ? 'lost' : near(low) && near(high) ? 'done' : near(reached) ? 'oval' : reached < GEO ? 'short' : 'past'
  return { reached, low, high, coast, total, result }
}

/** The cheapest two pushes to a higher circular orbit, worked out by Walter Hohmann in 1925. */
export function hohmann(height = GEO): [number, number] {
  const [r1, r2] = [EARTH + LOW, EARTH + height]
  const a = (r1 + r2) / 2
  return [Math.sqrt(MU * (2 / r1 - 1 / a)) - Math.sqrt(MU / r1), Math.sqrt(MU / r2) - Math.sqrt(MU * (2 / r2 - 1 / a))]
}
