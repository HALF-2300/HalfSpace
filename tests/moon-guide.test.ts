import assert from 'node:assert/strict'
import test from 'node:test'
import { moonGuide, zonedParts, zonedTime } from '../lib/sky/moonGuide.ts'

const MINUTE = 60_000
const closeClock = (time: number | null, zone: string, hhmm: string, minutes: number, what: string) => {
  assert.ok(time !== null, `${what} is missing`)
  const p = zonedParts(time, zone)
  const [h, m] = hhmm.split(':').map(Number)
  const got = p.hour * 60 + p.minute
  const want = h * 60 + m
  const delta = Math.min(Math.abs(got - want), 1440 - Math.abs(got - want))
  assert.ok(delta <= minutes, `${what} ${String(p.hour).padStart(2, '0')}:${String(p.minute).padStart(2, '0')} is not within ${minutes} min of ${hhmm}`)
}

test('Portland moonrise on 22 December 2026 matches USNO within a few minutes', () => {
  const zone = 'America/Los_Angeles'
  const now = zonedTime(2026, 12, 22, 12, 0, zone)
  const guide = moonGuide(now, { lat: 45.5152, lon: -122.6784 }, zone)
  assert.equal(guide.available, true)
  closeClock(guide.today!.rise, zone, '14:53', 4, 'Portland moonrise')
  closeClock(guide.today!.set, zone, '06:39', 4, 'Portland moonset')
  closeClock(guide.today!.sunset, zone, '16:31', 4, 'Portland sunset')
  assert.equal(guide.today!.daylightRise, true)
  assert.equal(guide.today!.eveningOpportunity, true)
})

test('the December 2026 full Moon falls on different local dates in Portland and Riyadh', () => {
  const portland = moonGuide(zonedTime(2026, 12, 22, 12, 0, 'America/Los_Angeles'), { lat: 45.5152, lon: -122.6784 }, 'America/Los_Angeles')
  const riyadh = moonGuide(zonedTime(2026, 12, 22, 12, 0, 'Asia/Riyadh'), { lat: 24.71, lon: 46.68 }, 'Asia/Riyadh')
  const portlandFull = zonedParts(portland.nextFullMoon!, 'America/Los_Angeles')
  const riyadhFull = zonedParts(riyadh.nextFullMoon!, 'Asia/Riyadh')
  assert.equal(portlandFull.day, 23)
  assert.equal(riyadhFull.day, 24)
  closeClock(portland.nextFullMoon, 'America/Los_Angeles', '17:28', 20, 'Portland full Moon')
  closeClock(riyadh.nextFullMoon, 'Asia/Riyadh', '04:28', 20, 'Riyadh full Moon')
})

test('Riyadh moonrise on 23 December 2026 matches USNO', () => {
  const zone = 'Asia/Riyadh'
  const guide = moonGuide(zonedTime(2026, 12, 23, 12, 0, zone), { lat: 24.71, lon: 46.68 }, zone)
  closeClock(guide.today!.rise, zone, '16:25', 4, 'Riyadh moonrise')
  closeClock(guide.today!.sunset, zone, '17:10', 4, 'Riyadh sunset')
})

test('London moonrise on 22 December 2026 matches USNO', () => {
  const zone = 'Europe/London'
  const guide = moonGuide(zonedTime(2026, 12, 22, 12, 0, zone), { lat: 51.51, lon: -0.13 }, zone)
  closeClock(guide.today!.rise, zone, '13:49', 4, 'London moonrise')
  closeClock(guide.today!.set, zone, '06:36', 4, 'London moonset')
})

test('daylight saving in Portland: 7 March rise matches USNO, 8 March has no moonrise and DST sunset', () => {
  const zone = 'America/Los_Angeles'
  const before = moonGuide(zonedTime(2026, 3, 7, 12, 0, zone), { lat: 45.5152, lon: -122.6784 }, zone)
  closeClock(before.today!.rise, zone, '23:16', 4, 'Portland moonrise 7 March')
  const after = moonGuide(zonedTime(2026, 3, 8, 12, 0, zone), { lat: 45.5152, lon: -122.6784 }, zone)
  assert.equal(after.today!.rise, null)
  closeClock(after.today!.set, zone, '09:25', 5, 'DST moonset')
  closeClock(after.today!.sunset, zone, '19:07', 5, 'DST sunset')
})

test('Oslo moonrise on 21 June 2026 matches USNO, and Tromsø still reports a rise in midnight sun', () => {
  const zone = 'Europe/Oslo'
  const oslo = moonGuide(zonedTime(2026, 6, 21, 12, 0, zone), { lat: 59.91, lon: 10.75 }, zone)
  closeClock(oslo.today!.rise, zone, '12:54', 6, 'Oslo moonrise')
  const tromso = moonGuide(zonedTime(2026, 6, 21, 12, 0, zone), { lat: 69.65, lon: 18.96 }, zone)
  assert.ok(tromso.today!.rise)
  assert.equal(tromso.today!.sunset, null)
})

test('Reykjavik on 22 December 2026 has no moonrise because the Moon stays up', () => {
  const zone = 'Atlantic/Reykjavik'
  const guide = moonGuide(zonedTime(2026, 12, 22, 12, 0, zone), { lat: 64.15, lon: -21.94 }, zone)
  assert.equal(guide.today!.rise, null)
  assert.equal(guide.today!.set, null)
  assert.equal(guide.today!.alwaysUp, true)
})

test('a missing place is labelled unavailable rather than invented', () => {
  const guide = moonGuide(Date.now(), { lat: Number.NaN, lon: 0 }, 'UTC')
  assert.equal(guide.available, false)
  assert.equal(guide.today, null)
})

test('midnight belongs to the local civil day', () => {
  const zone = 'America/Los_Angeles'
  const midnight = zonedTime(2026, 12, 23, 0, 0, zone)
  const p = zonedParts(midnight, zone)
  assert.deepEqual([p.year, p.month, p.day, p.hour, p.minute], [2026, 12, 23, 0, 0])
})
