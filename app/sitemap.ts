import type { MetadataRoute } from 'next'
import arabicRoutes from '@/data/arabicRoutes.json'
import { PAGE_META } from '@/data/pageMeta'
import { JOURNEYS } from '@/data/journeys'
import { QUESTIONS } from '@/data/questions'
import { CHAPTERS } from '@/lib/deepReading'
import { ECLIPSES, SHOWERS } from '@/lib/sky/events'
import { isHidden } from '@/utils/pageMetadata'
import { getSiteUrl } from '@/utils/seo'

/** Every page worth finding in a search engine, and nothing else. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...Object.keys(PAGE_META),
    ...[...SHOWERS, ...ECLIPSES].map((event) => `/calendar/${event.slug}`),
    ...CHAPTERS.map((chapter) => `/library/${chapter.id}`),
    ...JOURNEYS.flatMap(({ slug }) => [`/journeys/${slug}`, `/ar/journeys/${slug}`]),
    ...QUESTIONS.flatMap(({ slug }) => [`/questions/${slug}`, `/ar/questions/${slug}`]),
    ...arabicRoutes.filter((path) => !/(sign-in|sign-up|test-entry|all-pages|journey\/play)$/.test(path)),
  ]
  return [...new Set(paths)].filter((path) => !isHidden(path)).map((path) => ({ url: `${getSiteUrl()}${path === '/' ? '' : path}` }))
}
