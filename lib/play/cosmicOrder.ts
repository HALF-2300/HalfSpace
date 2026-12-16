/**
 * Cosmic Order: one puzzle a day, the same for everyone. Five things to put in order, from values in
 * NASA's fact sheets and well-established dates. Pure functions, tested in tests/play.test.ts.
 */
type Item = [en: string, ar: string, value: number]
export type Lang = 'en' | 'ar'
type Text = Record<Lang, string>
type Round = {
  id: string
  title: Text
  /** What belongs at the top and at the bottom. */
  ends: [Text, Text]
  /** Smallest allowed ratio between neighbours (or difference, for years), so that no pair is a coin toss. */
  gap: number
  format: (value: number, lang: Lang) => string
  items: Item[]
}

const number = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2 })
const unit = (en: string, ar: string) => (n: number, lang: Lang) => `${number(n)} ${lang === 'ar' ? ar : en}`
const span = (days: number, lang: Lang) => (days < 1000 ? unit('days', 'يوم')(days, lang) : unit('years', 'سنة')(Math.round((days / 365.25) * 10) / 10, lang))
const distance = (ly: number, lang: Lang) =>
  ly < 0.001 ? (lang === 'ar' ? 'ثانية ضوئية تقريبًا' : 'about 1 light-second') : ly >= 1e6 ? unit('million light-years', 'مليون سنة ضوئية')(ly / 1e6, lang) : unit('light-years', 'سنة ضوئية')(ly, lang)

export const ROUNDS: Round[] = [
  {
    id: 'size', gap: 1.06, format: unit('km across', 'كم قطرًا'),
    title: { en: 'Put these worlds in order of size', ar: 'رتّب هذه العوالم حسب الحجم' },
    ends: [{ en: 'Smallest', ar: 'الأصغر' }, { en: 'Largest', ar: 'الأكبر' }],
    items: [
      ['Ceres', 'سيريس', 939], ['Pluto', 'بلوتو', 2377], ['The Moon', 'القمر', 3475], ['Mercury', 'عطارد', 4879], ['Ganymede', 'غانيميد', 5268], ['Mars', 'المريخ', 6792], ['Venus', 'الزهرة', 12104],
      ['Neptune', 'نبتون', 49528], ['Saturn', 'زحل', 120536], ['Jupiter', 'المشتري', 142984], ['The Sun', 'الشمس', 1392700], ['Europa', 'أوروبا', 3122],
    ],
  },
  {
    id: 'year', gap: 1.1, format: span,
    title: { en: 'Which one goes around the Sun fastest?', ar: 'أيها أسرع دورانًا حول الشمس؟' },
    ends: [{ en: 'Shortest year', ar: 'أقصر سنة' }, { en: 'Longest year', ar: 'أطول سنة' }],
    items: [
      ['Mercury', 'عطارد', 88], ['Venus', 'الزهرة', 224.7], ['Earth', 'الأرض', 365.25], ['Mars', 'المريخ', 687], ['Ceres', 'سيريس', 1682], ['Jupiter', 'المشتري', 4331], ['Saturn', 'زحل', 10747],
      ['Uranus', 'أورانوس', 30589], ['Neptune', 'نبتون', 59800], ['Pluto', 'بلوتو', 90560],
    ],
  },
  {
    id: 'spin', gap: 1.06, format: (n, lang) => (n < 100 ? unit('hours', 'ساعة')(n, lang) : unit('days', 'يوم')(Math.round((n / 23.934) * 10) / 10, lang)),
    title: { en: 'Which one spins fastest?', ar: 'أيها أسرع دورانًا حول نفسه؟' },
    ends: [{ en: 'Fastest turn', ar: 'الأسرع' }, { en: 'Slowest turn', ar: 'الأبطأ' }],
    items: [
      ['Jupiter', 'المشتري', 9.9], ['Saturn', 'زحل', 10.7], ['Neptune', 'نبتون', 16.1], ['Uranus', 'أورانوس', 17.2], ['Mars', 'المريخ', 24.6], ['Pluto', 'بلوتو', 153.3], ['The Moon', 'القمر', 655.7],
      ['Mercury', 'عطارد', 1407.6], ['Venus', 'الزهرة', 5832.5], ['Ceres', 'سيريس', 9.07],
    ],
  },
  {
    id: 'gravity', gap: 1.08, format: unit('m/s²', 'م/ث²'),
    title: { en: 'Where would you feel lightest?', ar: 'أين ستشعر بأنك أخف؟' },
    ends: [{ en: 'Weakest gravity', ar: 'أضعف جاذبية' }, { en: 'Strongest gravity', ar: 'أقوى جاذبية' }],
    items: [
      ['Ceres', 'سيريس', 0.28], ['Pluto', 'بلوتو', 0.62], ['Titan', 'تيتان', 1.35], ['The Moon', 'القمر', 1.62], ['Mars', 'المريخ', 3.71], ['Venus', 'الزهرة', 8.87], ['Earth', 'الأرض', 9.8], ['Neptune', 'نبتون', 11], ['Jupiter', 'المشتري', 23.1], ['The Sun', 'الشمس', 274],
    ],
  },
  {
    id: 'distance', gap: 1.2, format: distance,
    title: { en: 'Which one is closest to Earth?', ar: 'أيها أقرب إلى الأرض؟' },
    ends: [{ en: 'Closest', ar: 'الأقرب' }, { en: 'Farthest', ar: 'الأبعد' }],
    items: [
      ['The Moon', 'القمر', 4.06e-8], ['Proxima Centauri', 'بروكسيما سنتوري', 4.24], ['Sirius', 'الشعرى اليمانية', 8.6], ['Vega', 'النسر الواقع', 25], ['The Pleiades', 'الثريا', 444], ['Orion Nebula', 'سديم الجبار', 1344],
      ['Centre of the Milky Way', 'مركز درب التبانة', 26700], ['Large Magellanic Cloud', 'سحابة ماجلان الكبرى', 160000], ['Andromeda galaxy', 'مجرة أندروميدا', 2.5e6], ['Galaxy M87', 'المجرة M87', 53.5e6],
    ],
  },
  {
    id: 'history', gap: 3, format: (n) => String(n),
    title: { en: 'What happened first?', ar: 'ما الذي حدث أولًا؟' },
    ends: [{ en: 'Earliest', ar: 'الأقدم' }, { en: 'Latest', ar: 'الأحدث' }],
    items: [
      ['Galileo points a telescope at Jupiter', 'غاليليو يوجّه تلسكوبًا إلى المشتري', 1610], ['Uranus is discovered', 'اكتشاف أورانوس', 1781], ['Neptune is discovered', 'اكتشاف نبتون', 1846], ['Pluto is discovered', 'اكتشاف بلوتو', 1930],
      ['First satellite, Sputnik 1', 'أول قمر صناعي، سبوتنيك 1', 1957], ['First person in space', 'أول إنسان في الفضاء', 1961], ['First people on the Moon', 'أول إنسان على القمر', 1969], ['Voyager 1 is launched', 'إطلاق فوياجر 1', 1977],
      ['Hubble telescope is launched', 'إطلاق تلسكوب هابل', 1990], ['First crew on the space station', 'أول طاقم في محطة الفضاء', 2000], ['New Horizons flies past Pluto', 'نيو هورايزنز تمر قرب بلوتو', 2015], ['First picture of a black hole', 'أول صورة لثقب أسود', 2019],
    ],
  },
  {
    id: 'heat', gap: 12, format: unit('°C', '°م'),
    title: { en: 'From coldest to hottest, on average', ar: 'من الأبرد إلى الأشد حرارة في المتوسط' },
    ends: [{ en: 'Coldest', ar: 'الأبرد' }, { en: 'Hottest', ar: 'الأشد حرارة' }],
    items: [
      ['Pluto', 'بلوتو', -225], ['Neptune', 'نبتون', -200], ['Saturn', 'زحل', -140], ['Jupiter', 'المشتري', -110], ['Mars', 'المريخ', -65], ['Earth', 'الأرض', 15], ['Mercury', 'عطارد', 167], ['Venus', 'الزهرة', 464], ['Surface of the Sun', 'سطح الشمس', 5500],
    ],
  },
]
const BY_DIFFERENCE = new Set(['history', 'heat'])

export const SIZE = 5
export const TRIES = 4
const FIRST_DAY = Date.UTC(2026, 11, 14)

/** The puzzle's number: changes at midnight where the player is. */
export const puzzleNumber = (now: Date) => Math.max(1, Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - FIRST_DAY) / 86_400_000) + 1)

/** Small seeded random numbers, so that everyone gets the same puzzle. */
function seeded(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
function shuffle<T>(list: T[], random: () => number): T[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export type Puzzle = { number: number; round: Round; /** In the right order. */ answer: Item[]; /** Positions in `answer`, as first shown. */ start: number[] }

export function puzzle(number: number): Puzzle {
  const round = ROUNDS[(number - 1) % ROUNDS.length]
  const random = seeded(number)
  const apart = (a: Item, b: Item) => (BY_DIFFERENCE.has(round.id) ? Math.abs(a[2] - b[2]) >= round.gap : Math.max(a[2], b[2]) / Math.min(a[2], b[2]) >= round.gap)
  const picked: Item[] = []
  for (const item of shuffle(round.items, random)) if (picked.length < SIZE && picked.every((other) => apart(item, other))) picked.push(item)
  const answer = picked.sort((a, b) => a[2] - b[2])
  // Never start solved, or with more than one already in place.
  let start = answer.map((_, i) => i)
  while (marks(start).filter(Boolean).length > 1) start = shuffle(start, random)
  return { number, round, answer, start }
}

export const marks = (order: number[]) => order.map((item, position) => item === position)

export function shareText(number: number, rows: boolean[][], lang: Lang, url: string) {
  const solved = rows[rows.length - 1]?.every(Boolean)
  return [`${lang === 'ar' ? 'ترتيب الكون' : 'Cosmic Order'} ${number} · ${solved ? rows.length : 'X'}/${TRIES}`, ...rows.map((row) => row.map((ok) => (ok ? '🪐' : '⚫')).join('')), url].join('\n')
}

export type Saved = { number: number; order: number[]; rows: boolean[][]; streak: number; best: number; played: number; won: number; lastWin: number }
export const EMPTY: Saved = { number: 0, order: [], rows: [], streak: 0, best: 0, played: 0, won: 0, lastWin: 0 }

/** Reads saved progress, ignoring anything damaged. */
export function readSaved(raw: string | null): Saved {
  try {
    const value = JSON.parse(raw ?? 'null')
    const count = (n: unknown) => (typeof n === 'number' && Number.isInteger(n) && n >= 0 ? n : 0)
    const order: number[] = Array.isArray(value.order) && [...value.order].sort().join() === '0,1,2,3,4' ? value.order : []
    const rows: boolean[][] = Array.isArray(value.rows) && value.rows.length <= TRIES && value.rows.every((r: unknown) => Array.isArray(r) && r.length === SIZE && r.every((x) => typeof x === 'boolean')) ? value.rows : []
    return { number: order.length ? count(value.number) : 0, order, rows: order.length ? rows : [], streak: count(value.streak), best: count(value.best), played: count(value.played), won: count(value.won), lastWin: count(value.lastWin) }
  } catch {
    return EMPTY
  }
}

export function guess(saved: Saved): Saved {
  const row = marks(saved.order)
  const rows = [...saved.rows, row]
  const won = row.every(Boolean)
  const over = won || rows.length >= TRIES
  const streak = won ? (saved.lastWin === saved.number - 1 ? saved.streak + 1 : 1) : over ? 0 : saved.streak
  return { ...saved, rows, streak, best: Math.max(saved.best, streak), played: saved.played + (over ? 1 : 0), won: saved.won + (won ? 1 : 0), lastWin: won ? saved.number : saved.lastWin }
}
