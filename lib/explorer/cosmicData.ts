import { galacticToWorld, LY_PER_PC, raDecToWorld } from './cosmic'
import type { Vec3 } from './ephemeris'
import type { Source } from './catalog'

/**
 * Loads the catalogues written by scripts/fetch-cosmos-data.mjs (public/data/cosmos) and
 * decodes them for drawing. Every file records its own sources; nothing here is invented.
 */

export interface PlanetRow {
  name: string
  periodDays: number | null
  radiusEarth: number | null
  massEarth: number | null
  discovered: number | null
  method: string
}

export interface StarRecord {
  index: number
  name: string | null
  designation: string
  sp: string | null
  /** Apparent V magnitude from Earth (Gaia G where V is missing). */
  v: number | null
  absMag: number | null
  bv: number | null
  distanceLy: number
  kind: 'star' | 'white dwarf' | 'brown dwarf'
  planets: PlanetRow[] | null
  planetHost: string | null
  /** World frame, light-years from the Sun. */
  position: Vec3
}

export interface SkyStar {
  name: string | null
  designation: string
  v: number
  bv: number | null
  direction: Vec3
}

export interface StarCatalogue {
  stars: StarRecord[]
  sky: SkyStar[]
  sources: Source[]
  generated: string
}

async function getJson<T>(name: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(`/data/cosmos/${name}`, { signal })
  if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`)
  return (await response.json()) as T
}

const KINDS: StarRecord['kind'][] = ['star', 'white dwarf', 'brown dwarf']

export async function loadStars(signal: AbortSignal): Promise<StarCatalogue> {
  const file = await getJson<{
    sources: Source[]
    generated: string
    stars: [number, number, number, number | null, number | null, string | null, string, string | null, number | null, number, number, unknown[][] | null, string | null][]
    sky: [number, number, number, number | null, string | null, string, string | null][]
  }>('stars.json', signal)
  const stars = file.stars.map(([x, y, z, absMag, bv, name, designation, sp, v, distanceLy, kind, planets, planetHost], index) => ({
    index,
    name,
    designation,
    sp,
    v,
    absMag,
    bv,
    distanceLy,
    kind: KINDS[kind] ?? 'star',
    planets: planets
      ? planets.map(([name, periodDays, radiusEarth, massEarth, discovered, method]) => ({
          name: String(name),
          periodDays: periodDays as number | null,
          radiusEarth: radiusEarth as number | null,
          massEarth: massEarth as number | null,
          discovered: discovered as number | null,
          method: String(method),
        }))
      : null,
    planetHost,
    position: galacticToWorld([x, y, z]),
  }))
  const sky = file.sky.map(([ra, dec, v, bv, name, designation]) => ({ name, designation, v, bv, direction: raDecToWorld(ra, dec) }))
  return { stars, sky, sources: file.sources, generated: file.generated }
}

export interface Maser {
  position: Vec3
  arm: string
  name: string
  distanceLy: number
  parallaxError: number
}

export interface Landmark {
  label: string
  position: Vec3
  distanceLy: number
  reference: string
}

export interface MilkyWayData {
  masers: Maser[]
  landmarks: Landmark[]
  sources: Source[]
}

export async function loadMilkyWay(signal: AbortSignal): Promise<MilkyWayData> {
  const file = await getJson<{
    sources: Source[]
    masers: [number, number, number, string, string, number, number][]
    landmarks: { label: string; x: number; y: number; z: number; distanceLy: number; reference: string }[]
  }>('milky-way.json', signal)
  return {
    masers: file.masers.map(([x, y, z, arm, name, distanceLy, parallaxError]) => ({
      position: galacticToWorld([x, y, z]),
      arm,
      name,
      distanceLy,
      parallaxError,
    })),
    landmarks: file.landmarks.map((l) => ({ ...l, position: galacticToWorld([l.x, l.y, l.z]) })),
    sources: file.sources,
  }
}

export interface Galaxy {
  name: string
  group: string
  type: string | null
  position: Vec3
  ra: number
  dec: number
  distanceLy: number
  absMag: number | null
  /** Half-light radius, light-years. */
  radiusLy: number | null
  pa: number | null
  ell: number | null
}

export async function loadLocalGroup(signal: AbortSignal): Promise<{ galaxies: Galaxy[]; sources: Source[] }> {
  const file = await getJson<{
    sources: Source[]
    galaxies: (Omit<Galaxy, 'position'> & { x: number; y: number; z: number })[]
  }>('local-group.json', signal)
  return { galaxies: file.galaxies.map((g) => ({ ...g, position: galacticToWorld([g.x, g.y, g.z]) })), sources: file.sources }
}

export interface Cluster {
  label: string
  position: Vec3
  distanceMly: number
  cz: number
}

export interface CosmicWeb {
  /** World frame, light-years. */
  positions: Float32Array
  /** Absolute K-band magnitude of each galaxy (from its redshift distance). */
  absK: Float32Array
  count: number
  clusters: Cluster[]
  h0: number
  sources: Source[]
}

export async function loadCosmicWeb(signal: AbortSignal): Promise<CosmicWeb> {
  const file = await getJson<{
    sources: Source[]
    h0: number
    galaxies: number[]
    clusters: { label: string; x: number; y: number; z: number; distanceMly: number; cz: number }[]
  }>('cosmic-web.json', signal)
  const count = file.galaxies.length / 4
  const positions = new Float32Array(count * 3)
  const absK = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    // Stored in units of 0.1 million light-years, Galactic frame.
    const x = file.galaxies[i * 4] * 1e5, y = file.galaxies[i * 4 + 1] * 1e5, z = file.galaxies[i * 4 + 2] * 1e5
    const [wx, wy, wz] = galacticToWorld([x, y, z])
    positions[i * 3] = wx
    positions[i * 3 + 1] = wy
    positions[i * 3 + 2] = wz
    const k = file.galaxies[i * 4 + 3] / 10
    const pc = Math.hypot(x, y, z) / LY_PER_PC
    absK[i] = k - 5 * Math.log10(pc) + 5
  }
  const clusters = file.clusters.map((c) => ({ ...c, position: galacticToWorld([c.x * 1e6, c.y * 1e6, c.z * 1e6]) }))
  return { positions, absK, count, clusters, h0: file.h0, sources: file.sources }
}
