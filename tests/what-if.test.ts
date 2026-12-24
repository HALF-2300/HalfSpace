import assert from 'node:assert/strict'
import test from 'node:test'
import {
  balanceTempC, lightMinutes, MASS_KG, MOON_APOGEE_KM, MOON_DISTANCE_KM, MOON_PERIGEE_KM, moonCoversSun, moonLight, moonMonth, moonTide, moonWidth,
  ORBITS_AU, readable, ROCHE_KM, schwarzschildM, SQUEEZED, SUN_TIDE, sunlightAt, sunWidthAt, yearAt,
} from '../lib/science/whatIf.ts'

const near = (actual: number, expected: number, tolerance: number, what: string) => assert.ok(Math.abs(actual - expected) <= tolerance, `${what}: ${actual} is not within ${tolerance} of ${expected}`)

test('moving Earth reproduces the planets we can check against', () => {
  // NASA fact sheet: Mars year 686.98 days, Jupiter 4,332.6 days, Neptune 60,190 days.
  near(yearAt(ORBITS_AU.mars) * 365.256, 686.98, 1, 'Mars year in days')
  near(yearAt(ORBITS_AU.jupiter) * 365.256, 4332.6, 8, 'Jupiter year in days')
  near(yearAt(ORBITS_AU.neptune), 164.8, 0.3, 'Neptune year in years')
  near(sunlightAt(ORBITS_AU.mars), 0.431, 0.002, 'sunlight at Mars')
  near(sunlightAt(ORBITS_AU.venus), 1.913, 0.005, 'sunlight at Venus')
  near(sunWidthAt(ORBITS_AU.mars), 0.35, 0.005, 'width of the Sun from Mars')
  near(lightMinutes(1), 8.317, 0.005, 'light time to Earth in minutes')
  // Earth's balance temperature with no greenhouse effect is about −18 °C (255 K).
  near(balanceTempC(1), -18, 0.6, 'balance temperature at 1 AU')
  assert.ok(balanceTempC(ORBITS_AU.mars) < -60 && balanceTempC(ORBITS_AU.venus) > 20)
})

test('moving the Moon follows the cube and square laws', () => {
  near(moonWidth(1), 0.518, 0.001, 'width of the Moon today')
  near(moonTide(0.5), 8, 1e-9, 'tide at half the distance')
  near(moonLight(0.5), 4, 1e-9, 'moonlight at half the distance')
  near(moonMonth(1), 27.3217, 1e-9, 'month today')
  near(moonMonth(0.5), 9.66, 0.01, 'month at half the distance')
  // The Sun raises a tide a little under half as strong as the Moon's.
  near(SUN_TIDE, 0.46, 0.01, 'the Sun tide against the Moon tide')
  // The fluid Roche limit for the Moon is about 18,400 km from Earth's centre.
  near(ROCHE_KM, 18_400, 150, 'Roche limit')
  // Today the Moon covers the whole Sun near its closest and not at its farthest: total and annular eclipses.
  assert.ok(moonCoversSun(MOON_PERIGEE_KM / MOON_DISTANCE_KM) > 1 && moonCoversSun(MOON_APOGEE_KM / MOON_DISTANCE_KM) < 1)
})

test('black hole sizes match the textbook values', () => {
  near(schwarzschildM(MASS_KG.sun), 2953, 2, 'the Sun in metres')
  near(schwarzschildM(MASS_KG.earth) * 1000, 8.87, 0.01, 'Earth in millimetres')
  near(schwarzschildM(MASS_KG.moon) * 1000, 0.109, 0.001, 'the Moon in millimetres')
  near(schwarzschildM(MASS_KG.jupiter), 2.82, 0.01, 'Jupiter in metres')
  const sgr = readable(schwarzschildM(SQUEEZED.find((s) => s.id === 'sgrA')!.kg))
  assert.equal(sgr.unit, 'au')
  near(sgr.value, 0.085, 0.002, 'Sagittarius A* in AU')
  near(readable(schwarzschildM(SQUEEZED.find((s) => s.id === 'm87')!.kg)).value, 128, 2, 'M87* in AU')
  const person = readable(2 * schwarzschildM(70))
  assert.equal(person.unit, 'underProton')
  near(person.value / 1e9, 8.1, 0.2, 'a person: billions of times smaller than a proton')
  assert.equal(readable(0.00887).unit, 'mm')
  assert.equal(readable(2953).unit, 'km')
})
