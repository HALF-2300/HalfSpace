import type { Lang } from '@/data/reference/types'

export const LOCALES = ['en', 'ar', 'es', 'zh'] as const
export type Locale = (typeof LOCALES)[number]

export const LOCALE_META: Record<Locale, { label: string; short: string; html: string; dir: 'ltr' | 'rtl' }> = {
  en: { label: 'English', short: 'EN', html: 'en', dir: 'ltr' },
  ar: { label: 'العربية', short: 'ع', html: 'ar', dir: 'rtl' },
  es: { label: 'Español', short: 'ES', html: 'es', dir: 'ltr' },
  zh: { label: '中文', short: '中文', html: 'zh-CN', dir: 'ltr' },
}

/** Pages that now exist as real translations, not the old mixed-language copies. */
export const TRANSLATED = new Set([
  '/',
  '/planets',
  '/planet-comparison',
  '/solar-system',
  '/solar-system-moons',
  '/dwarf-planets',
  '/sun', '/mercury', '/venus', '/earth', '/moon', '/mars', '/jupiter', '/saturn', '/uranus', '/neptune', '/pluto',
  '/io', '/europa', '/ganymede', '/callisto', '/titan', '/enceladus', '/triton', '/charon', '/phobos', '/deimos',
  '/ceres', '/eris', '/haumea', '/makemake', '/vesta', '/halleys-comet',
  '/sirius', '/betelgeuse', '/proxima-centauri', '/polaris',
  '/andromeda', '/orion-nebula', '/pleiades',
  '/asteroids', '/asteroid-belt', '/comets', '/kuiper-belt', '/oort-cloud',
  '/nebulae', '/star-clusters',
  '/stars', '/neutron-stars', '/black-holes', '/galaxies', '/exoplanets',
  '/tonight',
  '/half',
  '/light-now',
  '/day-on-another-world',
  '/what-if',
  '/you-are-here',
  '/questions',
  '/calendar',
  '/mysteries',
  '/explore',
  '/missions',
  '/sky',
  '/atlas',
  '/labs',
  '/glossary',
  '/timeline',
  '/dark-matter',
  '/dark-energy',
  '/cosmic-oddities',
])

export function localeFromPath(pathname: string | null | undefined): Locale {
  const path = pathname ?? '/'
  if (path === '/ar' || path.startsWith('/ar/')) return 'ar'
  if (path === '/es' || path.startsWith('/es/')) return 'es'
  if (path === '/zh' || path.startsWith('/zh/')) return 'zh'
  return 'en'
}

export function stripLocale(pathname: string): string {
  const locale = localeFromPath(pathname)
  if (locale === 'en') return pathname || '/'
  const rest = pathname.replace(new RegExp(`^/${locale}`), '')
  return rest || '/'
}

function translated(path: string) {
  if (TRANSLATED.has(path)) return true
  if (path.startsWith('/questions/') && TRANSLATED.has('/questions')) return true
  if (path.startsWith('/mysteries/') && TRANSLATED.has('/mysteries')) return true
  return ['/missions/', '/sky/', '/atlas/', '/labs/', '/glossary/'].some((prefix) => path.startsWith(prefix) && TRANSLATED.has(prefix.slice(0, -1)))
}

export function hasLocale(href: string, locale: Locale): boolean {
  if (locale === 'en') return true
  const path = stripLocale(href.split('#')[0] || '/')
  if (locale === 'ar') return true
  return translated(path)
}

/** The same page in another language, or that language’s home page when the page is not ready yet. */
export function localeHref(href: string, locale: Locale): string {
  const target = pageHref(href, locale)
  if (locale !== 'en' && locale !== 'ar' && target === stripLocale(href.split('#')[0] || '/')) return `/${locale}`
  return target
}

/** A link inside the current language when that page exists, otherwise the English page. */
export function pageHref(href: string, locale: Locale): string {
  if (!href.startsWith('/')) return href
  const [path, hash] = href.split('#')
  const bare = stripLocale(path || '/')
  const suffix = hash ? `#${hash}` : ''
  if (locale === 'en' || !hasLocale(bare, locale)) return `${bare}${suffix}`
  if (locale === 'ar') return `${bare === '/' ? '/ar' : `/ar${bare}`}${suffix}`
  return `${bare === '/' ? `/${locale}` : `/${locale}${bare}`}${suffix}`
}

export function prefixFor(locale: Locale): string {
  return locale === 'en' ? '' : `/${locale}`
}

export function isRtl(locale: Locale): boolean {
  return locale === 'ar'
}

export function asLang(locale: Locale): Lang {
  return locale
}

export function pick(lang: Lang, en: string, ar: string, es: string, zh: string): string {
  return lang === 'ar' ? ar : lang === 'es' ? es : lang === 'zh' ? zh : en
}
