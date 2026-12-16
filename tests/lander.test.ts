import assert from 'node:assert/strict'
import test from 'node:test'
import { bestPlan, DRY_KG, EXHAUST_M_S, fall, flyPlan, GRAVITY, landing, START, step, type Controls, type State } from '../lib/journeys/lander.ts'
import { JOURNEYS } from '../data/journeys/index.ts'
import { readProgress, withStep } from '../lib/journeys/progress.ts'

const near = (value: number, expected: number, relative: number, what = '') =>
  assert.ok(Math.abs(value - expected) <= Math.abs(expected) * relative, `${what} ${value} is not within ${relative * 100}% of ${expected}`)
const craft = { thrustN: 30_000, fuelKg: 600 }
const run = (s: State, gravity: number, seconds: number, controls: Controls) => {
  for (let i = 0; i < seconds * 60; i++) s = step(s, craft, gravity, controls)
  return s
}

test('free fall matches the exact solution', () => {
  const s = run({ ...START, h: 1000, vy: 0, vx: 5, x: 0, fuel: 600 }, GRAVITY.moon, 10, { throttle: 0, turn: 0 })
  near(s.h, 1000 - (1.62 * 100) / 2, 1e-9)
  near(s.vy, -16.2, 1e-9)
  near(s.x, 50, 1e-9)
})

test('the engine obeys the rocket equation', () => {
  const s = run({ ...START, h: 1e6, vy: 0, vx: 0, fuel: 600 }, 0, 40, { throttle: 1, turn: 0 })
  near(600 - s.fuel, (30_000 / EXHAUST_M_S) * 40, 1e-6, 'fuel')
  near(s.vy, EXHAUST_M_S * Math.log((DRY_KG + 600) / (DRY_KG + s.fuel)), 1e-5, 'speed gained')
})

test('no fuel, no push', () => {
  const s = run({ ...START, h: 1000, vy: 0, fuel: 0 }, GRAVITY.moon, 5, { throttle: 1, turn: 0 })
  near(s.vy, -8.1, 1e-9)
  assert.equal(s.fuel, 0)
})

test('touchdowns are judged by speed and tilt', () => {
  const at = (change: Partial<State>) => landing({ ...START, h: 0, vx: 0, vy: -1, tilt: 0, fuel: 1, ...change })
  assert.equal(at({}), 'safe')
  assert.equal(at({ h: 1 }), 'flying')
  assert.equal(at({ vy: -5 }), 'hard')
  assert.equal(at({ vy: -12 }), 'crash')
  assert.equal(at({ vx: 8 }), 'crash')
  assert.equal(at({ tilt: 40 }), 'crash')
})

test('the hand-flown landing can be won on the Moon with fuel to spare, by simple rules', () => {
  let s: State = { ...START, fuel: craft.fuelKg }
  while (s.h > 0 && s.t < 300) {
    // Lean against the sideways motion, and keep the descent in step with the height.
    const wantedSide = Math.max(-12, Math.min(12, -s.x / 12))
    const turn = s.vx > wantedSide + 0.4 ? -1 : s.vx < wantedSide - 0.4 ? 1 : 0
    const wantedDown = -Math.max(1.2, Math.min(18, s.h / 12))
    s = step(s, craft, GRAVITY.moon, { throttle: s.vy < wantedDown ? 1 : 0, turn: s.h > 25 ? turn : 0 })
  }
  assert.equal(landing(s), 'safe', JSON.stringify(s))
  assert.ok(s.fuel > 100, `fuel left ${s.fuel}`)
})

test('the same craft cannot hold itself up on Earth', () => {
  const s = run({ ...START, h: 5000, vy: 0, fuel: 600 }, GRAVITY.earth, 5, { throttle: 1, turn: 0 })
  assert.ok(s.vy < -20)
})

test('braking late saves fuel until it is too late; braking early runs the tank dry', () => {
  const best = bestPlan(30_000)!
  assert.ok(best.burnHeight > 450 && best.burnHeight < 700, String(best.burnHeight))
  assert.notEqual(flyPlan({ burnHeight: best.burnHeight - 40, thrustN: 30_000 }).landing, 'safe')
  const early = flyPlan({ burnHeight: best.burnHeight + 100, thrustN: 30_000 })
  assert.equal(early.landing, 'safe')
  assert.ok(early.fuelUsed > best.fuelUsed + 20)
  const veryEarly = flyPlan({ burnHeight: 1000, thrustN: 30_000 })
  assert.ok(veryEarly.ranDry && veryEarly.landing === 'crash')
  // A stronger engine can wait longer and needs less fuel.
  const strong = bestPlan(45_000)!
  assert.ok(strong.burnHeight < best.burnHeight && strong.fuelUsed < best.fuelUsed)
})

test('falling', () => {
  near(fall(10, 9.81).seconds, 1.428, 0.001)
  near(fall(10, 1.62).seconds, 3.514, 0.001)
  near(fall(10, 1.62).speed, 5.69, 0.001)
})

test('journeys: complete in both languages', () => {
  for (const journey of JOURNEYS) {
    const ids = journey.steps.map((s) => s.id)
    assert.equal(new Set(ids).size, ids.length)
    for (const s of journey.steps) {
      for (const lang of ['en', 'ar'] as const) {
        const text = s[lang]
        assert.ok(text.title && text.question && text.discover && text.understand.length && text.investigate.length, `${journey.slug} ${s.id} ${lang}`)
        if (lang === 'ar') assert.ok(/[؀-ۿ]/.test(text.title + text.discover))
      }
      assert.equal(s.en.understand.length, s.ar.understand.length)
      assert.equal(s.en.investigate.length, s.ar.investigate.length)
      if (s.predict) assert.ok(s.predict.en.options.length === s.predict.ar.options.length && s.predict.answer < s.predict.en.options.length)
      assert.ok(s.sources.every(([, url]) => url.startsWith('https://')))
    }
  }
})

test('progress survives damage and ignores unknown steps', () => {
  const steps = ['a', 'b', 'c']
  let saved = withStep({}, 'x', 'a')
  saved = withStep(withStep(saved, 'x', 'b'), 'x', 'a')
  assert.deepEqual(readProgress(JSON.stringify(saved), 'x', steps), ['a', 'b'])
  assert.deepEqual(readProgress(JSON.stringify(saved), 'y', steps), [])
  assert.deepEqual(readProgress('{"x":{"done":["zzz","c",4]}}', 'x', steps), ['c'])
  for (const bad of [null, 'x', '[]', '{"x":1}', '{"x":{"done":"a"}}']) assert.deepEqual(readProgress(bad, 'x', steps), [])
})
