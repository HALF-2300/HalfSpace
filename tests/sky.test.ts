import assert from 'node:assert/strict'
import test from 'node:test'
import { bodyHorizontal, DAY, ecliptic, equatorial, moonPhaseName, moonState, planNight, signed, toHorizontal } from '../lib/sky/astro.ts'
import { calendar, ECLIPSES, elongations, moonPhases, oppositions, seasons, SHOWERS, showerPeaks } from '../lib/sky/events.ts'

const utc = (text: string) => Date.parse(`${text}Z`)
const MINUTE = 60_000
const close = (value: number, expected: number, tolerance: number, what = '') =>
  assert.ok(Math.abs(value - expected) <= tolerance, `${what} ${value} is not within ${tolerance} of ${expected}`)
const closeTime = (value: number, text: string, minutes: number) =>
  assert.ok(Math.abs(value - utc(text)) <= minutes * MINUTE, `${new Date(value).toISOString()} is not within ${minutes} min of ${text}`)
const year = (y: number): [number, number] => [Date.UTC(y, 0, 1), Date.UTC(y + 1, 0, 1)]

test('seasons match published times', () => {
  const [march, june, september, december] = seasons(...year(2025)).map((s) => s.time)
  closeTime(march, '2025-03-20T09:01', 20)
  closeTime(june, '2025-06-21T02:42', 20)
  closeTime(september, '2025-09-22T18:19', 20)
  closeTime(december, '2025-12-21T15:03', 20)
})

test('Moon phases match published times', () => {
  closeTime(moonPhases(180, ...year(2025))[0], '2025-01-13T22:27', 15)
  closeTime(moonPhases(0, ...year(2025))[0], '2025-01-29T12:36', 15)
  assert.equal(moonPhases(180, ...year(2027)).length, 12)
  assert.equal(moonPhaseName(moonState(utc('2025-01-13T22:27')).elongation), 'Full Moon')
  assert.equal(moonPhaseName(45), 'Waxing crescent')
  assert.equal(moonPhaseName(359), 'New Moon')
})

test('oppositions and elongations match published dates', () => {
  const found = oppositions(...year(2025))
  const date = (planet: string) => new Date(found.find((o) => o.planet === planet)!.time).toISOString().slice(0, 10)
  assert.equal(date('mars'), '2025-01-16')
  assert.equal(date('saturn'), '2025-09-21')
  assert.equal(date('uranus'), '2025-11-21')
  assert.equal(new Date(oppositions(...year(2026)).find((o) => o.planet === 'jupiter')!.time).toISOString().slice(0, 10), '2026-01-10')
  const venus = elongations(...year(2025)).filter((e) => e.planet === 'venus')
  assert.deepEqual(venus.map((e) => [new Date(e.time).toISOString().slice(0, 10), Math.round(e.degrees), e.evening]), [['2025-01-10', 47, true], ['2025-06-01', 46, false]])
})

test('meteor showers peak on their known nights', () => {
  const peak = (slug: string, y: number) => showerPeaks(SHOWERS.find((s) => s.slug === slug)!, ...year(y))
  closeTime(peak('perseids', 2025)[0], '2025-08-12T20:00', 180)
  closeTime(peak('geminids', 2025)[0], '2025-12-14T08:00', 180)
  closeTime(peak('quadrantids', 2025)[0], '2025-01-03T15:00', 180)
  for (const shower of SHOWERS) assert.equal(peak(shower.slug, 2027).length, 1, shower.slug)
})

test('every listed eclipse happens at a new or full Moon with the Moon near Earth’s orbital plane', () => {
  for (const e of ECLIPSES) {
    const angle = signed(ecliptic('moon', e.time).lon - ecliptic('sun', e.time).lon - (e.body === 'solar' ? 0 : 180))
    close(angle, 0, 0.35, `${e.slug} alignment`)
    const limit = e.type === 'penumbral' ? 1.6 : e.body === 'lunar' ? 1.05 : 1.05
    close(ecliptic('moon', e.time).lat, 0, limit, `${e.slug} latitude`)
  }
  // And none in the covered years is missing, apart from the one of 18 July 2027, which is too slight to see.
  const missing = []
  for (const body of ['solar', 'lunar'] as const) {
    for (const t of moonPhases(body === 'solar' ? 0 : 180, Date.UTC(2026, 11, 16), Date.UTC(2029, 0, 1))) {
      if (Math.abs(ecliptic('moon', t).lat) < 1.4 && !ECLIPSES.some((e) => e.body === body && Math.abs(e.time - t) < DAY)) missing.push(new Date(t).toISOString().slice(0, 10))
    }
  }
  assert.deepEqual(missing.filter((d) => d !== '2027-07-18'), [])
})

test('positions in the sky', () => {
  // Polaris stands at the observer's latitude, due north.
  const polaris = toHorizontal(37.95, 89.26, utc('2026-06-01T22:00'), { lat: 51.5, lon: 0 })
  close(polaris.alt, 51.5, 0.9)
  assert.ok(Math.abs(signed(polaris.az)) < 1.5)
  // The Sun is overhead near the subsolar point at the equinox.
  assert.ok(bodyHorizontal('sun', utc('2025-03-20T12:07'), { lat: 0, lon: 0 }).alt > 89)
  close(equatorial('sun', utc('2025-06-21T02:42')).dec, 23.44, 0.02)
})

test('rise, set and darkness for London on 1 January 2025', () => {
  const night = planNight(utc('2025-01-01T20:00'), { lat: 51.5074, lon: -0.1278 })
  closeTime(night.sunset!, '2025-01-01T16:02', 3)
  closeTime(night.sunrise!, '2025-01-02T08:06', 3)
  const venus = night.sightings.find((s) => s.body === 'venus')!
  assert.ok(venus.visible && venus.az > 180 && venus.az < 270, 'Venus was bright in the south-west that evening')
  assert.ok(!night.sightings.find((s) => s.body === 'mercury')!.best || night.sightings.find((s) => s.body === 'mercury')!.az < 180)
})

test('nights at the edges: midnight Sun, polar night, date line', () => {
  const tromso = { lat: 69.65, lon: 18.96 }
  const summer = planNight(utc('2026-06-21T12:00'), tromso)
  assert.deepEqual([summer.sunset, summer.sunrise, summer.darkFrom], [null, null, null])
  assert.ok(summer.sightings.filter((s) => s.body !== 'moon').every((s) => !s.visible))
  assert.equal(planNight(utc('2026-12-21T12:00'), tromso).sunset, null)
  for (const lon of [-179, 179]) {
    const now = utc('2026-12-16T05:00')
    const night = planNight(now, { lat: -18, lon })
    assert.ok(night.sunset! < night.sunrise! && night.sunrise! > now, `night at ${lon}`)
  }
  // At 2 am it is still tonight; at 9 am it is the coming night.
  const place = { lat: 40, lon: 0 }
  assert.ok(planNight(utc('2026-03-10T02:00'), place).sunset! < utc('2026-03-10T02:00'))
  assert.ok(planNight(utc('2026-03-10T09:00'), place).sunset! > utc('2026-03-10T09:00'))
})

test('the calendar is in order and has the expected content', () => {
  const events = calendar(...year(2027))
  assert.ok(events.every((e, i) => !i || e.time >= events[i - 1].time))
  assert.equal(events.filter((e) => e.kind === 'season').length, 4)
  assert.equal(events.filter((e) => e.kind === 'eclipse').length, 4)
  assert.equal(events.filter((e) => e.kind === 'meteors').length, 9)
  assert.ok(events.every((e) => e.title && e.detail && !/undefined|NaN/.test(e.detail)))
})
