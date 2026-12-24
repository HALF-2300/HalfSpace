import assert from 'node:assert/strict'
import test from 'node:test'
import { toHorizontal } from '../lib/sky/astro.ts'
import { halfSky } from '../lib/sky/halfSky.ts'
import { formatLookback, lightArrivingNow, lightSecondsFromKm } from '../lib/sky/lightNow.ts'
import { NAMED_STARS } from '../lib/sky/namedStars.ts'

const utc = (text: string) => Date.parse(`${text}Z`)
const close = (value: number, expected: number, tolerance: number, what = '') =>
  assert.ok(Math.abs(value - expected) <= tolerance, `${what} ${value} is not within ${tolerance} of ${expected}`)

test('Polaris sits near the latitude of a northern city', () => {
  const polaris = NAMED_STARS.find((star) => star.id === 'polaris')!
  const london = toHorizontal(polaris.ra, polaris.dec, utc('2026-12-23T22:00:00'), { lat: 51.51, lon: -0.13 })
  close(london.alt, 51.5, 1.2, 'Polaris altitude')
  assert.ok(london.alt > 0)
})

test('every tracked object is in exactly one half of the sky', () => {
  const sky = halfSky(utc('2026-12-23T22:00:00'), { lat: 51.51, lon: -0.13 })
  assert.equal(sky.above.length + sky.below.length, sky.all.length)
  assert.ok(sky.above.length > 0)
  assert.ok(sky.below.length > 0)
  for (const item of sky.all) assert.equal(item.above, item.alt > 0)
})

test('the two halves of Earth do not share the same sky', () => {
  const time = utc('2026-12-23T12:00:00')
  const london = halfSky(time, { lat: 51.51, lon: -0.13 })
  const sydney = halfSky(time, { lat: -33.87, lon: 151.21 })
  const londonAbove = new Set(london.above.map((item) => item.id))
  const sydneyAbove = new Set(sydney.above.map((item) => item.id))
  const onlyLondon = [...londonAbove].filter((id) => !sydneyAbove.has(id))
  const onlySydney = [...sydneyAbove].filter((id) => !londonAbove.has(id))
  assert.ok(onlyLondon.length + onlySydney.length > 0)
})

test('sunlight and moonlight ages match the usual lookback times', () => {
  const light = lightArrivingNow(utc('2026-06-21T12:00:00'))
  const moon = light.find((item) => item.id === 'moon')!
  const sun = light.find((item) => item.id === 'sun')!
  close(moon.seconds, 1.28, 0.2, 'Moon light time')
  close(sun.seconds / 60, 8.3, 0.3, 'Sun light time in minutes')
  assert.ok(lightSecondsFromKm(299_792.458) === 1)
})

test('lookback labels stay readable from seconds to millions of years', () => {
  assert.match(formatLookback(1.28), /1\.28 seconds/)
  assert.match(formatLookback(8.3 * 60), /8 min/)
  assert.match(formatLookback(8.6 * 365.25 * 86_400), /8\.6 years/)
  assert.match(formatLookback(2_537_000 * 365.25 * 86_400), /2\.54 million years/)
})
