import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { MYSTERIES } from '../data/mysteries.ts'
import { GUIDES } from '../data/mysteryGuide.ts'
import { MYSTERY_EXITS } from '../lib/mysteryExits.ts'
import { eclipseTitle, ECLIPSES } from '../lib/sky/events.ts'
import { localizedSkyHref, localizeSkyEvent } from '../lib/sky/skyCopy.ts'
import { getSiteUrl } from '../utils/seo.ts'
import { QUESTIONS } from '../data/questions.ts'

const quizzes = JSON.parse(readFileSync(new URL('../data/content/quizzes.json', import.meta.url), 'utf8')) as {
  packs: { id: string; questionSlugs: string[] }[]
}

test('every mystery has a guide and an exit route', () => {
  assert.equal(MYSTERIES.length, 24)
  assert.equal(new Set(MYSTERIES.map((mystery) => mystery.slug)).size, MYSTERIES.length)
  for (const mystery of MYSTERIES) {
    assert.ok(GUIDES[mystery.slug], mystery.slug)
    assert.ok(MYSTERY_EXITS[mystery.slug], mystery.slug)
  }
})

test('sky list titles are localized for Arabic, Spanish, and Chinese', () => {
  const eclipse = ECLIPSES[0]
  const title = eclipseTitle(eclipse)
  for (const lang of ['ar', 'es', 'zh'] as const) {
    const localized = localizeSkyEvent({ title, detail: eclipse.where }, lang)
    assert.notEqual(localized.title, title)
  }
  assert.match(localizeSkyEvent({ title, detail: eclipse.where }, 'ar').title, /كسوف|خسوف/)
})

test('public metadata uses the production site address', () => {
  assert.equal(getSiteUrl(), 'https://halfspeace.space')
})

test('shared sky links stay in language without opening missing calendar slugs', () => {
  assert.equal(localizedSkyHref('/calendar/annular-solar-eclipse-february-2027', 'ar'), '/ar/sky/annular-solar-eclipse-february-2027')
  assert.equal(localizedSkyHref('/calendar/annular-solar-eclipse-february-2027', 'es'), '/es/sky/annular-solar-eclipse-february-2027')
  assert.equal(localizedSkyHref('/calendar/annular-solar-eclipse-february-2027', 'zh'), '/zh/sky/annular-solar-eclipse-february-2027')
  assert.equal(localizedSkyHref('/calendar/quadrantids', 'en'), '/calendar/quadrantids')
})

test('quiz packs keep three real question slugs', () => {
  for (const pack of quizzes.packs) {
    assert.equal(pack.questionSlugs.length, 3, pack.id)
    for (const slug of pack.questionSlugs) {
      assert.ok(QUESTIONS.some((question) => question.slug === slug), `${pack.id} ${slug}`)
    }
  }
})
