import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { find, oneOff, plain, prepare, type SearchEntry } from '../lib/search.ts'

const load = (lang: string): SearchEntry[] => JSON.parse(readFileSync(`public/data/search-${lang}.json`, 'utf8'))
const [en, ar, es, zh] = [load('en'), load('ar'), load('es'), load('zh')]
const [inEnglish, inArabic, inSpanish, inChinese] = [prepare(en), prepare(ar), prepare(es), prepare(zh)]
const top = (query: string, n = 1) => find(inEnglish, query).slice(0, n).map((r) => r.href)
const topAr = (query: string, n = 1) => find(inArabic, query).slice(0, n).map((r) => r.href)

test('the obvious page comes first', () => {
  for (const [query, href] of [['mars', '/mars'], ['Black Hole', '/black-holes'], ['black holes', '/black-holes'], ['the sun', '/sun'], ['saturn', '/saturn'], ['exoplanet', '/exoplanets'], ['neutron star', '/neutron-stars'], ['glossary', '/glossary']])
    assert.deepEqual(top(query), [href], query)
})

test('questions, games and tools can be found by what they are about', () => {
  assert.ok(top('how old is the universe', 2).includes('/questions/how-old-is-the-universe'))
  assert.ok(top('why is mars red', 1).includes('/questions/why-is-mars-red'))
  assert.ok(top('land on the moon', 2).includes('/journeys/earth-and-moon'))
  assert.ok(top('satellite orbit', 3).includes('/journeys/understanding-orbits'))
  assert.ok(top('why is the sky dark', 8).includes('/questions/why-is-space-dark'))
  assert.deepEqual(top('moon'), ['/moon'])
  assert.ok(top('eclipse', 4).includes('/calendar'))
})

test('typing mistakes and unfinished words', () => {
  assert.deepEqual(top('juptier'), ['/jupiter'])
  assert.deepEqual(top('satrun'), ['/saturn'])
  assert.deepEqual(top('nept'), ['/neptune'])
  assert.ok(oneOff('mars', 'mras') && oneOff('mars', 'mar') && oneOff('mars', 'cars') && !oneOff('mars', 'moon'))
  assert.deepEqual(find(inEnglish, 'zzzzqq'), [])
  assert.deepEqual(find(inEnglish, '  '), [])
})

test('Arabic, however it is spelled', () => {
  assert.equal(plain('الأَرْض'), plain('الارض'))
  for (const [query, href] of [['المريخ', '/ar/mars'], ['مريخ', '/ar/mars'], ['الارض', '/ar/earth'], ['الثقوب السوداء', '/ar/black-holes'], ['زحل', '/ar/saturn'], ['ثقب اسود', '/ar/black-holes'], ['نجم نيوتروني', '/ar/neutron-stars'], ['النجوم النيوترونيه', '/ar/neutron-stars']])
    assert.deepEqual(topAr(query), [href], query)
  assert.ok(topAr('كم عمر الكون', 2).includes('/ar/questions/how-old-is-the-universe'))
})

test('the index holds public pages that exist, in the right language', () => {
  assert.ok(en.length > 120 && ar.length > 100, `${en.length} and ${ar.length}`)
  assert.ok(es.length > 40 && zh.length > 40, `${es.length} and ${zh.length}`)
  for (const [list, lang] of [[en, 'en'], [ar, 'ar'], [es, 'es'], [zh, 'zh']] as const) {
    assert.equal(new Set(list.map((e) => e.href)).size, list.length)
    for (const entry of list) {
      if (lang === 'en') assert.ok(!/^\/(ar|es|zh)(\/|$)/.test(entry.href), entry.href)
      else assert.ok(entry.href === `/${lang}` || entry.href.startsWith(`/${lang}/`), entry.href)
      assert.ok(entry.title && entry.about, entry.href)
      const fixed = entry.href.replace(/\/(questions|journeys|mysteries|missions|sky|atlas|glossary)\/[^/]+$/, '/$1/[slug]')
      assert.ok(existsSync(`app${fixed === '/' ? '' : fixed}/page.tsx`), `${entry.href} has no page`)
    }
  }
})

test('Spanish and Chinese search finds the translated pages', () => {
  assert.deepEqual(find(inSpanish, 'Marte').slice(0, 1).map((r) => r.href), ['/es/mars'])
  assert.deepEqual(find(inChinese, '火星').slice(0, 1).map((r) => r.href), ['/zh/mars'])
  assert.deepEqual(find(inSpanish, 'agujero negro').slice(0, 1).map((r) => r.href), ['/es/black-holes'])
  assert.deepEqual(find(inChinese, '黑洞').slice(0, 1).map((r) => r.href), ['/zh/black-holes'])
})
