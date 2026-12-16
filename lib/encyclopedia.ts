import beginnings from '@/data/encyclopedia/beginnings.json'
import beginningsExtended from '@/data/encyclopedia/beginnings-extended.json'
import blackHoles from '@/data/encyclopedia/black-holes.json'
import blackHolesExtended from '@/data/encyclopedia/black-holes-extended.json'
import galaxies from '@/data/encyclopedia/galaxies.json'
import galaxiesExtended from '@/data/encyclopedia/galaxies-extended.json'
import planets from '@/data/encyclopedia/planets.json'
import planetsExtended from '@/data/encyclopedia/planets-extended.json'
import stars from '@/data/encyclopedia/stars.json'
import starsExtended from '@/data/encyclopedia/stars-extended.json'
import telescopesExtended from '@/data/encyclopedia/telescopes-extended.json'

export interface EncyclopediaEntry {
  id: string
  title_en: string
  title_ar: string
  slug: string
  icon: string
  category: string
  summary_en: string
  summary_ar: string
  content_en: string
  content_ar: string
}

type Raw = Omit<EncyclopediaEntry, 'category' | 'content_ar'> & { content_ar?: string }

const sections: [category: string, articles: Raw[]][] = [
  [beginnings.category_en, beginnings.articles],
  [beginnings.category_en, beginningsExtended.articles],
  [stars.category_en, stars.articles],
  [stars.category_en, starsExtended.articles],
  [galaxies.category_en, galaxies.articles],
  [galaxies.category_en, galaxiesExtended.articles],
  [blackHoles.category_en, blackHoles.articles],
  [blackHoles.category_en, blackHolesExtended.articles],
  [planets.category_en, planets.articles],
  [planets.category_en, planetsExtended.articles],
  [telescopesExtended.category_en, telescopesExtended.articles],
]

/** Every article once: where two share an address, the fuller first one is kept. */
const bySlug = new Map<string, EncyclopediaEntry>()
for (const [category, articles] of sections)
  for (const article of articles)
    if (!bySlug.has(article.slug)) bySlug.set(article.slug, { ...article, category, content_ar: article.content_ar ?? '' })

export const encyclopediaSlugs = () => [...bySlug.keys()]
export const findArticle = (slug: string) => bySlug.get(slug)
