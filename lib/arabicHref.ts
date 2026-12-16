import routes from '@/data/arabicRoutes.json'
import questionSlugs from '@/data/questionSlugs.json'

// Only the addresses: this runs in every page's navigation bar, which shouldn't load the answers.
const QUESTION_SLUGS: string[] = questionSlugs

const ARABIC = new Set<string>([...routes, ...QUESTION_SLUGS.map((slug) => `/ar/questions/${slug}`), '/ar/journeys/earth-and-moon'])

/** The Arabic version of an English page, or the English page when there isn't one. */
export function arabicHref(href: string): string {
  const path = `/ar${href === '/' ? '' : href}`
  return ARABIC.has(path) ? path : href
}
export const hasArabic = (href: string) => ARABIC.has(`/ar${href === '/' ? '' : href}`)
