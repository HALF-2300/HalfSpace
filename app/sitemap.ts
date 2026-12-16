import type { MetadataRoute } from 'next'
import arabicRoutes from '@/data/arabicRoutes.json'
import { PAGE_META } from '@/data/pageMeta'
import { QUESTIONS } from '@/data/questions'
import spaceLibrary from '@/data/spaceLibrary.json'
import { ECLIPSES, SHOWERS } from '@/lib/sky/events'
import { isHidden } from '@/utils/pageMetadata'
import { getSiteUrl } from '@/utils/seo'

/** Every page worth finding in a search engine, and nothing else. */
export default function sitemap(): MetadataRoute.Sitemap {
  const chapters = (spaceLibrary as { items?: { id: string }[] }).items ?? []
  const paths = [
    ...Object.keys(PAGE_META),
    ...[...SHOWERS, ...ECLIPSES].map((event) => `/calendar/${event.slug}`),
    ...chapters.map((chapter) => `/library/${chapter.id}`),
    ...QUESTIONS.flatMap(({ slug }) => [`/questions/${slug}`, `/ar/questions/${slug}`]),
    ...arabicRoutes.filter((path) => !/(sign-in|sign-up|test-entry|all-pages|journey\/play)$/.test(path)),
  ]
  return [...new Set(paths)].filter((path) => !isHidden(path)).map((path) => ({ url: `${getSiteUrl()}${path === '/' ? '' : path}` }))
}
