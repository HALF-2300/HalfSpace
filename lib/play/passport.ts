/** A local space passport: stamps and a short history, kept in this browser only. */

export const PASSPORT_KEY = 'halfspace_passport'

export type StampId =
  | 'universe'
  | 'moon'
  | 'gravity'
  | 'daily'
  | 'light'
  | 'rocket'
  | 'planet'
  | 'mars'
  | 'station'
  | 'telescope'
  | 'blackhole'
  | 'tonight'
  | 'echo'
  | 'spectrum'

export type Stamp = { id: StampId; at: string; detail: string }
export type Passport = { name: string; stamps: Stamp[]; visits: { href: string; at: string }[] }

export const STAMPS: { id: StampId; href: string; en: string; ar: string }[] = [
  { id: 'universe', href: '/universe', en: 'Flew the universe', ar: 'حلّق في الكون' },
  { id: 'moon', href: '/journeys/earth-and-moon', en: 'Landed on the Moon', ar: 'هبط على القمر' },
  { id: 'gravity', href: '/play/gravity', en: 'Bent a path with gravity', ar: 'حنى مسارًا بالجاذبية' },
  { id: 'daily', href: '/play/daily', en: 'Solved Cosmic Order', ar: 'حلّ ترتيب الكون' },
  { id: 'light', href: '/play/light-speed', en: 'Rode a beam of light', ar: 'ركب شعاع ضوء' },
  { id: 'rocket', href: '/play/rocket', en: 'Reached orbit', ar: 'بلغ المدار' },
  { id: 'planet', href: '/play/planet', en: 'Made a world', ar: 'صنع عالمًا' },
  { id: 'mars', href: '/play/mars', en: 'Drove on Mars', ar: 'قاد على المريخ' },
  { id: 'station', href: '/play/station', en: 'Worked on the station', ar: 'عمل في المحطة' },
  { id: 'telescope', href: '/play/telescope', en: 'Found a night-sky target', ar: 'وجد هدفًا في سماء الليل' },
  { id: 'blackhole', href: '/space/black-hole-lab', en: 'Studied a black hole', ar: 'درس ثقبًا أسود' },
  { id: 'tonight', href: '/tonight', en: 'Looked up tonight', ar: 'نظر إلى سماء الليلة' },
  { id: 'echo', href: '/play/echo', en: 'Timed a Moon echo', ar: 'قاس صدى القمر' },
  { id: 'spectrum', href: '/play/spectrum', en: 'Read the light of a star', ar: 'قرأ ضوء نجم' },
]

export const EMPTY: Passport = { name: 'Explorer', stamps: [], visits: [] }

export function readPassport(raw: string | null): Passport {
  try {
    const value = JSON.parse(raw ?? 'null') as Partial<Passport> | null
    if (!value || typeof value !== 'object') return { ...EMPTY, stamps: [], visits: [] }
    const stamps = Array.isArray(value.stamps)
      ? value.stamps.filter((s): s is Stamp => !!s && STAMPS.some((known) => known.id === s.id) && typeof s.at === 'string')
      : []
    const visits = Array.isArray(value.visits)
      ? value.visits.filter((v) => v && typeof v.href === 'string' && typeof v.at === 'string').slice(-40)
      : []
    return { name: typeof value.name === 'string' && value.name.trim() ? value.name.trim().slice(0, 24) : 'Explorer', stamps, visits }
  } catch {
    return { ...EMPTY, stamps: [], visits: [] }
  }
}

export function withStamp(passport: Passport, id: StampId, detail: string, at = new Date().toISOString()): Passport {
  if (passport.stamps.some((s) => s.id === id)) {
    return { ...passport, stamps: passport.stamps.map((s) => (s.id === id ? { ...s, at, detail } : s)) }
  }
  return { ...passport, stamps: [...passport.stamps, { id, at, detail }] }
}

export function withVisit(passport: Passport, href: string, at = new Date().toISOString()): Passport {
  return { ...passport, visits: [...passport.visits.filter((v) => v.href !== href), { href, at }].slice(-40) }
}

export function loadPassport(): Passport {
  try {
    return readPassport(localStorage.getItem(PASSPORT_KEY))
  } catch {
    return { ...EMPTY, stamps: [], visits: [] }
  }
}

export function savePassport(passport: Passport) {
  try {
    localStorage.setItem(PASSPORT_KEY, JSON.stringify(passport))
  } catch {
    // The visit still counts on this page; it just will not be remembered.
  }
}

export function stamp(id: StampId, detail: string) {
  savePassport(withStamp(loadPassport(), id, detail))
}

export function rememberVisit(href: string) {
  savePassport(withVisit(loadPassport(), href))
}
