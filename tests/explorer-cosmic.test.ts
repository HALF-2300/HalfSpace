// Checks the frames and models of the explorer beyond the Solar System. Run: npm run test:explorer
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  ANDROMEDA_LY,
  cosmicToSolar,
  discOrientation,
  GALACTIC_CENTRE_LY,
  LEVEL_VIEWS,
  levelForDistance,
  LY_PER_PC,
  OBLIQUITY_J2000_DEG,
  raDecToWorld,
  SOLAR_TO_COSMIC,
  solarToCosmic,
  viewDirection,
  worldToLonLat,
} from '../lib/explorer/cosmic.ts'
import { OBLIQUITY_J2000_DEG as EPHEMERIS_OBLIQUITY, type Vec3 } from '../lib/explorer/ephemeris.ts'
import { buildDiscGalaxy, buildMilkyWay, KPC, R0 } from '../lib/explorer/milkyWayModel.ts'

const norm = (v: Vec3) => Math.hypot(...v)
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

test('constants duplicated to keep modules import-free agree', () => {
  const same = (x: number, y: number) => Math.abs(x - y) <= 1e-12 * Math.abs(y)
  assert.equal(OBLIQUITY_J2000_DEG, EPHEMERIS_OBLIQUITY)
  assert.ok(same(KPC, 1000 * LY_PER_PC))
  assert.ok(same(R0 * KPC, GALACTIC_CENTRE_LY))
})

test('the Galactic centre and pole land on the scene axes', () => {
  // Galactic centre (ICRS) towards +x; north Galactic pole straight up (+y in the scene).
  const centre = raDecToWorld(266.40499, -28.93617)
  assert.ok(centre[0] > 0.99999, `centre ${centre}`)
  const pole = raDecToWorld(192.85948, 27.12825)
  assert.ok(pole[1] > 0.99999, `pole ${pole}`)
})

test('the north ecliptic pole is at l = 96.38°, b = +29.81°', () => {
  // The Solar System scene's up axis is the ecliptic pole.
  const { l, b } = worldToLonLat(solarToCosmic([0, 1, 0]))
  assert.ok(Math.abs(l - 96.384) < 0.05, `l = ${l}`)
  assert.ok(Math.abs(b - 29.811) < 0.05, `b = ${b}`)
})

test('the Solar System → Galactic rotation is orthonormal and inverts', () => {
  const m = SOLAR_TO_COSMIC
  const cols: Vec3[] = [
    [m[0], m[3], m[6]],
    [m[1], m[4], m[7]],
    [m[2], m[5], m[8]],
  ]
  for (const c of cols) assert.ok(Math.abs(norm(c) - 1) < 1e-12)
  assert.ok(Math.abs(dot(cols[0], cols[1])) < 1e-12 && Math.abs(dot(cols[1], cols[2])) < 1e-12 && Math.abs(dot(cols[0], cols[2])) < 1e-12)
  const v: Vec3 = [0.3, -1.2, 2.5]
  const back = cosmicToSolar(solarToCosmic(v))
  assert.ok(norm([back[0] - v[0], back[1] - v[1], back[2] - v[2]]) < 1e-12)
})

test('Andromeda is 2.55 million light-years away, towards Andromeda', () => {
  assert.ok(Math.abs(norm(ANDROMEDA_LY) - 2_553_804) < 1)
  const { l, b } = worldToLonLat(ANDROMEDA_LY)
  // M31: l = 121.17°, b = −21.57° (2MASS / SIMBAD).
  assert.ok(Math.abs(l - 121.17) < 0.05 && Math.abs(b + 21.57) < 0.05, `l ${l}, b ${b}`)
})

test('level views and the distance → scale mapping are consistent', () => {
  for (const [level, view] of Object.entries(LEVEL_VIEWS)) {
    assert.equal(levelForDistance(view.distance), level)
    assert.ok(Math.abs(norm(viewDirection(view)) - 1) < 1e-12)
  }
})

test('the Milky Way model is deterministic and puts the Sun beside the Local Arm', () => {
  const a = buildMilkyWay(0.05)
  const b = buildMilkyWay(0.05)
  assert.deepEqual(Array.from(a.light.positions.slice(0, 30)), Array.from(b.light.positions.slice(0, 30)))
  assert.ok(a.light.count > 5_000 && a.dust.count > 500)
  // The Sun is at the origin; the Local Arm's centre line passes within about 1,500 ly of it.
  const local = a.armLines.filter((line) => line.id === 'local').flatMap((line) => line.points)
  const nearest = Math.min(...local.map((p) => norm(p)))
  assert.ok(nearest < 1_500, `nearest Local Arm point ${Math.round(nearest)} ly`)
  // Everything lies within the Galaxy (about 20 kpc of the centre).
  const centre: Vec3 = [GALACTIC_CENTRE_LY, 0, 0]
  for (let i = 0; i < a.light.count; i += 97) {
    const p: Vec3 = [a.light.positions[i * 3], a.light.positions[i * 3 + 1], a.light.positions[i * 3 + 2]]
    assert.ok(norm([p[0] - centre[0], p[1] - centre[1], p[2] - centre[2]]) < 20 * KPC)
  }
})

test('disc galaxies lie in the plane their orientation describes', () => {
  const { normal, major } = discOrientation(10.6846, 41.2692, 38, 77)
  assert.ok(Math.abs(norm(normal) - 1) < 1e-9 && Math.abs(norm(major) - 1) < 1e-9)
  assert.ok(Math.abs(dot(normal, major)) < 1e-9)
  const cloud = buildDiscGalaxy({ count: 2_000, radiusLy: 70_000, centre: [0, 0, 0], normal, major, arms: 2, seed: 1, bulge: 0 })
  // Disc particles stay thin compared with the disc's extent.
  let height = 0, extent = 0
  for (let i = 0; i < cloud.count; i++) {
    const p: Vec3 = [cloud.positions[i * 3], cloud.positions[i * 3 + 1], cloud.positions[i * 3 + 2]]
    height += Math.abs(dot(p, normal))
    extent += norm(p)
  }
  assert.ok(height / extent < 0.05, `thickness ratio ${(height / extent).toFixed(3)}`)
})
