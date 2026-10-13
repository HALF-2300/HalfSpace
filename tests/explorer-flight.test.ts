// Run: npm run test:explorer
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { easeInOut, flightDuration, zoomPath } from '../lib/explorer/flight.ts'

const near = (a: number, b: number, rel = 1e-6) => Math.abs(a - b) <= rel * Math.max(1, Math.abs(b))

test('path starts and ends at the requested states', () => {
  for (const [u1, w0, w1] of [
    [384_400, 25_000, 6_000], // Earth -> Moon
    [225e6, 25_000, 12_000], // Earth -> Mars
    [900e6, 12_000, 260_000], // Mars -> Jupiter
    [3, 10, 10],
  ]) {
    const path = zoomPath(u1, w0, w1)
    const start = path.at(0)
    const end = path.at(path.length)
    assert.ok(near(start.u, 0) && near(start.w, w0), `start for ${u1}`)
    assert.ok(near(end.u, u1, 1e-6), `end u for ${u1}: ${end.u}`)
    assert.ok(near(end.w, w1, 1e-6), `end w for ${u1}: ${end.w}`)
  }
})

test('the camera pulls back while travelling far', () => {
  const path = zoomPath(225e6, 25_000, 12_000)
  const mid = path.at(path.length / 2)
  assert.ok(mid.w > 1e7, `mid-flight distance ${mid.w}`)
  // Progress is monotonic.
  let last = -1
  for (let i = 0; i <= 100; i++) {
    const { u } = path.at((path.length * i) / 100)
    assert.ok(u >= last - 1e-6)
    last = u
  }
})

test('pure zoom without travel', () => {
  const path = zoomPath(0, 1000, 10)
  assert.ok(near(path.at(path.length).w, 10))
  assert.ok(near(path.at(0).w, 1000))
})

test('durations and easing stay in range', () => {
  assert.equal(flightDuration(zoomPath(900e6, 12_000, 260_000)), 8)
  assert.equal(flightDuration(zoomPath(1, 10, 10.01)), 1.6)
  assert.equal(flightDuration(zoomPath(900e6, 12_000, 260_000), true), 0)
  assert.equal(easeInOut(0), 0)
  assert.equal(easeInOut(1), 1)
  assert.ok(near(easeInOut(0.5), 0.5))
})
