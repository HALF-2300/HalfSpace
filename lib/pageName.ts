import arabicMeta from '@/data/arabicMeta.json'
import { findJourney } from '@/data/journeys'
import { PAGE_META } from '@/data/pageMeta'
import { findQuestion } from '@/data/questions'
import { findReference } from '@/data/reference'
import type { Lang } from '@/data/reference/types'
import { arabicHref } from './arabicHref'
import { pageHref } from './locale'

/** The address and a readable name of a page of this site, in the wanted language where it exists in it. */
export function pageLink(href: string, lang: Lang): { href: string; name: string; about?: string } {
  const [path] = href.split('#')
  const to = lang === 'ar' ? arabicHref(href) : pageHref(href, lang)
  const slug = path.split('/').pop()!
  const question = path.startsWith('/questions/') ? findQuestion(slug) : undefined
  if (question) {
    const text = lang === 'ar' ? question.ar : question.en
    return { href: to, name: text.q, about: text.short }
  }
  const journey = path.startsWith('/journeys/') ? findJourney(slug) : undefined
  if (journey) {
    const text = lang === 'ar' ? journey.ar : journey.en
    return { href: to, name: text.title, about: text.summary }
  }
  const reference = findReference(path.slice(1))
  if (reference) return { href: to, name: (reference[lang] ?? reference.en).title, about: (reference[lang] ?? reference.en).summary }
  const meta = (arabicMeta as Record<string, string[]>)[to] ?? PAGE_META[path]
  return { href: to, name: meta?.[0] ?? slug.replace(/-/g, ' '), about: meta?.[1] }
}
