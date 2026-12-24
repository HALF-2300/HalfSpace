/**
 * Content schemas for Agent 2 (Curator & Editor).
 * Agent 1 templates read these files. Do not put UI chrome here.
 * Every prose field is a 4-language record: en, ar, es, zh.
 */
import type { Lang } from '@/data/reference/types'

export type LocaleText = Record<Lang, string>
export type LocaleList = Record<Lang, string[]>
export type SourceRef = { name: string; url: string }

/** Visual badge shown on mystery pictures. */
export type VisualBadge = 'Photograph' | 'Data plot/map' | 'Simulation' | "Artist's illustration"

export type MysteryStatusTag = 'debate' | 'narrowing' | 'longstanding'

export type MysteryMilestone = {
  /** ISO date or year, e.g. "1998" or "2015-09-14". */
  date: string
  text: LocaleText
}

export type MysteryEntry = {
  id: string
  slug: string
  room: 'unseen' | 'signals' | 'visitors' | 'home' | 'life'
  status: MysteryStatusTag
  question: LocaleText
  shortAnswer: LocaleText
  known: LocaleList
  open: LocaleList
  hypotheses: LocaleList
  solve: LocaleText
  timeline: MysteryMilestone[]
  visual: {
    src: string
    badge: VisualBadge
    credit: string
    href: string
    caption: LocaleText
    alt: LocaleText
  }
  sources: SourceRef[]
  relatedIds: string[]
}

export type MissionStatus = 'planned' | 'active' | 'completed'

export type MissionCard = {
  id: string
  slug: string
  agency: string
  status: MissionStatus
  /** ISO date of launch when known, otherwise null. */
  launchDate: string | null
  launchLabel: LocaleText
  /** ISO-8601 instant used by live countdown tiles. A date-only value is treated as 00:00 UTC. Null hides the countdown. */
  nextMilestoneDate: string | null
  nextMilestoneLabel: LocaleText
  keyTargets: LocaleList
  /** Official mission page. This is the source URL Agent 2 should keep current. */
  officialUrl: string
  name: LocaleText
  summary: LocaleText
}

export type SkyEventType = 'eclipse' | 'meteors' | 'moon' | 'planet' | 'season' | 'other'

export type SkyEventEntry = {
  id: string
  slug: string
  /** Event instant in UTC, ISO-8601. */
  dateUtc: string
  eventType: SkyEventType
  title: LocaleText
  bestViewingRegions: LocaleText
  visibilityNote: LocaleText
  /** Required for solar eclipses; otherwise null. */
  safetyNote: LocaleText | null
  sourceUrl: string
}

export type AtlasEntry = {
  id: string
  slug: string
  kind: LocaleText
  title: LocaleText
  summary: LocaleText
  href: string
  sources: SourceRef[]
}

export type GlossaryTerm = {
  id: string
  slug: string
  term: LocaleText
  definition: LocaleText
  aliases: string[]
  sources: SourceRef[]
}

export type TimelineEntry = {
  id: string
  date: string
  title: LocaleText
  summary: LocaleText
  href: string
  sourceUrl: string
}

export type QuizPack = {
  id: string
  /** Exactly three existing slugs from data/questions.ts. */
  questionSlugs: [string, string, string]
  /** When set, mystery pages render this pack as the inline check. */
  mysterySlug?: string
  /** Matching play or lab route, without a locale prefix. */
  playHref?: string
}

export type TodaySnapshot = {
  fetchedAt: string
  apod: {
    title: string
    date: string
    explanation: string
    imageUrl: string
    pageUrl: string
    credit: string
    fallback: boolean
  }
  neo: {
    name: string
    approachUtc: string
    missKm: number | null
    diameterM: number | null
    hazardous: boolean | null
    sourceUrl: string
    fallback: boolean
  }
  weather: {
    flares: { id: string; classType: string; beginUtc: string }[]
    cmes: { id: string; startUtc: string }[]
    sourceUrl: string
    fallback: boolean
  }
}

export type ExoplanetSnapshot = {
  fetchedAt: string
  sourceUrl: string
  fallback: boolean
  planets: {
    name: string
    host: string
    year: number | null
    radiusEarth: number | null
    massEarth: number | null
    periodDays: number | null
    distancePc: number | null
  }[]
}
