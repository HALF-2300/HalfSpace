/**
 * A made-up planet around a Sun-like star. Numbers follow Newtonian gravity and the inverse-square
 * law of sunlight. Surface temperature is a teaching model: equilibrium temperature plus a simple
 * greenhouse term. It is not a climate simulation.
 */

export const G = 6.6743e-11
export const EARTH = { mass: 5.972e24, radius: 6_371_000, yearDays: 365.256, tempK: 288 }
export const SUN = { mass: 1.9885e30, mu: 1.32712440018e20, au: 1.495978707e11 }

export type PlanetDesign = {
  name: string
  massEarth: number
  radiusEarth: number
  distanceAu: number
  albedo: number
  pressureBar: number
  greenhouse: number
  water: number
}

export const DEFAULT_PLANET: PlanetDesign = {
  name: 'New world',
  massEarth: 1,
  radiusEarth: 1,
  distanceAu: 1,
  albedo: 0.3,
  pressureBar: 1,
  greenhouse: 33,
  water: 0.7,
}

export function gravity(p: PlanetDesign) {
  const m = p.massEarth * EARTH.mass
  const r = p.radiusEarth * EARTH.radius
  return (G * m) / (r * r)
}

export function escapeSpeed(p: PlanetDesign) {
  const m = p.massEarth * EARTH.mass
  const r = p.radiusEarth * EARTH.radius
  return Math.sqrt((2 * G * m) / r)
}

export function density(p: PlanetDesign) {
  const m = p.massEarth * EARTH.mass
  const r = p.radiusEarth * EARTH.radius
  return m / ((4 / 3) * Math.PI * r ** 3)
}

export function yearDays(p: PlanetDesign) {
  return EARTH.yearDays * p.distanceAu ** 1.5
}

export function insolation(p: PlanetDesign) {
  return 1 / (p.distanceAu * p.distanceAu)
}

/** Equilibrium temperature of a rapidly spinning sphere, kelvin. Earth with albedo 0.3 is about 255 K. */
export function equilibriumK(p: PlanetDesign) {
  return 278.3 * insolation(p) ** 0.25 * (1 - p.albedo) ** 0.25
}

export function surfaceK(p: PlanetDesign) {
  const air = Math.max(0, Math.min(1.4, Math.log10(1 + p.pressureBar * 9)))
  return equilibriumK(p) + p.greenhouse * air
}

export type Verdict = {
  gravity: number
  escape: number
  density: number
  yearDays: number
  insolation: number
  equilibriumK: number
  surfaceK: number
  liquidWater: boolean
  walkable: boolean
  thickAir: boolean
  habitable: boolean
  reasons: string[]
}

export function judge(p: PlanetDesign): Verdict {
  const g = gravity(p)
  const t = surfaceK(p)
  const liquidWater = p.water > 0.05 && p.pressureBar >= 0.006 && t > 273 && t < 373
  const gEarth = g / 9.81
  const canWalk = gEarth >= 0.3 && gEarth <= 2.2
  const thickAir = p.pressureBar >= 0.5 && p.pressureBar <= 2.5
  const reasons: string[] = []
  if (!liquidWater) reasons.push(t <= 273 ? 'frozen' : t >= 373 ? 'boiling' : p.pressureBar < 0.006 ? 'air-too-thin' : 'dry')
  if (!canWalk) reasons.push(gEarth < 0.3 ? 'gravity-weak' : 'gravity-strong')
  if (!thickAir) reasons.push(p.pressureBar < 0.5 ? 'need-air' : 'air-crushing')
  return {
    gravity: g,
    escape: escapeSpeed(p),
    density: density(p),
    yearDays: yearDays(p),
    insolation: insolation(p),
    equilibriumK: equilibriumK(p),
    surfaceK: t,
    liquidWater,
    walkable: canWalk,
    thickAir,
    habitable: liquidWater && canWalk && thickAir,
    reasons,
  }
}

export type Colony = {
  people: number
  food: number
  air: number
  power: number
  day: number
  log: string[]
}

export function startColony(): Colony {
  return { people: 12, food: 40, air: 40, power: 30, day: 0, log: [] }
}

/** One settlement day. A habitable world can grow; a hostile one spends stores to stay alive. */
export function colonyDay(colony: Colony, verdict: Verdict, work: { farms: number; plants: number; panels: number }): Colony {
  const farms = Math.max(0, work.farms)
  const plants = Math.max(0, work.plants)
  const panels = Math.max(0, work.panels)
  const foodGain = verdict.liquidWater ? farms * 6 : farms * 1.5
  const airGain = verdict.thickAir ? plants * 5 : plants * 1
  const powerGain = panels * 4 * Math.min(1.4, verdict.insolation)
  const food = colony.food + foodGain - colony.people * 0.8
  const air = colony.air + airGain - colony.people * 0.5
  const power = colony.power + powerGain - colony.people * 0.3 - farms - plants
  let people = colony.people
  const log = [...colony.log]
  if (food < 0 || air < 0 || power < 0) {
    people = Math.max(0, people - 2)
    log.push('shortage')
  } else if (verdict.habitable && food > 20 && air > 20 && people < 400) {
    people += 1
    log.push('grew')
  }
  return {
    people,
    food: Math.max(0, food),
    air: Math.max(0, air),
    power: Math.max(0, power),
    day: colony.day + 1,
    log: log.slice(-12),
  }
}

export function encodePlanet(p: PlanetDesign) {
  return btoa(unescape(encodeURIComponent(JSON.stringify(p))))
}

export function decodePlanet(raw: string | null): PlanetDesign | null {
  if (!raw) return null
  try {
    const value = JSON.parse(decodeURIComponent(escape(atob(raw)))) as Partial<PlanetDesign>
    if (typeof value.massEarth !== 'number' || typeof value.radiusEarth !== 'number') return null
    return { ...DEFAULT_PLANET, ...value, name: String(value.name ?? DEFAULT_PLANET.name).slice(0, 32) }
  } catch {
    return null
  }
}
