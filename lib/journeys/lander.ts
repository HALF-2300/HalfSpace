/**
 * Landing on an airless world: Newton's laws with a rocket that gets lighter as it burns fuel.
 * The craft is close to the Apollo lunar module near touchdown (about 7,000 kg, an engine of up to
 * 45 kN, exhaust speed 3,050 m/s). Checked against exact solutions in tests/lander.test.ts.
 */
export const DRY_KG = 6_800
export const EXHAUST_M_S = 3_050
/** A touchdown is safe below these speeds (m/s) and tilt (degrees). */
export const SAFE = { down: 3, side: 1.5, tilt: 12 }

export const GRAVITY = { moon: 1.62, mars: 3.71, earth: 9.81 } as const
export type WorldId = keyof typeof GRAVITY

export type Craft = { thrustN: number; fuelKg: number }
export type State = {
  t: number
  /** Metres from the landing site, and height. */
  x: number
  h: number
  vx: number
  /** Upwards is positive. */
  vy: number
  /** Degrees from upright; positive leans right. */
  tilt: number
  fuel: number
}
export type Controls = { throttle: number; turn: -1 | 0 | 1 }
export type Landing = 'flying' | 'safe' | 'hard' | 'crash'

const STEP = 1 / 60
export const START: Omit<State, 'fuel'> = { t: 0, x: -260, h: 400, vx: 14, vy: -18, tilt: 0 }

/** Moves the craft on by a sixtieth of a second. */
export function step(s: State, craft: Craft, gravity: number, controls: Controls): State {
  // Released, the craft levels itself, as a computer-assisted lander does.
  const target = controls.turn * 35
  const tilt = s.tilt + Math.max(-45 * STEP, Math.min(45 * STEP, target - s.tilt))
  const wanted = Math.max(0, Math.min(1, controls.throttle)) * craft.thrustN
  const burn = Math.min(s.fuel, (wanted / EXHAUST_M_S) * STEP)
  const force = (burn / STEP) * EXHAUST_M_S
  const push = force / (DRY_KG + s.fuel - burn / 2)
  const angle = (tilt * Math.PI) / 180
  const ax = push * Math.sin(angle)
  const ay = push * Math.cos(angle) - gravity
  return {
    t: s.t + STEP,
    x: s.x + s.vx * STEP + (ax * STEP * STEP) / 2,
    h: s.h + s.vy * STEP + (ay * STEP * STEP) / 2,
    vx: s.vx + ax * STEP,
    vy: s.vy + ay * STEP,
    tilt,
    fuel: s.fuel - burn,
  }
}

export function landing(s: State): Landing {
  if (s.h > 0) return 'flying'
  const [down, side, tilt] = [-s.vy, Math.abs(s.vx), Math.abs(s.tilt)]
  if (down <= SAFE.down && side <= SAFE.side && tilt <= SAFE.tilt) return 'safe'
  return down <= SAFE.down * 2 && side <= SAFE.side * 2.5 && tilt <= 25 ? 'hard' : 'crash'
}

// ------------------------------------------------------------------ planned descent

/** The design lab: falls freely from 1,000 m, then brakes at full power from the chosen height. */
export const PLAN_START = { h: 1_000, vy: -40, fuel: 600 }
/** Once slow enough, the plan comes down the rest of the way at this speed. */
const FINAL_M_S = 2

export type Plan = { burnHeight: number; thrustN: number }
export type PlanResult = {
  landing: Exclude<Landing, 'flying'>
  seconds: number
  touchdown: number
  fuelUsed: number
  ranDry: boolean
  /** Height over time, for the graph. */
  track: { t: number; h: number; v: number }[]
}

export function flyPlan(plan: Plan, gravity: number = GRAVITY.moon): PlanResult {
  const craft = { thrustN: plan.thrustN, fuelKg: PLAN_START.fuel }
  let s: State = { t: 0, x: 0, h: PLAN_START.h, vx: 0, vy: PLAN_START.vy, tilt: 0, fuel: PLAN_START.fuel }
  const track = [{ t: 0, h: s.h, v: -s.vy }]
  let braking = false
  let slow = false
  for (let i = 1; s.h > 0 && i < 60 * 900; i++) {
    braking ||= s.h <= plan.burnHeight
    slow ||= braking && s.vy >= -FINAL_M_S
    // Holding a steady speed takes just enough thrust to balance the weight.
    const hold = ((DRY_KG + s.fuel) * (gravity + (-FINAL_M_S - s.vy) * 2)) / plan.thrustN
    s = step(s, craft, gravity, { throttle: !braking ? 0 : slow ? hold : 1, turn: 0 })
    if (i % 15 === 0) track.push({ t: s.t, h: Math.max(0, s.h), v: -s.vy })
  }
  track.push({ t: s.t, h: 0, v: -s.vy })
  return { landing: landing({ ...s, h: 0 }) as PlanResult['landing'], seconds: s.t, touchdown: -s.vy, fuelUsed: PLAN_START.fuel - s.fuel, ranDry: s.fuel <= 0, track }
}

/** The lowest height (to 5 m) at which braking still ends in a safe landing: it uses the least fuel. */
export function bestPlan(thrustN: number, gravity: number = GRAVITY.moon): { burnHeight: number; fuelUsed: number } | null {
  for (let burnHeight = 50; burnHeight <= PLAN_START.h; burnHeight += 5) {
    const result = flyPlan({ burnHeight, thrustN }, gravity)
    if (result.landing === 'safe') return { burnHeight, fuelUsed: result.fuelUsed }
  }
  return null
}

// ------------------------------------------------------------------ dropping things

/** How long something takes to fall, and how fast it lands, with no air in the way. */
export const fall = (metres: number, gravity: number) => ({ seconds: Math.sqrt((2 * metres) / gravity), speed: Math.sqrt(2 * gravity * metres) })
