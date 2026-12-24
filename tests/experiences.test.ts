import assert from 'node:assert/strict'
import test from 'node:test'
import { C_KM_S, distanceFromEcho, EARTH_MOON_LIGHT_S, MOON_KM, roundTripSeconds, scoreEcho } from '../lib/play/echo.ts'
import { collect, drive, nextDay, startRover } from '../lib/play/marsDrive.ts'
import { EMPTY, readPassport, withStamp, withVisit } from '../lib/play/passport.ts'
import { colonyDay, decodePlanet, DEFAULT_PLANET, encodePlanet, equilibriumK, escapeSpeed, gravity, judge, startColony, yearDays } from '../lib/play/planetForge.ts'
import { altitude, apsides, DEFAULT_DESIGN, deltaV, EARTH, flyUntil, PRESETS, startFlight, step } from '../lib/play/rocket.ts'
import { completeModule, MODULES, readStation } from '../lib/play/station.ts'
import { hitTarget } from '../lib/play/telescope.ts'

const near = (value: number, expected: number, relative: number, what = '') =>
  assert.ok(Math.abs(value - expected) <= Math.abs(expected) * relative + 1e-9, `${what} ${value} is not within ${relative * 100}% of ${expected}`)

test('a Moon echo matches the speed of light', () => {
  near(roundTripSeconds(MOON_KM), EARTH_MOON_LIGHT_S, 1e-12)
  near(EARTH_MOON_LIGHT_S, 2.564, 0.002)
  near(distanceFromEcho(EARTH_MOON_LIGHT_S), MOON_KM, 1e-12)
  assert.equal(scoreEcho(MOON_KM, MOON_KM), 3)
  assert.equal(scoreEcho(MOON_KM * 1.5, MOON_KM), 0)
  near(C_KM_S, 299_792.458, 0)
})

test('Earth gravity and escape speed match the usual values', () => {
  near(gravity(DEFAULT_PLANET), 9.81, 0.02, 'g')
  near(escapeSpeed(DEFAULT_PLANET), 11_186, 0.01, 'escape')
  near(yearDays(DEFAULT_PLANET), 365.256, 1e-9)
  near(equilibriumK({ ...DEFAULT_PLANET, albedo: 0.3 }), 255, 0.03, 'Teq')
  assert.equal(judge(DEFAULT_PLANET).habitable, true)
  assert.equal(judge({ ...DEFAULT_PLANET, distanceAu: 0.4 }).habitable, false)
})

test('planet share links round-trip, and damaged ones are ignored', () => {
  const world = { ...DEFAULT_PLANET, name: 'Kepler-test', massEarth: 1.4 }
  assert.deepEqual(decodePlanet(encodePlanet(world)), world)
  assert.equal(decodePlanet('not-a-world'), null)
})

test('a colony grows on a habitable world and shrinks when stores run out', () => {
  let colony = startColony()
  const good = judge(DEFAULT_PLANET)
  for (let i = 0; i < 8; i++) colony = colonyDay(colony, good, { farms: 3, plants: 3, panels: 3 })
  assert.ok(colony.people > 12)
  let poor = startColony()
  for (let i = 0; i < 6; i++) poor = colonyDay(poor, good, { farms: 0, plants: 0, panels: 0 })
  assert.ok(poor.people < 12)
})

test('the rocket equation and a free coast behave', () => {
  assert.ok(deltaV(DEFAULT_DESIGN) > 9_000)
  assert.ok(deltaV(PRESETS[2].design) < 7_500)
  let f = startFlight(DEFAULT_DESIGN)
  f = { ...f, status: 'flying', y: EARTH.radius + 200_000, vx: 0, vy: 0 }
  f = step(DEFAULT_DESIGN, f, 1, { throttle: 0, pitch: 90 })
  assert.ok(altitude(f) < 200_000)
})

test('a flown default rocket can reach orbit, and a weak one cannot', () => {
  const good = flyUntil(DEFAULT_DESIGN, 900)
  assert.equal(good.status, 'orbit', `default ended as ${good.status} at ${Math.round(altitude(good) / 1000)} km`)
  const ends = apsides(good)
  assert.ok(ends && ends.peri >= 150_000)
  const weak = flyUntil(PRESETS[2].design, 900)
  assert.notEqual(weak.status, 'orbit')
})

test('holding the pad does nothing, and diving into Earth crashes', () => {
  const pad = step(DEFAULT_DESIGN, startFlight(DEFAULT_DESIGN), 1, { throttle: 0, pitch: 90 })
  assert.equal(pad.status, 'pad')
  let f = startFlight(DEFAULT_DESIGN)
  f = { ...f, status: 'flying', y: EARTH.radius + 800, vy: -400 }
  for (let i = 0; i < 40; i++) f = step(DEFAULT_DESIGN, f, 0.1, { throttle: 0, pitch: 90 })
  assert.equal(f.status, 'crash')
})

test('the Mars rover can collect three sites, and a flat battery strands it', () => {
  let rover = startRover()
  rover = { ...rover, x: 260, y: 90 }
  rover = collect(rover)
  rover = { ...rover, x: 390, y: 200 }
  rover = collect(rover)
  rover = { ...rover, x: 180, y: 300 }
  rover = collect(rover)
  assert.equal(rover.status, 'won')
  assert.equal(rover.samples.length, 3)
  let stuck = { ...startRover(), battery: 0.2 }
  stuck = drive(stuck, 0, 1, 1)
  assert.equal(stuck.status, 'stranded')
  stuck = nextDay(stuck)
  assert.equal(stuck.status, 'driving')
  assert.ok(stuck.battery > 10)
})

test('station progress ignores unknown rooms and damaged storage', () => {
  let save = readStation(null)
  save = completeModule(save, 'cupola')
  save = completeModule(save, 'cupola')
  assert.deepEqual(save.done, ['cupola'])
  assert.equal(readStation('{"done":["nope", "lab"]}').done[0], 'lab')
  assert.equal(MODULES.length, 6)
})

test('passport stamps and visits survive a round trip', () => {
  let passport = readPassport(null)
  passport = withStamp(passport, 'rocket', 'orbit')
  passport = withVisit(passport, '/play/rocket')
  const again = readPassport(JSON.stringify(passport))
  assert.equal(again.stamps[0].id, 'rocket')
  assert.equal(again.visits[0].href, '/play/rocket')
  assert.deepEqual(readPassport('[]'), { ...EMPTY, stamps: [], visits: [] })
})

test('the telescope counts a close aim as a hit', () => {
  assert.equal(hitTarget(180, 30, 181, 30.5, 40), true)
  assert.equal(hitTarget(180, 30, 40, 10, 40), false)
})

test('starlight: laboratory lines, redshift and Hubble distance', async () => {
  const s = await import('../lib/play/spectrum.ts')
  near(s.linesOf('H')[3], 656.3, 1e-9, 'H-alpha')
  near(s.linesOf('Na')[0], 589.0, 1e-9, 'sodium D2')
  for (const element of s.ELEMENTS) assert.ok(element.lines.every((nm) => nm >= s.VISIBLE[0] && nm <= s.VISIBLE[1]), element.id)
  near(s.shifted(656.3, 0.05), 689.115, 1e-9)
  near(s.velocityKmS(0.023), 6895, 0.001, 'Coma speed')
  near(s.distanceMly(0.023), 321, 0.01, 'Coma distance')
  for (const level of s.LEVELS) {
    const lines = s.observed(level)
    assert.ok(lines.every((nm) => nm > s.VISIBLE[0] && nm < s.VISIBLE[1]), `${level.id} has a line off the strip`)
    assert.equal(s.judge(level, level.elements, level.z).stars, 3, level.id)
    assert.ok(s.judge(level, [], level.z).stars < 2, `${level.id} is solved with nothing chosen`)
    assert.ok(s.judge(level, level.elements, level.z + 0.01).stars < 2, `${level.id} ignores the shift`)
    // No other set of elements explains the same lines.
    const others = s.ELEMENTS.filter((element) => !level.elements.includes(element.id))
    for (const other of others) assert.ok(s.judge(level, [...level.elements, other.id], level.z).stars < 3)
  }
  assert.match(s.colorOf(650), /^rgb\(255,0,0\)$/)
  assert.equal(readPassport(JSON.stringify(withStamp(readPassport(null), 'spectrum', '5 / 5'))).stamps[0].id, 'spectrum')
})
