import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { toHorizontal } from '../lib/sky/astro.ts'
import { facingAzimuth, HorizonView, NAKED_EYE_MAG, starColor, starRadius } from '../lib/sky/horizonView.ts'

const catalogue = JSON.parse(readFileSync(new URL('../public/data/stars/bsc5.json', import.meta.url), 'utf8')) as { stars: [number, number, number, number][] }

test('the view puts the faced direction in the middle and east to the right of north', () => {
  const view = new HorizonView(1200, 800, 0)
  const ahead = view.project(0, 0)!
  assert.ok(Math.abs(ahead[0] - 600) < 1e-6 && Math.abs(ahead[1] - view.horizonY) < 1e-6)
  assert.ok(view.project(0, 40)![0] > 600, 'east is to the right when facing north')
  assert.ok(view.project(30, 0)![1] < ahead[1], 'higher in the sky is higher on screen')
  assert.equal(view.project(0, 180), null, 'what is behind you is not drawn')
  const line = view.horizon()
  assert.ok(line.length > 40 && line[0][0] < 0 && line[line.length - 1][0] > 1200, 'the horizon spans the screen')
  assert.equal(new HorizonView(1200, 800, 90, undefined, undefined, 300).horizonY, 300)
})

test('about half of the naked-eye stars are above any horizon', () => {
  const visible = catalogue.stars.filter((star) => star[2] <= NAKED_EYE_MAG)
  assert.ok(visible.length > 7000 && visible.length < 9200, `${visible.length} stars to magnitude ${NAKED_EYE_MAG}`)
  const time = Date.UTC(2026, 11, 24, 3, 0)
  for (const place of [{ lat: 24.7, lon: 46.7 }, { lat: -33.9, lon: 151.2 }, { lat: 64.1, lon: -21.9 }]) {
    const up = visible.filter(([ra, dec]) => toHorizontal(ra, dec, time, place).alt > 0).length
    assert.ok(up / visible.length > 0.4 && up / visible.length < 0.6, `${up} of ${visible.length} at latitude ${place.lat}`)
  }
})

test('Sirius is up on a December evening in Riyadh, and Polaris sits at the height of your latitude', () => {
  // Sirius: RA 101.287°, Dec −16.716°. At 21:00 UTC on 24 December it is well up in the south-east from Riyadh.
  const riyadh = toHorizontal(101.287, -16.716, Date.UTC(2026, 11, 24, 21, 0), { lat: 24.7, lon: 46.7 })
  assert.ok(riyadh.alt > 30 && riyadh.az > 100 && riyadh.az < 200, `alt ${riyadh.alt.toFixed(1)} az ${riyadh.az.toFixed(1)}`)
  // Polaris stays within a degree of the pole, so its altitude is the latitude.
  const polaris = toHorizontal(37.95, 89.26, Date.UTC(2026, 5, 1, 12, 0), { lat: 40, lon: 0 })
  assert.ok(Math.abs(polaris.alt - 40) < 1.2, `Polaris at ${polaris.alt.toFixed(2)}`)
})

test('star sizes and colours follow brightness and temperature', () => {
  assert.ok(starRadius(-1.46) > starRadius(2) && starRadius(2) > starRadius(6))
  assert.match(starColor(-0.3), /^rgb\(170,196,255\)$/)
  assert.match(starColor(0.33), /^rgb\(255,255,255\)$/)
  const red = starColor(1.85).match(/\d+/g)!.map(Number)
  assert.ok(red[0] > red[2] + 80, 'a cool star is drawn warm')
  assert.equal(facingAzimuth([97.4, 200], 34), 97)
  assert.equal(facingAzimuth([], 34), 180)
  assert.equal(facingAzimuth([], -34), 0)
})
