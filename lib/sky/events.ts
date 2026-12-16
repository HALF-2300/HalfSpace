/**
 * The astronomical calendar. Moon phases, seasons, planet events and meteor shower peaks are computed
 * from the site's ephemeris. Eclipse circumstances come from NASA's eclipse catalogues and are checked
 * against the ephemeris in tests/sky.test.ts.
 */
import { crossing, DAY, ecliptic, moonState, separation, signed, type SkyBody } from './astro.ts'

export type EventKind = 'moon' | 'eclipse' | 'meteors' | 'planet' | 'season'
export type SkyEvent = { time: number; kind: EventKind; title: string; detail: string; href?: string }

// ------------------------------------------------------------------ Moon and seasons

/** Every time an angle that always grows reaches a target, between two dates. */
function reaches(angle: (t: number) => number, target: number, from: number, to: number, step: number): number[] {
  const f = (t: number) => signed(angle(t) - target)
  const out: number[] = []
  for (let t = from; t < to; t += step) {
    const [a, b] = [f(t), f(t + step)]
    if (a <= 0 && b > 0 && b - a < 180) out.push(crossing(f, t, t + step))
  }
  return out.filter((t) => t < to)
}

const elongation = (t: number) => ecliptic('moon', t).lon - ecliptic('sun', t).lon
export const moonPhases = (angle: 0 | 90 | 180 | 270, from: number, to: number) => reaches(elongation, angle, from, to, 2 * DAY)

/** The Sun's longitude, J2000. Meteor streams are tied to it; the seasons follow the equinox of date. */
const sunLongitude = (t: number) => ecliptic('sun', t).lon
const PRECESSION_DEG_PER_YEAR = 50.29 / 3600
const sunLongitudeOfDate = (t: number) => sunLongitude(t) + ((t - Date.UTC(2000, 0, 1, 12)) / (365.25 * DAY)) * PRECESSION_DEG_PER_YEAR

const SEASONS = [
  [0, 'March equinox', 'Day and night are about equal everywhere. Spring begins in the north, autumn in the south.'],
  [90, 'June solstice', 'The longest day of the year in the north and the shortest in the south.'],
  [180, 'September equinox', 'Day and night are about equal everywhere. Autumn begins in the north, spring in the south.'],
  [270, 'December solstice', 'The shortest day of the year in the north and the longest in the south.'],
] as const
export const seasons = (from: number, to: number) =>
  SEASONS.flatMap(([angle, title, detail]) => reaches(sunLongitudeOfDate, angle, from, to, 5 * DAY).map((time) => ({ time, title, detail })))

/** Traditional North American names, by month. */
const FULL_MOONS = ['Wolf', 'Snow', 'Worm', 'Pink', 'Flower', 'Strawberry', 'Buck', 'Sturgeon', 'Harvest or Corn', 'Hunter’s', 'Beaver', 'Cold']
export function fullMoons(from: number, to: number) {
  return moonPhases(180, from, to).map((time) => {
    const { km } = moonState(time)
    return { time, name: `${FULL_MOONS[new Date(time).getUTCMonth()]} Moon`, km, close: km < 360_000 }
  })
}

// ------------------------------------------------------------------ planets

const PLANET_NAMES: Record<string, string> = { mercury: 'Mercury', venus: 'Venus', mars: 'Mars', jupiter: 'Jupiter', saturn: 'Saturn', uranus: 'Uranus', neptune: 'Neptune' }
export const planetName = (id: SkyBody) => PLANET_NAMES[id] ?? id

/** Outer planets opposite the Sun: closest, brightest and up all night. */
export function oppositions(from: number, to: number) {
  return (['mars', 'jupiter', 'saturn', 'uranus', 'neptune'] as const)
    .flatMap((planet) => {
      // The Sun gains on the outer planets, so this angle always grows.
      const angle = (t: number) => ecliptic('sun', t).lon - ecliptic(planet, t).lon
      return reaches(angle, 180, from, to, 5 * DAY).map((time) => ({ planet, time, km: ecliptic(planet, time).km }))
    })
    .sort((a, b) => a.time - b.time)
}

/** Largest separations of Mercury and Venus from the Sun: the best times to look for them. */
export function elongations(from: number, to: number) {
  return (['mercury', 'venus'] as const)
    .flatMap((planet) => {
      const f = (t: number) => separation(planet, 'sun', t)
      const out: { planet: 'mercury' | 'venus'; time: number; degrees: number; evening: boolean }[] = []
      for (let t = from; t < to; t += DAY) {
        if (!(f(t) >= f(t - DAY) && f(t) > f(t + DAY))) continue
        let [a, b] = [t - DAY, t + DAY]
        while (b - a > 60_000) {
          const [m, n] = [a + (b - a) / 3, b - (b - a) / 3]
          if (f(m) < f(n)) a = m
          else b = n
        }
        const time = (a + b) / 2
        out.push({ planet, time, degrees: f(time), evening: signed(ecliptic(planet, time).lon - ecliptic('sun', time).lon) > 0 })
      }
      return out
    })
    .sort((a, b) => a.time - b.time)
}

/** Two bright planets passing within a degree, far enough from the Sun to be seen. */
export function closePairs(from: number, to: number) {
  const bright = ['mercury', 'venus', 'mars', 'jupiter', 'saturn'] as const
  const out: { a: SkyBody; b: SkyBody; time: number; degrees: number; evening: boolean }[] = []
  bright.forEach((a, i) =>
    bright.slice(i + 1).forEach((b) => {
      const f = (t: number) => separation(a, b, t)
      for (let t = from; t < to; t += DAY) {
        const here = f(t)
        if (here > 1.5 || here > f(t - DAY) || here >= f(t + DAY)) continue
        let best = t
        for (let s = t - DAY; s <= t + DAY; s += 3_600_000) if (f(s) < f(best)) best = s
        if (f(best) <= 1 && separation(a, 'sun', best) > 12) {
          out.push({ a, b, time: best, degrees: f(best), evening: signed(ecliptic(a, best).lon - ecliptic('sun', best).lon) > 0 })
        }
      }
    }),
  )
  return out.sort((x, y) => x.time - y.time)
}

// ------------------------------------------------------------------ meteor showers

export type Shower = {
  slug: string
  name: string
  /** Solar longitude of the peak (J2000), zenithal hourly rate, radiant and speed: IMO working list. */
  longitude: number
  zhr: number
  ra: number
  dec: number
  kmPerS: number
  active: string
  parent: string
  constellation: string
  text: string[]
}

export const SHOWERS: Shower[] = [
  {
    slug: 'quadrantids', name: 'Quadrantids', longitude: 283.15, zhr: 80, ra: 230, dec: 49, kmPerS: 41, active: '28 December to 12 January', parent: 'Asteroid 2003 EH1', constellation: 'Boötes',
    text: ['The Quadrantids open the year, and they are easy to miss: the strong part of the peak lasts only about six hours. Whether you see a good show depends on that window falling during your night.', 'They are named after Quadrans Muralis, a constellation that astronomers no longer use. The meteors seem to come from the northern part of Boötes, near the handle of the Big Dipper, so the shower strongly favours the northern hemisphere.'],
  },
  {
    slug: 'lyrids', name: 'Lyrids', longitude: 32.32, zhr: 18, ra: 271, dec: 34, kmPerS: 49, active: '14 to 30 April', parent: 'Comet C/1861 G1 (Thatcher)', constellation: 'Lyra',
    text: ['The Lyrids have been recorded for longer than almost any other shower: Chinese observers described them in 687 BC. In most years they are modest, with a few bright fireballs, but short outbursts have happened, most recently in 1982.', 'The meteors appear to come from near Vega, one of the brightest stars in the sky, which climbs high after midnight in the north.'],
  },
  {
    slug: 'eta-aquariids', name: 'Eta Aquariids', longitude: 45.5, zhr: 50, ra: 338, dec: -1, kmPerS: 66, active: '19 April to 28 May', parent: 'Comet 1P/Halley', constellation: 'Aquarius',
    text: ['These are pieces of Halley’s comet, left along its path over many visits. They are fast, and the brighter ones often leave glowing trails that last a few seconds.', 'The southern hemisphere gets the best of this shower. In the north the meteors’ starting point rises only shortly before dawn, so rates are lower, but the ones you do see can make long paths across the sky.'],
  },
  {
    slug: 'southern-delta-aquariids', name: 'Southern Delta Aquariids', longitude: 127, zhr: 25, ra: 340, dec: -16, kmPerS: 41, active: '12 July to 23 August', parent: 'Probably comet 96P/Machholz', constellation: 'Aquarius',
    text: ['A steady shower of mostly faint meteors with a broad peak, so one cloudy night does not cost you much. Dark skies matter more than usual here.', 'It overlaps with the early Perseids. If a meteor’s path leads back towards the south, it is probably a Delta Aquariid; if it leads to the north-east, a Perseid.'],
  },
  {
    slug: 'perseids', name: 'Perseids', longitude: 140, zhr: 100, ra: 48, dec: 58, kmPerS: 59, active: '17 July to 24 August', parent: 'Comet 109P/Swift–Tuttle', constellation: 'Perseus',
    text: ['The best-loved shower of the year in the northern hemisphere, thanks to high rates, bright meteors and warm August nights. The comet behind it is about 26 km across and comes by every 133 years or so.', 'Rates rise through the night as Perseus climbs in the north-east, and are usually best in the hours before dawn. South of the equator only a few meteors are seen, low in the north.'],
  },
  {
    slug: 'orionids', name: 'Orionids', longitude: 208, zhr: 20, ra: 95, dec: 16, kmPerS: 66, active: '2 October to 7 November', parent: 'Comet 1P/Halley', constellation: 'Orion',
    text: ['Earth crosses the trail of Halley’s comet twice a year. May brings the Eta Aquariids and October brings the Orionids.', 'They can be seen well from both hemispheres, because Orion sits close to the celestial equator. The peak is broad, so the nights on either side are worth a look too.'],
  },
  {
    slug: 'leonids', name: 'Leonids', longitude: 235.27, zhr: 10, ra: 152, dec: 22, kmPerS: 71, active: '6 to 30 November', parent: 'Comet 55P/Tempel–Tuttle', constellation: 'Leo',
    text: ['In a normal year the Leonids are quiet. Their fame comes from storms: in 1833 and 1966 observers saw thousands of meteors an hour for a short time. Storms are possible when the comet returns, about every 33 years.', 'They are the fastest of the major showers, because Earth meets this stream almost head-on.'],
  },
  {
    slug: 'geminids', name: 'Geminids', longitude: 262.2, zhr: 150, ra: 112, dec: 33, kmPerS: 35, active: '4 to 20 December', parent: 'Asteroid 3200 Phaethon', constellation: 'Gemini',
    text: ['The strongest regular shower of the year. The meteors are bright, fairly slow and often coloured, and they begin early in the evening, so you do not need to stay up until the small hours.', 'Most showers come from comets. The Geminids come from Phaethon, a rocky object that passes closer to the Sun than Mercury and behaves mostly like an asteroid.'],
  },
  {
    slug: 'ursids', name: 'Ursids', longitude: 270.7, zhr: 10, ra: 217, dec: 76, kmPerS: 33, active: '17 to 26 December', parent: 'Comet 8P/Tuttle', constellation: 'Ursa Minor',
    text: ['A quiet shower just before Christmas, often forgotten after the Geminids. It has had short bursts of activity, most notably in 1945 and 1986.', 'The meteors appear to come from near the bowl of the Little Dipper, which never sets from most of the northern hemisphere, so you can watch all night. It is not visible from most of the southern hemisphere.'],
  },
]
export const showerPeaks = (shower: Shower, from: number, to: number) => reaches(sunLongitude, shower.longitude, from, to, 5 * DAY)

// ------------------------------------------------------------------ eclipses

export type Eclipse = {
  slug: string
  /** Greatest eclipse, UTC. */
  time: number
  body: 'solar' | 'lunar'
  type: 'total' | 'annular' | 'partial' | 'penumbral'
  where: string
  duration?: string
  text: string[]
}

export const ECLIPSES: Eclipse[] = [
  {
    slug: 'annular-solar-eclipse-february-2027', time: Date.UTC(2027, 1, 6, 15, 59, 40), body: 'solar', type: 'annular', duration: '7 min 51 s',
    where: 'The ring is seen along a path over southern Chile and Argentina, the Atlantic, and the coast of West Africa from Ivory Coast to Nigeria. A partial eclipse is seen from much of South America and the western and southern parts of Africa.',
    text: ['The Moon is too far from Earth to cover the whole Sun, so a bright ring is left around it. Eye protection is needed the whole time, including during the ring.'],
  },
  {
    slug: 'penumbral-lunar-eclipse-february-2027', time: Date.UTC(2027, 1, 20, 23, 12, 57), body: 'lunar', type: 'penumbral',
    where: 'Visible where the Moon is up: the Americas, Europe, Africa and much of Asia.',
    text: ['The Moon passes through the faint outer part of Earth’s shadow. One side looks slightly smoky near the middle of the eclipse, and many people would not notice without being told.'],
  },
  {
    slug: 'total-solar-eclipse-august-2027', time: Date.UTC(2027, 7, 2, 10, 6, 41), body: 'solar', type: 'total', duration: '6 min 23 s',
    where: 'Totality crosses the south of Spain, the north of Morocco, Algeria and Tunisia, Libya, Egypt, north-eastern Sudan, western Saudi Arabia including Mecca and Jeddah, Yemen and the tip of Somalia. Most of Europe, Africa and the Middle East, and South Asia, see a partial eclipse.',
    text: ['One of the longest total eclipses of the century. The longest totality is near Luxor in Egypt, in a place and season where clear skies are very likely.', 'During totality, and only then, the Sun’s outer atmosphere can be seen with the naked eye as a white halo. Bright planets appear, and the temperature drops.'],
  },
  {
    slug: 'penumbral-lunar-eclipse-august-2027', time: Date.UTC(2027, 7, 17, 7, 13, 50), body: 'lunar', type: 'penumbral',
    where: 'Visible where the Moon is up: the Pacific and the Americas.',
    text: ['A faint eclipse: the Moon passes through the outer part of Earth’s shadow, and the shading is hard to see.'],
  },
  {
    slug: 'partial-lunar-eclipse-january-2028', time: Date.UTC(2028, 0, 12, 4, 13, 3), body: 'lunar', type: 'partial',
    where: 'Visible where the Moon is up: the Americas, Europe and Africa.',
    text: ['Only a small piece at the Moon’s edge, about 7% of its diameter, enters Earth’s dark inner shadow.'],
  },
  {
    slug: 'annular-solar-eclipse-january-2028', time: Date.UTC(2028, 0, 26, 15, 7, 48), body: 'solar', type: 'annular', duration: '10 min 27 s',
    where: 'The ring is seen from Ecuador, Peru, Brazil, Suriname and French Guiana, then across the Atlantic to Portugal and Spain near sunset. A partial eclipse is seen from much of the Americas and western Europe and Africa.',
    text: ['An unusually long annular eclipse, lasting over ten minutes at its greatest. In Spain the ring stands low in the west just before sunset. Eye protection is needed the whole time.'],
  },
  {
    slug: 'partial-lunar-eclipse-july-2028', time: Date.UTC(2028, 6, 6, 18, 19, 46), body: 'lunar', type: 'partial',
    where: 'Visible where the Moon is up: Africa, Asia and Australia, and parts of Europe at moonrise.',
    text: ['At its greatest, about 39% of the Moon’s diameter is inside Earth’s dark inner shadow.'],
  },
  {
    slug: 'total-solar-eclipse-july-2028', time: Date.UTC(2028, 6, 22, 2, 55, 29), body: 'solar', type: 'total', duration: '5 min 10 s',
    where: 'Totality crosses Australia from the Kimberley through the Northern Territory, south-west Queensland and New South Wales to Sydney, then the south of New Zealand. The rest of Australia, New Zealand and parts of south-east Asia see a partial eclipse.',
    text: ['Sydney lies inside the path and has close to four minutes of totality. It is the first total eclipse over the city since 1857.'],
  },
  {
    slug: 'total-lunar-eclipse-december-2028', time: Date.UTC(2028, 11, 31, 16, 52, 4), body: 'lunar', type: 'total', duration: '71 min',
    where: 'Visible where the Moon is up: Europe and Africa in the evening, all of Asia, and Australia.',
    text: ['The whole Moon passes through Earth’s dark inner shadow and turns a copper red, lit only by sunlight bent through our atmosphere. It falls on New Year’s Eve.'],
  },
]
export const eclipseTitle = (e: Eclipse) => `${e.type[0].toUpperCase()}${e.type.slice(1)} ${e.body} eclipse`

// ------------------------------------------------------------------ the calendar

export function calendar(from: number, to: number): SkyEvent[] {
  const events: SkyEvent[] = []
  const add = (time: number, kind: EventKind, title: string, detail: string, href?: string) => events.push({ time, kind, title, detail, ...(href ? { href } : {}) })

  for (const t of moonPhases(0, from, to)) add(t, 'moon', 'New Moon', 'No moonlight: the darkest nights of the month for faint stars and the Milky Way.')
  for (const t of moonPhases(90, from, to)) add(t, 'moon', 'First quarter Moon', 'Half lit and high at sunset. Shadows along the middle show the craters well.')
  for (const m of fullMoons(from, to)) {
    add(m.time, 'moon', `Full Moon (${m.name})`, `${(Math.round(m.km / 100) * 100).toLocaleString('en-US')} km away${m.close ? ': a supermoon, closer to Earth than usual' : ''}.`, '/calendar/full-moons')
  }
  for (const t of moonPhases(270, from, to)) add(t, 'moon', 'Last quarter Moon', 'Rises around midnight, so evenings are dark.')
  for (const s of seasons(from, to)) add(s.time, 'season', s.title, s.detail)
  for (const o of oppositions(from, to)) {
    add(o.time, 'planet', `${planetName(o.planet)} at opposition`, `${planetName(o.planet)} is opposite the Sun: up all night and at its brightest for the year${o.planet === 'uranus' ? ' (binoculars needed)' : o.planet === 'neptune' ? ' (telescope needed)' : ''}.`)
  }
  for (const e of elongations(from, to)) {
    add(e.time, 'planet', `${planetName(e.planet)} at its farthest from the Sun`, `${Math.round(e.degrees)}° from the Sun. Look ${e.evening ? 'west after sunset' : 'east before sunrise'}.`)
  }
  for (const p of closePairs(from, to)) {
    add(p.time, 'planet', `${planetName(p.a)} and ${planetName(p.b)} close together`, `${p.degrees.toFixed(1)}° apart. Look ${p.evening ? 'west after sunset' : 'east before sunrise'}.`)
  }
  for (const shower of SHOWERS) {
    for (const t of showerPeaks(shower, from, to)) {
      const moon = moonState(t).illuminated
      add(t, 'meteors', `${shower.name} meteor shower peaks`, `Up to ${shower.zhr} an hour in perfect conditions. Moon ${Math.round(moon * 100)}% lit${moon < 0.3 ? ': good, dark skies' : moon > 0.7 ? ': bright moonlight will hide many' : ''}.`, `/calendar/${shower.slug}`)
    }
  }
  for (const e of ECLIPSES) {
    if (e.time >= from && e.time < to) add(e.time, 'eclipse', eclipseTitle(e), e.where, `/calendar/${e.slug}`)
  }
  return events.sort((a, b) => a.time - b.time)
}
