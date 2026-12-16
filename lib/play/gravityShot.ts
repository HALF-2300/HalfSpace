/**
 * Gravity Shot: launch a probe once and let gravity do the rest. The board is 1000 × 625 units. Every
 * level is checked by tests/play.test.ts to be possible, and not possible by aiming straight at the goal
 * (except the first).
 */
export const BOARD = { w: 1000, h: 625 }
export type Planet = {
  x: number
  y: number
  r: number
  /** Strength of the pull. */
  m: number
  color: string
  ring?: boolean
  hole?: boolean
  /** Moves in a circle around x, y. */
  orbit?: { radius: number; seconds: number; phase: number }
}
export type Level = { name: string; hint: string; start: [number, number]; goal: [number, number]; planets: Planet[] }

const G = 1
const MAX_SPEED = 420
export const MAX_PULL = 200
export const GOAL_R = 36
export const PROBE_R = 7
const STEP = 1 / 240
const LIMIT_S = 14

export const LEVELS: Level[] = [
  { name: 'First light', hint: 'Pull back from the probe, aim, and let go.', start: [120, 480], goal: [860, 160], planets: [{ x: 640, y: 560, r: 46, m: 6e5, color: '#4ea8ff' }] },
  { name: 'Around the bend', hint: 'Straight ahead is blocked. Let the planet pull you round it.', start: [110, 312], goal: [890, 312], planets: [{ x: 500, y: 312, r: 74, m: 7.5e6, color: '#e0734d' }] },
  { name: 'Thread the gap', hint: 'Two worlds pull in opposite directions.', start: [110, 540], goal: [880, 110], planets: [{ x: 420, y: 250, r: 62, m: 5.5e6, color: '#d9b38c' }, { x: 640, y: 440, r: 62, m: 5.5e6, color: '#7fb3ff' }] },
  { name: 'The ringed one', hint: 'A strong pull can turn you right around.', start: [130, 130], goal: [130, 500], planets: [{ x: 560, y: 315, r: 84, m: 1.15e7, color: '#f0d79a', ring: true }, { x: 130, y: 315, r: 34, m: 2e5, color: '#8d8a94' }] },
  { name: 'Moving moon', hint: 'The moon starts moving when you launch. Time it.', start: [110, 312], goal: [900, 312], planets: [{ x: 500, y: 312, r: 56, m: 5e6, color: '#4ea8ff' }, { x: 500, y: 312, r: 22, m: 8e5, color: '#c9ccd6', orbit: { radius: 165, seconds: 5, phase: 1.2 } }] },
  { name: 'Double star', hint: 'They circle each other, and everything near them gets thrown.', start: [110, 560], goal: [890, 90], planets: [{ x: 500, y: 312, r: 42, m: 4.6e6, color: '#ffd166', orbit: { radius: 105, seconds: 6, phase: 0 } }, { x: 500, y: 312, r: 42, m: 4.6e6, color: '#ff9466', orbit: { radius: 105, seconds: 6, phase: Math.PI } }] },
  { name: 'Asteroid lane', hint: 'Light rocks barely pull, but they are in the way.', start: [100, 100], goal: [900, 530], planets: [{ x: 330, y: 190, r: 30, m: 3e5, color: '#8d8a94' }, { x: 450, y: 330, r: 34, m: 3e5, color: '#77747f' }, { x: 560, y: 215, r: 28, m: 3e5, color: '#8d8a94' }, { x: 650, y: 400, r: 36, m: 3e5, color: '#77747f' }, { x: 800, y: 300, r: 58, m: 6e6, color: '#8fb2ff' }] },
  { name: 'Event horizon', hint: 'A black hole: go near for a big turn, but not too near.', start: [110, 500], goal: [420, 70], planets: [{ x: 640, y: 320, r: 40, m: 1.9e7, color: '#000', hole: true }] },
]

export const placeAt = (p: Planet, t: number): [number, number] => {
  if (!p.orbit) return [p.x, p.y]
  const a = p.orbit.phase + (2 * Math.PI * t) / p.orbit.seconds
  return [p.x + p.orbit.radius * Math.cos(a), p.y + p.orbit.radius * Math.sin(a)]
}

export type Flight = { x: number; y: number; vx: number; vy: number; t: number; state: 'flying' | 'goal' | 'crash' | 'lost' }

/** From how far and which way the player pulled back (board units): the probe flies the opposite way. */
export function launch(level: Level, pullX: number, pullY: number): Flight {
  const length = Math.hypot(pullX, pullY) || 1
  const speed = (Math.min(length, MAX_PULL) / MAX_PULL) * MAX_SPEED
  return { x: level.start[0], y: level.start[1], vx: (-pullX / length) * speed, vy: (-pullY / length) * speed, t: 0, state: 'flying' }
}

/** Moves the probe on by a fixed small step, so a shot goes the same way on every device. */
export function advance(level: Level, f: Flight): Flight {
  if (f.state !== 'flying') return f
  let [ax, ay] = [0, 0]
  for (const planet of level.planets) {
    const [px, py] = placeAt(planet, f.t)
    const [dx, dy] = [px - f.x, py - f.y]
    const d2 = dx * dx + dy * dy
    const d = Math.sqrt(d2)
    if (d < planet.r + PROBE_R) return { ...f, state: 'crash' }
    const a = (G * planet.m) / d2
    ax += (a * dx) / d
    ay += (a * dy) / d
  }
  const vx = f.vx + ax * STEP
  const vy = f.vy + ay * STEP
  const next = { x: f.x + vx * STEP, y: f.y + vy * STEP, vx, vy, t: f.t + STEP }
  if (Math.hypot(next.x - level.goal[0], next.y - level.goal[1]) < GOAL_R) return { ...next, state: 'goal' }
  // It may leave the board and fall back in, within reason.
  const far = next.x < -400 || next.x > BOARD.w + 400 || next.y < -400 || next.y > BOARD.h + 400
  return { ...next, state: far || next.t > LIMIT_S ? 'lost' : 'flying' }
}
export const STEPS_PER_SECOND = 1 / STEP

export function fly(level: Level, pullX: number, pullY: number): Flight {
  let f = launch(level, pullX, pullY)
  while (f.state === 'flying') f = advance(level, f)
  return f
}

export const starsFor = (shots: number) => (shots <= 2 ? 3 : shots <= 5 ? 2 : 1)
