import assert from 'node:assert/strict'
import test from 'node:test'
import { circular, EARTH, escape, fly, GEO, hohmann, LOW, MU, period, SIDEREAL_DAY, transfer } from '../lib/journeys/orbits.ts'

const near = (value: number, expected: number, relative: number, what = '') =>
  assert.ok(Math.abs(value - expected) <= Math.abs(expected) * relative, `${what} ${value} is not within ${relative * 100}% of ${expected}`)

test('published speeds and periods', () => {
  near(circular(400), 7.67, 0.001, 'station speed')
  near(period(400) / 60, 92.6, 0.002, 'station period')
  near(escape(0), 11.18, 0.001, 'escape from the surface')
  near(circular(GEO), 3.075, 0.001, 'geostationary speed')
  near(period(GEO), SIDEREAL_DAY, 1e-4, 'geostationary period')
  near(period(20_180) / 3600, 11.97, 0.002, 'GPS period')
})

test('a circular throw stays circular and takes the exact time', () => {
  const f = fly(LOW, circular(LOW))
  assert.equal(f.end, 'orbit')
  near(f.seconds, period(LOW), 1e-4)
  near(f.highest, LOW, 0.001)
  near(f.lowest, LOW, 0.001)
})

test('ellipses match Kepler', () => {
  for (const speed of [8, 9, 10, 10.6]) {
    const r = EARTH + LOW
    const a = 1 / (2 / r - speed ** 2 / MU)
    const f = fly(LOW, speed)
    assert.equal(f.end, 'orbit')
    near(f.highest + EARTH, 2 * a - r, 0.001, `far side at ${speed}`)
    near(f.seconds, 2 * Math.PI * Math.sqrt(a ** 3 / MU), 0.001, `period at ${speed}`)
  }
})

test('slow throws fall, fast ones leave', () => {
  assert.equal(fly(LOW, 5).end, 'ground')
  // The slowest orbit that just misses the ground on the far side.
  const r = EARTH + LOW
  const grazing = Math.sqrt(MU * (2 / r - 2 / (r + EARTH)))
  assert.equal(fly(LOW, grazing - 0.02).end, 'ground')
  assert.equal(fly(LOW, grazing + 0.02).end, 'orbit')
  assert.equal(fly(LOW, escape(LOW) - 0.02).end, 'orbit')
  assert.equal(fly(LOW, escape(LOW) + 0.01).end, 'escape')
  const landed = fly(LOW, 3).track.at(-1)!
  near(Math.hypot(landed.x, landed.y), EARTH, 0.002, 'it stops at the surface')
})

test('the trip quoted in the text', () => {
  const [a, b] = hohmann()
  near(a, 2.397, 0.001)
  near(b, 1.457, 0.001)
  const plan = transfer(a, b)
  assert.equal(plan.result, 'done')
  near(plan.low, GEO, 0.001)
  near(plan.high, GEO, 0.001)
  near(plan.coast / 3600, 5.29, 0.002)
})

test('the challenge can be won with the sliders, and each mistake is named', () => {
  let wins = 0
  for (let first = 100; first <= 3500; first += 10) for (let second = 100; second <= 2500; second += 10) if (transfer(first / 1000, second / 1000).result === 'done') wins++
  assert.ok(wins >= 4 && wins < 60, `${wins} winning settings`)
  assert.equal(transfer(1.5, 0.5).result, 'short')
  assert.equal(transfer(2.7, 1).result, 'past')
  assert.equal(transfer(2.4, 0.5).result, 'oval')
  assert.equal(transfer(3.4, 1).result, 'lost')
})
