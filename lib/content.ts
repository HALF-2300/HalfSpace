import type { Lang } from '@/data/reference/types'
import atlasFile from '@/data/content/atlas.json'
import glossaryFile from '@/data/content/glossary.json'
import missionsFile from '@/data/content/missions.json'
import quizzesFile from '@/data/content/quizzes.json'
import scaleFile from '@/data/content/scale.json'
import skyFile from '@/data/content/sky-events.json'
import timelineFile from '@/data/content/timeline.json'
import extraFile from '@/data/content/mysteries-extra.json'
import type { AtlasEntry, GlossaryTerm, MissionCard, QuizPack, SkyEventEntry, TimelineEntry } from '@/data/content/types'
import { MYSTERIES, type Mystery, type PictureKind } from '@/data/mysteries'
import { GUIDES } from '@/data/mysteryGuide'
import { REFERENCES } from '@/data/reference'
import { ECLIPSES, SHOWERS, eclipseTitle } from '@/lib/sky/events'
import { localizeSkyEvent } from '@/lib/sky/skyCopy'
import type { Locale } from '@/lib/locale'

export const MISSIONS = (missionsFile as { missions: MissionCard[] }).missions
const GLOSSARY_SEED = (glossaryFile as { terms: GlossaryTerm[] }).terms

function referenceGlossary(): GlossaryTerm[] {
  return REFERENCES.map((entry) => ({
    id: `ref-${entry.slug}`,
    slug: entry.slug,
    term: { en: entry.en.title, ar: entry.ar.title, es: entry.es?.title ?? entry.en.title, zh: entry.zh?.title ?? entry.en.title },
    definition: { en: entry.en.summary, ar: entry.ar.summary, es: entry.es?.summary ?? entry.en.summary, zh: entry.zh?.summary ?? entry.en.summary },
    aliases: [...new Set([entry.en.title, entry.ar.title, entry.es?.title ?? '', entry.zh?.title ?? '', entry.slug.replace(/-/g, ' ')])].filter((alias) => alias.length > 3),
    sources: entry.sources.map(([name, url]) => ({ name, url })),
  }))
}

/** Glossary JSON first, then reference-page titles and summaries that are already translated. */
export const GLOSSARY: GlossaryTerm[] = [...GLOSSARY_SEED, ...referenceGlossary().filter((term) => !GLOSSARY_SEED.some((seed) => seed.slug === term.slug))]
export const ATLAS_EXTRA = (atlasFile as { entries: AtlasEntry[] }).entries
export const SKY_OVERLAY = (skyFile as { events: SkyEventEntry[] }).events
export const TIMELINE = (timelineFile as { entries: TimelineEntry[] }).entries
export const QUIZ_PACKS = (quizzesFile as unknown as { packs: QuizPack[] }).packs
export const SCALE = scaleFile as {
  cKmS: number
  cSource: string
  stops: { id: string; km: number; href: string; label: Record<Lang, string>; source: string }[]
  rides: { id: string; kmh: number; label: Record<Lang, string> }[]
}

export const findMission = (slug: string) => MISSIONS.find((mission) => mission.slug === slug)
export const findGlossary = (slug: string) => GLOSSARY.find((term) => term.slug === slug)
export const findAtlas = (slug: string) => atlasEntries().find((entry) => entry.slug === slug)
export const findQuizForMystery = (slug: string) => QUIZ_PACKS.find((pack) => pack.mysterySlug === slug)

export function atlasEntries(): AtlasEntry[] {
  const fromReference: AtlasEntry[] = REFERENCES.map((entry) => ({
    id: entry.slug,
    slug: entry.slug,
    href: `/${entry.slug}`,
    sources: entry.sources.map(([name, url]) => ({ name, url })),
    kind: { en: entry.en.kind, ar: entry.ar.kind, es: entry.es?.kind ?? entry.en.kind, zh: entry.zh?.kind ?? entry.en.kind },
    title: { en: entry.en.title, ar: entry.ar.title, es: entry.es?.title ?? entry.en.title, zh: entry.zh?.title ?? entry.en.title },
    summary: { en: entry.en.summary, ar: entry.ar.summary, es: entry.es?.summary ?? entry.en.summary, zh: entry.zh?.summary ?? entry.en.summary },
  }))
  return [...ATLAS_EXTRA, ...fromReference]
}

const SKY_LANGS: Locale[] = ['en', 'ar', 'es', 'zh']

function skyText(title: string, detail: string, field: 'title' | 'detail'): Record<Locale, string> {
  return Object.fromEntries(SKY_LANGS.map((lang) => [lang, localizeSkyEvent({ title, detail }, lang)[field]])) as Record<Locale, string>
}

export function skyEntries(): SkyEventEntry[] {
  if (SKY_OVERLAY.length) return SKY_OVERLAY
  const eclipses: SkyEventEntry[] = ECLIPSES.map((eclipse) => {
    const title = eclipseTitle(eclipse)
    const safety = eclipse.body === 'solar'
      ? eclipse.text.find((line) => /eye|protect/i.test(line)) ?? 'Never look at the Sun without a proper solar filter, including during a partial or annular eclipse.'
      : null
    return {
      id: eclipse.slug,
      slug: eclipse.slug,
      dateUtc: new Date(eclipse.time).toISOString(),
      eventType: 'eclipse',
      title: skyText(title, eclipse.where, 'title'),
      bestViewingRegions: skyText(title, eclipse.where, 'detail'),
      visibilityNote: { en: eclipse.text[0] ?? eclipse.where, ar: eclipse.text[0] ?? eclipse.where, es: eclipse.text[0] ?? eclipse.where, zh: eclipse.text[0] ?? eclipse.where },
      // Safety wording stays in the source language until Agent 2 supplies translations.
      safetyNote: safety ? { en: safety, ar: safety, es: safety, zh: safety } : null,
      sourceUrl: 'https://science.nasa.gov/moon/eclipses/',
    }
  })
  const showers: SkyEventEntry[] = SHOWERS.map((shower) => {
    const title = `${shower.name} meteor shower`
    return {
      id: shower.slug,
      slug: shower.slug,
      dateUtc: '',
      eventType: 'meteors',
      title: skyText(title, shower.constellation, 'title'),
      bestViewingRegions: { en: shower.constellation, ar: shower.constellation, es: shower.constellation, zh: shower.constellation },
      visibilityNote: { en: shower.text[0] ?? shower.active, ar: shower.text[0] ?? shower.active, es: shower.text[0] ?? shower.active, zh: shower.text[0] ?? shower.active },
      safetyNote: null,
      sourceUrl: 'https://www.imo.net/resources/calendar/',
    }
  })
  return [...eclipses, ...showers]
}

export const findSky = (slug: string) => skyEntries().find((event) => event.slug === slug)

const BADGE: Record<PictureKind, 'Photograph' | 'Data plot/map' | 'Simulation' | "Artist's illustration"> = {
  photo: 'Photograph',
  enhanced: 'Photograph',
  map: 'Data plot/map',
  simulation: 'Simulation',
  illustration: "Artist's illustration",
}

export function visualBadge(kind: PictureKind) {
  return BADGE[kind]
}

type Extra = {
  status?: Mystery['status']
  relatedIds?: string[]
  timeline?: Mystery['timeline']
  text?: Partial<Record<Lang, { hypotheses?: string[]; solve?: string }>>
}

export function mysteryExtra(slug: string): Extra {
  return ((extraFile as { entries: Record<string, Extra> }).entries ?? {})[slug] ?? {}
}

export function mysteryView(mystery: Mystery) {
  const extra = mysteryExtra(mystery.slug)
  const guide = GUIDES[mystery.slug]
  const fromGuide = guide ? {
    en: { hypotheses: guide.hypotheses.map((item) => item.name.en), solve: guide.solve.map((item) => item.en).join(' ') },
    ar: { hypotheses: guide.hypotheses.map((item) => item.name.ar), solve: guide.solve.map((item) => item.ar).join(' ') },
    es: { hypotheses: guide.hypotheses.map((item) => item.name.es), solve: guide.solve.map((item) => item.es).join(' ') },
    zh: { hypotheses: guide.hypotheses.map((item) => item.name.zh), solve: guide.solve.map((item) => item.zh).join(' ') },
  } : {}
  return {
    ...mystery,
    status: extra.status ?? guide?.status ?? mystery.status ?? 'longstanding',
    relatedIds: extra.relatedIds ?? guide?.related ?? mystery.relatedIds ?? mystery.more.filter((href) => href.startsWith('/mysteries/')).map((href) => href.slice(11)),
    timeline: extra.timeline ?? guide?.timeline.map((item) => ({ date: item.year, text: item.event })) ?? mystery.timeline ?? [],
    extraText: Object.keys(extra.text ?? {}).length ? extra.text ?? {} : fromGuide,
  }
}

export function loc<T extends Record<Lang, string>>(map: T, lang: Lang) {
  return map[lang] || map.en
}
