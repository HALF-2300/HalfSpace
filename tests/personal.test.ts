import assert from 'node:assert/strict'
import test from 'node:test'
import { ages, birthMoon, fullMoonBirthdays, parseBirthDate, phaseName, weights } from '../lib/tools/personal.ts'

const NOW = Date.UTC(2026, 11, 16, 12)
const born = (text: string) => parseBirthDate(text, NOW)!

test('birth dates: only real ones, not in the future', () => {
  assert.equal(born('1990-05-20'), Date.UTC(1990, 4, 20, 12))
  for (const bad of ['', '1990-02-30', '2027-01-01', '1899-12-31', '90-1-1', 'x', '1990-13-01']) assert.equal(parseBirthDate(bad, NOW), null, bad)
})

test('ages on other planets', () => {
  const list = ages(born('1996-12-16'), NOW)
  const on = (id: string) => list.find((a) => a.world.id === id)!
  assert.ok(Math.abs(on('earth').age - 30) < 0.01)
  assert.ok(Math.abs(on('mars').age - 15.95) < 0.01)
  assert.ok(Math.abs(on('mercury').age - 124.56) < 0.02)
  assert.ok(on('neptune').age < 0.2 && on('neptune').nextAge === 1)
  for (const a of list) assert.ok(a.next > NOW && a.nextAge === Math.floor(a.age) + 1)
  assert.ok(!list.some((a) => a.world.id === 'moon'), 'the Moon has no year of its own')
})

test('weights on other worlds', () => {
  const on = (id: string) => weights(70).find((w) => w.world.id === id)!
  assert.equal(on('earth').weight, 70)
  assert.ok(Math.abs(on('mars').weight - 26.4) < 0.05)
  assert.ok(Math.abs(on('moon').weight - 11.6) < 0.05)
  assert.ok(on('moon').jumpCm > 260 && on('jupiter').jumpCm < 20)
})

test('birthday Moons against known nights', () => {
  assert.equal(phaseName(birthMoon(born('2000-01-21')).elongation, 'en'), 'Full Moon')
  assert.equal(phaseName(birthMoon(born('1999-08-11')).elongation, 'en'), 'New Moon')
  const landing = birthMoon(born('1969-07-20'))
  assert.equal(phaseName(landing.elongation, 'en'), 'Waxing crescent')
  assert.ok(landing.illuminated > 0.25 && landing.illuminated < 0.45)
  assert.equal(phaseName(180, 'ar'), 'بدر')
})

test('full Moon birthdays fall on the birthday and are really full', () => {
  for (const day of ['1990-05-20', '2000-02-29', '1985-12-24']) {
    const dates = fullMoonBirthdays(born(day), NOW)
    // 29 February comes only every four years, so it meets fewer full Moons.
    assert.ok(day.endsWith('02-29') ? dates.length >= 1 : dates.length === 3, day)
    for (const t of dates) {
      assert.equal(new Date(t).toISOString().slice(5, 10), day.slice(5))
      assert.ok(birthMoon(t + 12 * 3_600_000).illuminated > 0.985)
    }
  }
})
