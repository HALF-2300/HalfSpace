import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import test from 'node:test'
import { dayInEarthDays, fallSeconds, findWorld, fullMoons, jumpHeight, localClock, scaleReading, sunAt, sunDegrees, sunlight, WORLDS } from '../lib/science/worlds.ts'

const near = (value: number, expected: number, relative: number, what = '') =>
  assert.ok(Math.abs(value - expected) <= Math.abs(expected) * relative, `${what} ${value} is not within ${relative * 100}% of ${expected}`)
const w = (id: string) => findWorld(id)!

test('the table of worlds matches the usual reference values', () => {
  assert.equal(WORLDS.length, 8)
  near(w('mars').solarDayHours, 24 + 39.6 / 60, 0.001, 'a sol')
  near(dayInEarthDays(w('mercury')), 176, 0.01, 'Mercury day')
  near(dayInEarthDays(w('moon')), 29.53, 0.001, 'lunar day')
  near(dayInEarthDays(w('pluto')), 6.39, 0.01, 'Pluto day')
  near(w('moon').gravity / w('earth').gravity, 1 / 6, 0.02, 'Moon gravity')
  near(w('mars').gravity / w('earth').gravity, 0.38, 0.02, 'Mars gravity')
  assert.deepEqual(WORLDS.filter((world) => world.retrograde).map((world) => world.id), ['venus', 'pluto'])
  for (const world of WORLDS) {
    assert.ok(world.tempC[0] <= world.tempC[1] && world.tempC[0] > -273.15, world.id)
    assert.ok(existsSync(new URL(`../app${world.href}/page.tsx`, import.meta.url)), `${world.href} has no page`)
  }
})

test('the Sun shrinks with distance and its light with distance squared', () => {
  near(sunDegrees(w('earth')), 0.533, 1e-9)
  near(sunDegrees(w('mercury')), 1.38, 0.01)
  near(sunDegrees(w('mars')), 0.35, 0.01)
  near(sunlight(w('mars')), 0.43, 0.01)
  near(sunlight(w('jupiter')), 1 / 27, 0.01)
  near(fullMoons(w('pluto')), 256, 0.01, 'noon on Pluto in full Moons')
})

test('weight, jumping and falling follow gravity', () => {
  near(scaleReading(w('moon'), 60), 9.9, 0.01)
  near(jumpHeight(w('moon')), 3.03, 0.01)
  near(jumpHeight(w('earth')), 0.5, 1e-9)
  near(fallSeconds(w('earth')), 0.4515, 0.001)
  assert.ok(fallSeconds(w('pluto')) > fallSeconds(w('moon')))
})

test('the Sun rises in the east, or in the west on a world that spins backwards', () => {
  const mars = sunAt(w('mars'), 0.01)
  const venus = sunAt(w('venus'), 0.01)
  assert.ok(mars.up && mars.across < 0.1)
  assert.ok(venus.up && venus.across > 0.9)
  near(sunAt(w('earth'), 0.25).altitude, 1, 1e-9)
  assert.equal(sunAt(w('earth'), 0.75).up, false)
  assert.equal(localClock(0), '06:00')
  assert.equal(localClock(0.25), '12:00')
  assert.equal(localClock(0.75), '00:00')
})
