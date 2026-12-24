import type { Metadata } from 'next'
import arabic from '@/data/arabicMeta.json'
import { findJourney } from '@/data/journeys'
import { findQuestion } from '@/data/questions'
import { findReference } from '@/data/reference'
import { HIDDEN_FROM_SEARCH, PAGE_META } from '@/data/pageMeta'
import { localeFromPath, stripLocale, TRANSLATED } from '@/lib/locale'
import { getSiteUrl } from './seo'

const SITE = 'HalfSPACE'
const ARABIC = arabic as unknown as Record<string, [title: string, description: string]>

export const isHidden = (path: string) =>
  // An /ar page without an Arabic title is one that hasn't been translated yet.
  (/^\/ar(\/|$)/.test(path) && !(path in ARABIC) && !/^\/ar\/(questions|journeys|mysteries|missions|sky|atlas|labs|glossary)\//.test(path)) ||
  // Spanish and Chinese stay out of search until the page has a real translation.
  (/^\/(es|zh)(\/|$)/.test(path) && !TRANSLATED.has(stripLocale(path)) && !/^\/(es|zh)\/(mysteries|missions|sky|atlas|labs|glossary)\//.test(path)) ||
  // Readable, but not yet checked against sources.
  path.startsWith('/space/encyclopedia/') ||
  HIDDEN_FROM_SEARCH.some((hidden) => path === hidden || path === `/ar${hidden}` || (/^\/(space\/halfspace|collections|journey)$/.test(hidden) && path.startsWith(`${hidden}/`)))

/** Title, description, address, language versions and sharing card for one page. */
export function pageMetadata(path: string, own?: { title: string; description: string; image?: string }): Metadata {
  const locale = localeFromPath(path)
  const english = stripLocale(path)
  const slug = english === '/' ? '' : english.slice(1)
  const reference = slug ? findReference(slug) : undefined
  const translated = locale === 'es' || locale === 'zh' ? reference?.[locale] : undefined
  const [title, description] = own
    ? [own.title, own.description]
    : translated
      ? [translated.title, translated.summary]
      : locale === 'ar'
        ? (ARABIC[path] ?? [readable(path), ''])
        : locale === 'es' && path === '/es'
          ? ['HalfSPACE: explora el universo', 'Explora el universo, los planetas, las estrellas y las galaxias.']
          : locale === 'zh' && path === '/zh'
            ? ['HalfSPACE：探索宇宙', '探索宇宙、行星、恒星与星系。']
            : locale === 'es' && english === '/planets'
              ? ['Los planetas', 'Los ocho planetas, en orden desde el Sol.']
              : locale === 'es' && english === '/planet-comparison'
                ? ['Compara los planetas', 'Mide los ocho planetas unos junto a otros.']
                : locale === 'es' && english === '/solar-system-moons'
                  ? ['Lunas del Sistema Solar', 'Lunas con página propia y cuántas tiene cada mundo.']
                  : locale === 'es' && english === '/dwarf-planets'
                    ? ['Planetas enanos', 'Ceres, Plutón, Haumea, Makemake y Eris.']
                    : locale === 'zh' && english === '/planets'
                      ? ['行星', '八颗行星，按离太阳由近到远。']
                      : locale === 'zh' && english === '/planet-comparison'
                        ? ['比较行星', '把八颗行星放在一起测量。']
                        : locale === 'zh' && english === '/solar-system-moons'
                          ? ['太阳系的卫星', '有自己页面的卫星，以及每个世界有多少颗。']
                          : locale === 'zh' && english === '/dwarf-planets'
                            ? ['矮行星', '谷神星、冥王星、妊神星、鸟神星和阋神星。']
                            : (PAGE_META[english] ?? [readable(path), ''])
  const fullTitle = title.includes(SITE) ? title : `${title} | ${SITE}`
  const arabicPath = english === '/' ? '/ar' : `/ar${english}`
  const winged = ['/mysteries', '/missions', '/sky', '/atlas', '/labs', '/glossary', '/timeline'].some((hub) => english === hub || english.startsWith(`${hub}/`))
  const hasBoth = winged || (arabicPath in ARABIC && english in PAGE_META)
  const imagePath = own?.image ?? '/images/explorer/earth.jpg'
  const image = imagePath.startsWith('http://') || imagePath.startsWith('https://') ? imagePath : `${getSiteUrl()}${imagePath.startsWith('/') ? imagePath : `/${imagePath}`}`
  const languages = hasBoth ? { en: english, ar: arabicPath, 'x-default': english, es: english === '/' ? '/es' : `/es${english}`, zh: english === '/' ? '/zh' : `/zh${english}` } : undefined
  return {
    metadataBase: new URL(getSiteUrl()),
    title: { absolute: fullTitle },
    ...(description ? { description } : {}),
    // The root layout's long keyword list describes the whole site, not this page.
    keywords: null,
    alternates: { canonical: path, ...(languages ? { languages } : {}) },
    robots: isHidden(path) ? { index: false, follow: true } : { index: true, follow: true, 'max-image-preview': 'large' },
    openGraph: { title: fullTitle, ...(description ? { description } : {}), url: path, siteName: SITE, locale: locale === 'ar' ? 'ar' : locale === 'es' ? 'es' : locale === 'zh' ? 'zh_CN' : 'en', type: 'website', images: [image] },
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

/** A question page, in every language that has it, each pointing to the others. */
export function questionMetadata(slug: string, lang: 'en' | 'ar' | 'es' | 'zh'): Metadata {
  const question = findQuestion(slug)
  if (!question) return {}
  const path = lang === 'en' ? `/questions/${slug}` : `/${lang}/questions/${slug}`
  const metadata = pageMetadata(path, { title: question[lang].q, description: question[lang].short })
  return {
    ...metadata,
    alternates: {
      canonical: path,
      languages: { en: `/questions/${slug}`, ar: `/ar/questions/${slug}`, es: `/es/questions/${slug}`, zh: `/zh/questions/${slug}`, 'x-default': `/questions/${slug}` },
    },
  }
}

/** A mystery page, in every language, each pointing to the others. */
export function mysteryMetadata(slug: string, lang: 'en' | 'ar' | 'es' | 'zh', title: string, description: string, image?: string): Metadata {
  const path = lang === 'en' ? `/mysteries/${slug}` : `/${lang}/mysteries/${slug}`
  const metadata = pageMetadata(path, { title, description, image })
  return {
    ...metadata,
    alternates: {
      canonical: path,
      languages: { en: `/mysteries/${slug}`, ar: `/ar/mysteries/${slug}`, es: `/es/mysteries/${slug}`, zh: `/zh/mysteries/${slug}`, 'x-default': `/mysteries/${slug}` },
    },
  }
}

const readable = (path: string) => {
  const words = (path.split('/').pop() || SITE).replace(/-/g, ' ')
  return words[0].toUpperCase() + words.slice(1)
}
