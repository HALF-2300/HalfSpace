import type { MetadataRoute } from 'next'
import arabic from '@/data/arabicMeta.json'
import arabicRoutes from '@/data/arabicRoutes.json'
import { PAGE_META } from '@/data/pageMeta'
import { JOURNEYS } from '@/data/journeys'
import { QUESTIONS } from '@/data/questions'
import { MYSTERY_SLUGS } from '@/data/mysteries'
import { CHAPTERS } from '@/lib/deepReading'
import { ECLIPSES, SHOWERS } from '@/lib/sky/events'
import { GLOSSARY, MISSIONS, atlasEntries, skyEntries } from '@/lib/content'
import { isHidden } from '@/utils/pageMetadata'
import { getSiteUrl } from '@/utils/seo'
import { stripLocale } from '@/lib/locale'

const ARABIC = arabic as unknown as Record<string, [string, string]>

function languagesFor(path: string) {
  const english = stripLocale(path)
  const arabicPath = english === '/' ? '/ar' : `/ar${english}`
  const site = getSiteUrl()
  const href = (value: string) => `${site}${value === '/' ? '' : value}`
  const winged = english === '/mysteries' || english.startsWith('/mysteries/') || ['/missions', '/sky', '/atlas', '/labs', '/glossary', '/timeline'].some((hub) => english === hub || english.startsWith(`${hub}/`))
  if (winged || (english in PAGE_META && arabicPath in ARABIC)) {
    return {
      en: href(english),
      ar: href(arabicPath),
      es: href(english === '/' ? '/es' : `/es${english}`),
      zh: href(english === '/' ? '/zh' : `/zh${english}`),
      'x-default': href(english),
    }
  }
  if (!(arabicPath in ARABIC) || !(english in PAGE_META)) return undefined
  return {
    en: href(english),
    ar: href(arabicPath),
    'x-default': href(english),
  }
}

/** Every page worth finding in a search engine, and nothing else. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...Object.keys(PAGE_META),
    ...[...SHOWERS, ...ECLIPSES].map((event) => `/calendar/${event.slug}`),
    ...CHAPTERS.map((chapter) => `/library/${chapter.id}`),
    ...JOURNEYS.flatMap(({ slug }) => [`/journeys/${slug}`, `/ar/journeys/${slug}`]),
    ...QUESTIONS.flatMap(({ slug }) => [`/questions/${slug}`, `/ar/questions/${slug}`, `/es/questions/${slug}`, `/zh/questions/${slug}`]),
    ...['/missions', '/sky', '/atlas', '/labs', '/labs/scale', '/labs/exoplanets', '/labs/instinct', '/glossary', '/timeline'].flatMap((path) => [path, `/ar${path}`, `/es${path}`, `/zh${path}`]),
    ...MISSIONS.flatMap(({ slug }) => ['', '/ar', '/es', '/zh'].map((prefix) => `${prefix}/missions/${slug}`)),
    ...skyEntries().flatMap(({ slug }) => ['', '/ar', '/es', '/zh'].map((prefix) => `${prefix}/sky/${slug}`)),
    ...atlasEntries().flatMap(({ slug }) => ['', '/ar', '/es', '/zh'].map((prefix) => `${prefix}/atlas/${slug}`)),
    ...GLOSSARY.flatMap(({ slug }) => ['', '/ar', '/es', '/zh'].map((prefix) => `${prefix}/glossary/${slug}`)),
    ...MYSTERY_SLUGS.flatMap((slug) => [`/mysteries/${slug}`, `/ar/mysteries/${slug}`, `/es/mysteries/${slug}`, `/zh/mysteries/${slug}`]),
    '/ar/mysteries', '/es/mysteries', '/zh/mysteries',
    ...arabicRoutes.filter((path) => !/(sign-in|sign-up|test-entry|all-pages|journey\/play)$/.test(path)),
  ]
  return [...new Set(paths)].filter((path) => !isHidden(path)).map((path) => {
    const languages = languagesFor(path)
    return {
      url: `${getSiteUrl()}${path === '/' ? '' : path}`,
      ...(languages ? { alternates: { languages } } : {}),
    }
  })
}
