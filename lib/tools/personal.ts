/**
 * Your age, your weight and your birthday Moon. Pure functions, tested in tests/personal.test.ts.
 * Years: sidereal orbital periods. Gravity: at the equator, relative to Earth (NASA planetary fact sheets).
 */
import { DAY, moonPhaseName, moonState } from '../sky/astro.ts'
import { moonPhases } from '../sky/events.ts'

export type Lang = 'en' | 'ar'
export type World = { id: string; name: Record<Lang, string>; color: string; days?: number; gravity?: number }

export const WORLDS: World[] = [
  { id: 'mercury', name: { en: 'Mercury', ar: 'عطارد' }, color: '#b5a89a', days: 87.969, gravity: 0.378 },
  { id: 'venus', name: { en: 'Venus', ar: 'الزهرة' }, color: '#f0dca8', days: 224.701, gravity: 0.907 },
  { id: 'earth', name: { en: 'Earth', ar: 'الأرض' }, color: '#4ea8ff', days: 365.2425, gravity: 1 },
  { id: 'moon', name: { en: 'The Moon', ar: 'القمر' }, color: '#c9ccd6', gravity: 0.166 },
  { id: 'mars', name: { en: 'Mars', ar: 'المريخ' }, color: '#e0734d', days: 686.98, gravity: 0.377 },
  { id: 'jupiter', name: { en: 'Jupiter', ar: 'المشتري' }, color: '#d9b38c', days: 4332.589, gravity: 2.36 },
  { id: 'saturn', name: { en: 'Saturn', ar: 'زحل' }, color: '#f0d79a', days: 10_759.22, gravity: 0.916 },
  { id: 'uranus', name: { en: 'Uranus', ar: 'أورانوس' }, color: '#a8e6ea', days: 30_685.4, gravity: 0.889 },
  { id: 'neptune', name: { en: 'Neptune', ar: 'نبتون' }, color: '#6f97ff', days: 60_189, gravity: 1.12 },
  { id: 'pluto', name: { en: 'Pluto', ar: 'بلوتو' }, color: '#d8c3a5', days: 90_560, gravity: 0.071 },
]

/** A date typed as YYYY-MM-DD, at noon UTC. Null unless it is a real date from 1900 until today. */
export function parseBirthDate(text: string, now: number): number | null {
  const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text)
  if (!parts) return null
  const [year, month, day] = parts.slice(1).map(Number)
  const time = Date.UTC(year, month - 1, day, 12)
  const date = new Date(time)
  if (date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day || year < 1900 || time > now + DAY) return null
  return time
}

export type PlanetAge = { world: World; age: number; next: number; nextAge: number }
export function ages(birth: number, now: number): PlanetAge[] {
  return WORLDS.filter((world) => world.days).map((world) => {
    const age = Math.max(0, (now - birth) / DAY / world.days!)
    const nextAge = Math.floor(age) + 1
    return { world, age, nextAge, next: birth + nextAge * world.days! * DAY }
  })
}

/** Weight as a bathroom scale would show it, and how high a 45 cm jump on Earth would go. */
export const weights = (onEarth: number) =>
  WORLDS.filter((world) => world.gravity).map((world) => ({ world, weight: onEarth * world.gravity!, jumpCm: 45 / world.gravity! }))

const PHASE_AR: Record<string, string> = {
  'New Moon': 'محاق', 'Waxing crescent': 'هلال متزايد', 'First quarter': 'تربيع أول', 'Waxing gibbous': 'أحدب متزايد',
  'Full Moon': 'بدر', 'Waning gibbous': 'أحدب متناقص', 'Last quarter': 'تربيع أخير', 'Waning crescent': 'هلال متناقص',
}
export const phaseName = (elongation: number, lang: Lang) => {
  const name = moonPhaseName(elongation)
  return lang === 'ar' ? PHASE_AR[name] : name
}

export function birthMoon(birth: number) {
  const { illuminated, waxing, elongation, km } = moonState(birth)
  return { illuminated, waxing, elongation, km }
}

/** The next birthdays that fall on the date of a full Moon (in UTC). A 29 February birthday counts in leap years. */
export function fullMoonBirthdays(birth: number, now: number, count = 3): number[] {
  const date = new Date(birth)
  const out: number[] = []
  for (let year = new Date(now).getUTCFullYear(); out.length < count && year < new Date(now).getUTCFullYear() + 80; year++) {
    const start = Date.UTC(year, date.getUTCMonth(), date.getUTCDate())
    if (new Date(start).getUTCDate() !== date.getUTCDate() || start + DAY < now) continue
    if (moonPhases(180, start - 3 * DAY, start + 4 * DAY).some((t) => t >= start && t < start + DAY)) out.push(start)
  }
  return out
}
