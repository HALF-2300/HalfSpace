// Checks the explorer's positions against JPL Horizons (geometric state vectors, ecliptic J2000,
// 2026-10-12 00:00 TT). Run: npm run test:explorer
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  angleAt,
  bodyBasis,
  galileanMoons,
  heliocentricPositions,
  julianDateTT,
  moonGeocentric,
  moonPhase,
  skyDirection,
  toWorld,
  type Vec3,
} from '../lib/explorer/ephemeris.ts'

const JD = 2461325.5 // 2026-10-12 00:00 TT

// JPL Horizons, https://ssd.jpl.nasa.gov/horizons/ (VECTORS, REF_PLANE=ECLIPTIC, km)
const HORIZONS = {
  earthFromSun: [1.417680100979472e8, 4.692595483559898e7, -3.327865609668195e3],
  marsFromSun: [-3.095266496072217e6, 2.350347253971226e8, 5.001362924055591e6],
  jupiterFromSun: [-5.316059502910764e8, 5.902900713106281e8, 9.44190313692987e6],
  moonFromEarth: [-3.237902296815247e5, -2.200645837646039e5, -3.188908049237101e4],
  marsFromEarth: [-1.448632765940194e8, 1.881087705615236e8, 5.004690789665252e6],
  jupiterFromEarth: [-6.733739603890235e8, 5.433641164750291e8, 9.445231002539515e6],
  mercuryFromSun: [3.19911674948646e7, -5.658860778977755e7, -7.558767672021024e6],
  venusFromSun: [1.064337364001798e8, 2.066127262744038e7, -5.857156751883275e6],
  saturnFromSun: [1.382890600600107e9, 2.732839938458992e8, -5.980702730152332e7],
  uranusFromSun: [1.330208984473605e9, 2.58599778646946e9, -7.643524367623448e6],
  neptuneFromSun: [4.4633521604053e9, 2.116543474623171e8, -1.072153179652391e8],
} satisfies Record<string, Vec3>

const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const norm = (v: Vec3) => Math.hypot(...v)

/** Asserts direction (degrees) and length (fraction) agree with the reference. */
function close(actual: Vec3, expected: Vec3, maxDeg: number, maxFraction: number, label: string) {
  const deg = angleAt([0, 0, 0], actual, expected)
  const fraction = Math.abs(norm(actual) - norm(expected)) / norm(expected)
  assert.ok(deg <= maxDeg, `${label}: direction off by ${deg.toFixed(4)}° (limit ${maxDeg}°)`)
  assert.ok(fraction <= maxFraction, `${label}: distance off by ${(fraction * 100).toFixed(3)}% (limit ${maxFraction * 100}%)`)
}

test('Julian date of a known instant', () => {
  // 2000-01-01 12:00 UTC is JD 2451545.0 UTC; TT is 69.184 s later on the TT scale used here.
  assert.ok(Math.abs(julianDateTT(Date.UTC(2000, 0, 1, 12)) - (2451545.0 + 69.184 / 86400)) < 1e-9)
})

test('planet positions match JPL Horizons', () => {
  const p = heliocentricPositions(JD)
  close(p.earth, HORIZONS.earthFromSun, 0.02, 0.0005, 'Earth from Sun')
  close(p.mars, HORIZONS.marsFromSun, 0.05, 0.001, 'Mars from Sun')
  close(p.jupiter, HORIZONS.jupiterFromSun, 0.1, 0.001, 'Jupiter from Sun')
  close(sub(p.mars, p.earth), HORIZONS.marsFromEarth, 0.1, 0.002, 'Mars from Earth')
  close(sub(p.jupiter, p.earth), HORIZONS.jupiterFromEarth, 0.1, 0.002, 'Jupiter from Earth')
  // JPL quotes the Table 1 elements as good to about 15–600″ in longitude, depending on the planet.
  close(p.mercury, HORIZONS.mercuryFromSun, 0.02, 0.0005, 'Mercury from Sun')
  close(p.venus, HORIZONS.venusFromSun, 0.02, 0.0005, 'Venus from Sun')
  close(p.saturn, HORIZONS.saturnFromSun, 0.2, 0.002, 'Saturn from Sun')
  close(p.uranus, HORIZONS.uranusFromSun, 0.05, 0.001, 'Uranus from Sun')
  close(p.neptune, HORIZONS.neptuneFromSun, 0.02, 0.0005, 'Neptune from Sun')
})

test('Moon position matches JPL Horizons', () => {
  close(moonGeocentric(JD), HORIZONS.moonFromEarth, 0.3, 0.003, 'Moon from Earth')
})

test("Jupiter's Galilean moons match JPL Horizons", () => {
  // Jovicentric vectors (CENTER=500@599), two epochs to exercise the moons' fast motion.
  const reference: [number, Record<string, Vec3>][] = [
    [JD, {
      io: [-402971.8, 129466.6, -1086.9],
      europa: [-9538.7, -668968.9, -20350.1],
      ganymede: [-672798.4, -833045.9, -41679.0],
      callisto: [-192886.3, 1870694.7, 55995.7],
    }],
    [JD + 2.25, {
      io: [-78009.0, -414868.9, -16125.1],
      europa: [-475218.7, 468987.8, 4546.3],
      ganymede: [1029116.7, -283725.7, 4203.3],
      callisto: [-1534278.6, 1106906.6, 14020.3],
    }],
  ]
  for (const [jd, expected] of reference) {
    const moons = galileanMoons(jd)
    for (const [id, position] of Object.entries(moons)) {
      const errorKm = norm(sub(position, expected[id]))
      // 0.15 Jupiter radii: well under a pixel-scale difference at any view the explorer offers.
      assert.ok(errorKm < 0.15 * 71_492, `${id} at JD ${jd}: off by ${Math.round(errorKm)} km`)
    }
  }
})

test('Moon phase is consistent with its geometry', () => {
  const p = heliocentricPositions(JD)
  const { illuminated } = moonPhase(p.earth, p.moon)
  assert.ok(illuminated >= 0 && illuminated <= 1)
  // 2026-10-10 is a new Moon (UTC), so two days later the Moon is a thin waxing crescent.
  const phase = moonPhase(p.earth, p.moon)
  assert.ok(phase.waxing, 'waxing')
  assert.ok(phase.illuminated < 0.15, `crescent, got ${phase.illuminated.toFixed(3)}`)
})

test('body bases are orthonormal rotations', () => {
  for (const id of ['sun', 'mercury', 'venus', 'earth', 'moon', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'] as const) {
    const [x, y, z] = bodyBasis(id, JD)
    for (const v of [x, y, z]) assert.ok(Math.abs(norm(v) - 1) < 1e-12, `${id} unit axes`)
    const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
    assert.ok(Math.abs(dot(x, y)) < 1e-12 && Math.abs(dot(y, z)) < 1e-12 && Math.abs(dot(x, z)) < 1e-12, `${id} orthogonal`)
    // Right-handed: x × y = z
    const cross: Vec3 = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]]
    assert.ok(norm(sub(cross, z)) < 1e-12, `${id} right-handed`)
  }
})

test("Earth's north pole points at the celestial pole, near Polaris", () => {
  const [, pole] = bodyBasis('earth', JD)
  const polaris = skyDirection(37.95, 89.264) // Polaris, J2000
  assert.ok(angleAt([0, 0, 0], pole, polaris) < 0.8)
})

test('Greenwich faces the Sun around 12:00 UTC', () => {
  // At local noon on the prime meridian the Sun is nearly overhead in longitude (within the
  // equation of time, at most ~4.5°).
  const jd = julianDateTT(Date.UTC(2026, 9, 12, 12, 0, 0))
  const p = heliocentricPositions(jd)
  const [lon0, pole] = bodyBasis('earth', jd)
  const toSun = sub([0, 0, 0], p.earth)
  // Basis vectors are in the world frame; project the Sun direction onto Earth's equatorial plane.
  const sunWorld = toWorld(toSun)
  const along = sunWorld[0] * pole[0] + sunWorld[1] * pole[1] + sunWorld[2] * pole[2]
  const equatorial: Vec3 = [sunWorld[0] - along * pole[0], sunWorld[1] - along * pole[1], sunWorld[2] - along * pole[2]]
  assert.ok(angleAt([0, 0, 0], equatorial, lon0) < 5)
})
