/**
 * The shared structure of a guided journey. A journey is a list of steps; each step asks a question,
 * gives the visitor something to do, and explains it at three depths. The text lives here in both
 * languages; the thing to do is named by `activity` and built in components/journeys/activities.
 *
 * New journey: add a file like earthMoon.ts, list it in index.ts, add its title to data/pageMeta.ts and
 * scripts/apply-page-metadata.mjs. Pages, progress, sitemap and links follow from that.
 */
export type Lang = 'en' | 'ar'
export type ActivityId = 'distance' | 'drop' | 'landing' | 'review' | 'design' | 'throw' | 'height' | 'push' | 'transfer'

export type StepText = {
  /** Short, for the progress bar. */
  nav: string
  title: string
  question: string
  /** Discover: the idea in a sentence or two, always shown. */
  discover: string
  /** Understand: how it works and what follows. */
  understand: string[]
  /** Investigate: equations, assumptions and limits. */
  investigate: string[]
}

export type Step = {
  id: string
  activity: ActivityId
  /** A guess to make before trying it. */
  predict?: { answer: number } & Record<Lang, { q: string; options: string[]; why: string }>
  sources: [name: string, url: string][]
} & Record<Lang, StepText>

export type Journey = {
  slug: string
  minutes: number
  /** Square picture for the list of journeys. */
  image: string
  en: { title: string; summary: string; question: string; end: string }
  ar: { title: string; summary: string; question: string; end: string }
  steps: Step[]
  /** Where to go afterwards: question or page addresses. */
  next: { href: string; en: string; ar: string; why: { en: string; ar: string } }[]
}
