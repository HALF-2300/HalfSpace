import type { Metadata } from 'next'
import arabic from '@/data/arabicMeta.json'
import { findJourney } from '@/data/journeys'
import { findQuestion } from '@/data/questions'
import { HIDDEN_FROM_SEARCH, PAGE_META } from '@/data/pageMeta'
import { getSiteUrl } from './seo'

const SITE = 'HalfSPACE'
const ARABIC = arabic as unknown as Record<string, [title: string, description: string]>

export const isHidden = (path: string) =>
  // An /ar page without an Arabic title is one that hasn't been translated yet.
  (/^\/ar(\/|$)/.test(path) && !(path in ARABIC) && !/^\/ar\/(questions|journeys)\//.test(path)) ||
  // Readable, but not yet checked against sources.
  path.startsWith('/space/encyclopedia/') ||
  HIDDEN_FROM_SEARCH.some((hidden) => path === hidden || path === `/ar${hidden}` || (/^\/(space\/halfspace|collections|journey)$/.test(hidden) && path.startsWith(`${hidden}/`)))

/** Title, description, address, language versions and sharing card for one page. */
export function pageMetadata(path: string, own?: { title: string; description: string; image?: string }): Metadata {
  const isArabic = path === '/ar' || path.startsWith('/ar/')
  const english = isArabic ? path.slice(3) || '/' : path
  const [title, description] = own ? [own.title, own.description] : ((isArabic ? ARABIC[path] : PAGE_META[path]) ?? [readable(path), ''])
  const fullTitle = title.includes(SITE) ? title : `${title} | ${SITE}`
  const arabicPath = english === '/' ? '/ar' : `/ar${english}`
  const hasBoth = arabicPath in ARABIC && english in PAGE_META
  const image = own?.image ?? '/images/explorer/earth.jpg'
  return {
    metadataBase: new URL(getSiteUrl()),
    title: { absolute: fullTitle },
    ...(description ? { description } : {}),
    // The root layout's long keyword list describes the whole site, not this page.
    keywords: null,
    alternates: { canonical: path, ...(hasBoth ? { languages: { en: english, ar: arabicPath, 'x-default': english } } : {}) },
    robots: isHidden(path) ? { index: false, follow: true } : { index: true, follow: true, 'max-image-preview': 'large' },
    openGraph: { title: fullTitle, ...(description ? { description } : {}), url: path, siteName: SITE, locale: isArabic ? 'ar' : 'en', type: 'website', images: [image] },
    twitter: { card: 'summary_large_image', title: fullTitle, ...(description ? { description } : {}), images: [image] },
  }
}

/** A journey, in either language, each pointing to the other. */
export function journeyMetadata(slug: string, lang: 'en' | 'ar'): Metadata {
  const journey = findJourney(slug)
  if (!journey) return {}
  const [en, ar] = [`/journeys/${slug}`, `/ar/journeys/${slug}`]
  const { title, question, summary } = journey[lang]
  const metadata = pageMetadata(lang === 'ar' ? ar : en, { title: `${title}: ${question}`, description: summary })
  return { ...metadata, alternates: { canonical: lang === 'ar' ? ar : en, languages: { en, ar, 'x-default': en } } }
}

/** A question page, in either language, each pointing to the other. */
export function questionMetadata(slug: string, lang: 'en' | 'ar'): Metadata {
  const question = findQuestion(slug)
  if (!question) return {}
  const [en, ar] = [`/questions/${slug}`, `/ar/questions/${slug}`]
  const metadata = pageMetadata(lang === 'ar' ? ar : en, { title: question[lang].q, description: question[lang].short })
  return { ...metadata, alternates: { canonical: lang === 'ar' ? ar : en, languages: { en, ar, 'x-default': en } } }
}

const readable = (path: string) => {
  const words = (path.split('/').pop() || SITE).replace(/-/g, ' ')
  return words[0].toUpperCase() + words.slice(1)
}
