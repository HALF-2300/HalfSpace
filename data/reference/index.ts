import { COSMOS } from './cosmos.ts'
import { COPY_ES } from './copy-es.ts'
import { COPY_ZH } from './copy-zh.ts'
import { localizeFact } from './factI18n.ts'
import { MOONS_PAGES } from './moons.ts'
import { NAMED_PAGES } from './named.ts'
import { SOLAR } from './solar.ts'
import { SOLAR_SYSTEM } from './solarSystem.ts'
import { TOPIC_PAGES } from './topics.ts'
import type { Both, Reference } from './types.ts'

const BASE: Omit<Reference, 'es' | 'zh'>[] = [SOLAR_SYSTEM, ...SOLAR, ...MOONS_PAGES, ...NAMED_PAGES, ...TOPIC_PAGES, ...COSMOS]

export const REFERENCES: Reference[] = BASE.map((entry) => {
  const es = COPY_ES[entry.slug]
  const zh = COPY_ZH[entry.slug]
  if (!es || !zh) throw new Error(`Missing Spanish or Chinese text for ${entry.slug}`)
  return { ...entry, es, zh, facts: entry.facts.map(localizeFact) }
})
export const findReference = (slug: string) => REFERENCES.find((entry) => entry.slug === slug)

/** The page above each group, for the way back up. */
export const GROUPS: Record<Reference['group'], Both & { href: string }> = {
  'solar-system': { en: 'Solar System', ar: 'النظام الشمسي', es: 'Sistema Solar', zh: '太阳系', href: '/solar-system' },
  stars: { en: 'All topics', ar: 'كل الموضوعات', es: 'Todos los temas', zh: '全部主题', href: '/explore' },
  galaxies: { en: 'All topics', ar: 'كل الموضوعات', es: 'Todos los temas', zh: '全部主题', href: '/explore' },
}
