/**
 * The shared form of a reference page: one object or phenomenon, measured values with their sources, what is
 * known and how, something to try, and where it leads. Pages, language versions, search entries and links are
 * all made from this. To add one: write its entry in solar.ts or cosmos.ts, and give its page file the slug.
 */
export type Lang = 'en' | 'ar' | 'es' | 'zh'
export type Both = { en: string; ar: string; es?: string; zh?: string }
export type Source = [name: string, url: string]
export type LabId = 'world' | 'star' | 'squeeze' | 'horizon' | 'zone' | 'lookback' | 'planets'

export type Fact = {
  label: Both
  value: Both
  note?: Both
}

export type ReferenceText = {
  title: string
  kind: string
  /** One or two sentences that would do as the whole answer. */
  summary: string
  sections: { title: string; body: string[] }[]
  /** Equations and limits, for those who want them. */
  maths: string[]
  /** How we know: seen directly, worked out from a model, and not settled. */
  measured: string[]
  inferred: string[]
  open: string[]
}

export type Reference = {
  slug: string
  group: 'solar-system' | 'stars' | 'galaxies'
  /** Stop in the 3D explorer (/universe#...). */
  explore?: string
  lab?: LabId
  facts: Fact[]
  /** Addresses to continue with, in a sensible order. */
  leads: string[]
  sources: Source[]
  checked: string
  en: ReferenceText
  ar: ReferenceText
  es?: ReferenceText
  zh?: ReferenceText
}
