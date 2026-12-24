import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { JOURNEYS } from '../data/journeys/index.ts'
import { QUESTIONS } from '../data/questions.ts'
import { REFERENCES } from '../data/reference/index.ts'
import { ALL_PICTURES, PICTURE_OF } from '../data/reference/pictures.ts'
import { GALLERY, PHOTOGRAPHS } from '../data/reference/photographs.ts'
import { WORLDS } from '../data/reference/solarData.ts'
import { BODIES } from '../lib/explorer/catalog.ts'
import { AU_M, balanceKelvin, C, clockRate, G, habitableZone, horizonRadius, squeeze, star, stretch, SUN_KG, yearDays } from '../lib/reference/physics.ts'

const near = (value: number, expected: number, relative: number, what = '') =>
  assert.ok(Math.abs(value - expected) <= Math.abs(expected) * relative, `${what} ${value} is not within ${relative * 100}% of ${expected}`)

test('world data agrees with itself', () => {
  for (const [id, w] of Object.entries(WORLDS)) {
    // Gravity from mass and size. The fact sheet takes spin into account, so fast-turning giants come out lower.
    const radius = (w.diameterKm * 1000) / 2
    near(w.gravity, (G * w.mass * 1e24) / radius ** 2, id === 'saturn' || id === 'jupiter' ? 0.16 : 0.06, `${id} gravity`)
    // Kepler's third law ties the year to the distance. NASA's table averages the two differently, up to 1.3% apart for Neptune.
    if (w.distance && id !== 'moon') near(w.orbitDays, 2 * Math.PI * Math.sqrt((w.distance * 1e9) ** 3 / (G * SUN_KG)) / 86_400, 0.015, `${id} year`)
  }
})

test('the explorer and the pages give the same numbers', () => {
  for (const [id, body] of Object.entries(BODIES)) {
    const world = WORLDS[id as keyof typeof WORLDS]
    const fact = (label: string) => body.facts.find((f) => f.label === label)?.value
    near(body.radiusKm.equatorial * 2, world.diameterKm, 0.002, `${id} diameter`)
    if (id !== 'sun' && id !== 'moon') assert.equal(Number(fact('Moons')), world.moons, `${id} moons`)
    const gravity = fact('Surface gravity') ?? fact('Gravity')
    if (gravity) near(parseFloat(gravity), world.gravity, 0.01, `${id} gravity`)
  }
})

test('black holes', () => {
  near(horizonRadius(1), 2953, 0.001)
  near(horizonRadius(6.5e9) / AU_M, 128, 0.01, 'M87* in AU')
  near(clockRate(10, horizonRadius(10) * 2), Math.SQRT1_2, 1e-9)
  // At the horizon the stretch falls as one over mass squared.
  near(stretch(10, horizonRadius(10)) / stretch(1000, horizonRadius(1000)), 1e4, 1e-6)
  // "For a billion Suns the average density is less than that of water."
  assert.ok((1e9 * SUN_KG) / ((4 / 3) * Math.PI * horizonRadius(1e9) ** 3) < 1000)
})

test('squeezing the Sun', () => {
  near(squeeze(6.957e8).density, 1410, 0.005, 'the Sun now')
  near(squeeze(6.957e8).gravity, 274, 0.002)
  near(squeeze(6.957e8).escape, 617_600, 0.002)
  assert.ok(squeeze(12_000).escape < C, 'a neutron star is not a black hole')
  // "A teaspoon would weigh billions of tonnes."
  near((squeeze(12_000).density * 5e-6) / 1e12, 1.37, 0.02)
})

test('stars', () => {
  near(star(1).kelvin, 5772, 1e-9)
  near(star(1).lifeYears, 1e10, 1e-9)
  // Proxima Centauri: 0.122 Suns, 0.0016 of its light, 2,900 K. The rule is rough.
  near(star(0.122).luminosity, 0.0016, 0.3)
  near(star(0.122).kelvin, 2900, 0.1)
  // "A star ten times as heavy is gone after some 20 to 30 million years": the rule gives 22.
  near(star(10).lifeYears, 2.2e7, 0.05)
  assert.ok(star(0.1).lifeYears > 5e11)
  // No sudden jumps as the slider moves.
  for (let m = 0.08; m < 60; m *= 1.03) assert.ok(Math.abs(Math.log(star(m * 1.03).luminosity / star(m).luminosity)) < 0.35, `jump at ${m}`)
})

test('planets and warmth', () => {
  near(balanceKelvin(1, 1), 255, 0.003, 'Earth without a greenhouse effect')
  near(yearDays(1, 1.524), 687, 0.002, 'Mars')
  near(yearDays(0.122, 0.0485), 11.2, 0.02, 'Proxima b')
  const [inner, outer] = habitableZone(1)
  assert.ok(0.723 < inner && 1 > inner && 1.524 < outer)
})

test('every entry is complete in both languages, with sources and pages that exist', () => {
  const slugs = new Set<string>()
  for (const entry of REFERENCES) {
    assert.ok(!slugs.has(entry.slug), `${entry.slug} twice`)
    slugs.add(entry.slug)
    assert.ok(entry.sources.length >= 3, `${entry.slug} sources`)
    assert.ok(PICTURE_OF[entry.slug], `${entry.slug} picture`)
    for (const lang of ['en', 'ar', 'es', 'zh'] as const) {
      const text = entry[lang]
      assert.ok(text, `${entry.slug} ${lang}`)
      assert.ok(existsSync(`app/${lang === 'en' ? '' : `${lang}/`}${entry.slug}/page.tsx`), `${lang} page for ${entry.slug}`)
      for (const key of ['sections', 'maths', 'measured', 'inferred', 'open'] as const) assert.equal(text[key].length, entry.en[key].length, `${entry.slug} ${lang} ${key}`)
      assert.equal(JSON.stringify(entry.sources).includes('http://'), false)
    }
    assert.ok(/[؀-ۿ]/.test(entry.ar.summary) && !/[؀-ۿ]/.test(JSON.stringify(entry.en)), `${entry.slug} languages`)
    assert.notEqual(entry.es!.summary, entry.en.summary, `${entry.slug} Spanish`)
    assert.ok(/[\u4e00-\u9fff]/.test(entry.zh!.summary), `${entry.slug} Chinese`)
    for (const href of entry.leads) {
      const slug = href.split('/').pop()
      const known = href.startsWith('/questions/') ? QUESTIONS.some((q) => q.slug === slug) : href.startsWith('/journeys/') ? JOURNEYS.some((j) => j.slug === slug) : href.startsWith('/library/') ? true : existsSync(`app${href}/page.tsx`)
      assert.ok(known, `${entry.slug} leads to ${href}, which doesn’t exist`)
    }
  }
})

test('numbers match between the two languages', () => {
  const numbers = (text: string) => (text.match(/\d[\d,.]*\d|\d/g) ?? []).map((n) => n.replace(/,/g, '')).sort()
  const odd: string[] = []
  for (const entry of REFERENCES) {
    for (const key of ['maths', 'measured', 'inferred'] as const)
      entry.en[key].forEach((text, i) => {
        for (const lang of ['ar', 'es', 'zh'] as const) {
          const b = numbers(entry[lang]![key][i])
          const a = numbers(text)
          if (a.join() !== b.join()) odd.push(`${entry.slug} ${lang} ${key} ${i}: ${a.filter((n) => !b.includes(n))} | ${b.filter((n) => !a.includes(n))}`)
        }
      })
  }
  assert.deepEqual(odd, [])
})

test('pictures are credited and described in both languages', () => {
  for (const picture of [...ALL_PICTURES, ...PHOTOGRAPHS.map((photo) => photo.picture)]) assert.ok(picture.credit && picture.en.length > 20 && /[؀-ۿ]/.test(picture.ar) && picture.es.length > 20 && /[\u4e00-\u9fff]/.test(picture.zh), picture.id)
  for (const group of GALLERY) assert.ok(group.pictures.every(Boolean) && new Set(group.pictures.map((picture) => picture.id)).size === group.pictures.length, group.title.en)
  // The old template let pages bring their own pictures, and many were wrong.
  assert.ok(!/section\.image\b/.test(readFileSync('components/topic/TopicTemplate.tsx', 'utf8')))
})
