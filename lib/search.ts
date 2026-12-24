/**
 * Site search. The index (public/data/search-*.json) is made by scripts/build-search-index.mjs from the same
 * titles, questions and reference entries the pages use, and is fetched the first time search is opened.
 */
export type SearchEntry = { href: string; title: string; about: string; kind: 'topic' | 'question' | 'do' | 'page'; /** Section headings and other words to find it by. */ words?: string; /** Another name that counts as the title. */ aka?: string }

/** Evens out spelling: case, accents, Arabic vowel marks and the letters people type either way. */
export function plain(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{M}|\u0640/gu, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[’'`]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}
/** A word without its commonest endings and, in Arabic, without “the” and its joined prepositions. */
const stem = (word: string) => {
  const arabic = word.replace(/^(وال|بال|كال|فال|لل|ال)(?=.{2})/, '')
  return arabic !== word ? arabic : word.length > 4 ? word.replace(/(ies)$/, 'y').replace(/([^s])s$/, '$1') : word
}
const words = (text: string) => plain(text).split(' ').filter(Boolean).map(stem)

/** True if the words differ by one letter added, missing, changed or swapped with its neighbour. */
export function oneOff(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1 || a === b) return a === b
  let i = 0
  while (i < a.length && i < b.length && a[i] === b[i]) i++
  if (a.slice(i + 1) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i) || a.slice(i) === b.slice(i + 1)) return true
  return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2)
}

const SKIP = new Set('a an and are at be by do does for from how i in is it me of on or the to was what when where which who why will with كم ما ماذا من في على الى عن هل كيف لماذا متي اين هو هي'.split(' ').map(stem))

type Ready = { entry: SearchEntry; title: string[]; about: string[]; more: string[]; whole: string }
export const prepare = (entries: SearchEntry[]): Ready[] => entries.map((entry) => ({ entry, title: words(`${entry.title} ${entry.aka ?? ''}`), about: words(entry.about), more: words(entry.words ?? ''), whole: words(entry.title).join(' ').replace(/^the /, '') }))

/** Best matches first: pages with every meaningful word, then, if those are few, pages that miss one. */
export function find(index: Ready[], query: string, limit = 12): SearchEntry[] {
  const all = words(query)
  const wanted = all.some((word) => !SKIP.has(word)) ? all.filter((word) => !SKIP.has(word)) : all
  if (!wanted.length) return []
  const typed = all.join(' ').replace(/^the /, '')
  const match = (word: string, among: string[], last: boolean) => {
    let best = 0
    for (const other of among) {
      if (other === word) return 1
      if ((last || word.length > 3) && other.startsWith(word)) best = Math.max(best, 0.8)
      else if (word.length > 4 && oneOff(word, other)) best = Math.max(best, 0.5)
    }
    return best
  }
  const scored: [number, SearchEntry][] = []
  for (const { entry, title, about, more, whole } of index) {
    let score = 0
    let missed = 0
    for (const [i, word] of wanted.entries()) {
      const last = i === wanted.length - 1
      const here = Math.max(10 * match(word, title, last), 4 * match(word, more, last), 3 * match(word, about, last))
      if (!here) missed++
      score += here
    }
    if (!score || missed > (wanted.length > 1 ? 1 : 0)) continue
    // A title that is little more than what was typed is probably the page wanted.
    if (whole === typed) score += 12
    else if (whole.startsWith(typed)) score += 6
    score += (4 * wanted.length) / Math.max(title.length, wanted.length) + (entry.kind === 'topic' ? 2 : entry.kind === 'page' ? 0 : 1)
    // A glossary stub should not outrank the full page for the same name.
    if (entry.href.includes('/glossary/')) score -= 16
    scored.push([missed ? score - 1000 : score, entry])
  }
  scored.sort((a, b) => b[0] - a[0])
  const full = scored.filter(([score]) => score > -500).length
  return scored.slice(0, Math.min(limit, full >= 3 ? full : full + 5)).map(([, entry]) => entry)
}
