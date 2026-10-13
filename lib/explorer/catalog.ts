import type { BodyId, GalileanMoon } from './ephemeris'

/**
 * Destinations of the 3D explorer. Adding a body means adding an entry here (plus its
 * ephemeris, orientation and imagery); the engine and the interface read everything from it.
 *
 * Measured values come from the NASA Planetary Fact Sheets
 * (https://nssdc.gsfc.nasa.gov/planetary/factsheet/), rounded as published there.
 */

export interface Fact {
  label: string
  value: string
  note?: string
}

export interface Source {
  label: string
  url: string
}

export interface BodyInfo {
  id: BodyId
  name: string
  kind: string
  tagline: string
  radiusKm: { equatorial: number; polar: number; mean: number }
  /** Colour for markers, orbit lines and the simplified rendering used if imagery fails. */
  color: string
  /** Arrival distance, in body radii, before adjusting for the screen's shape. */
  viewRadii: number
  facts: Fact[]
  sections: { title: string; body: string }[]
  imagery?: { credit: string; note?: string }
  sources: Source[]
}

const FACT_SHEET = 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/'

export const BODIES: Record<BodyId, BodyInfo> = {
  sun: {
    id: 'sun',
    name: 'Sun',
    kind: 'Star (G2V)',
    tagline: 'The star at the centre of the Solar System.',
    radiusKm: { equatorial: 695_700, polar: 695_700, mean: 695_700 },
    color: '#ffd27a',
    viewRadii: 4,
    facts: [],
    sections: [],
    sources: [{ label: 'NASA Sun Fact Sheet', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html' }],
  },
  earth: {
    id: 'earth',
    name: 'Earth',
    kind: 'Planet',
    tagline: 'The only world known to host life.',
    radiusKm: { equatorial: 6378.137, polar: 6356.752, mean: 6371.0 },
    color: '#4f8fe6',
    viewRadii: 3.2,
    facts: [
      { label: 'Diameter', value: '12,756 km', note: 'equatorial' },
      { label: 'Mass', value: '5.97 × 10²⁴ kg' },
      { label: 'Surface gravity', value: '9.8 m/s²' },
      { label: 'Length of day', value: '24.0 hours' },
      { label: 'Orbital period', value: '365.2 days' },
      { label: 'Mean distance from Sun', value: '149.6 million km' },
      { label: 'Axial tilt', value: '23.4°' },
      { label: 'Mean temperature', value: '15 °C' },
      { label: 'Surface pressure', value: '1 bar' },
      { label: 'Moons', value: '1' },
    ],
    sections: [
      {
        title: 'Surface',
        body: 'About 71% of the surface is ocean. Plate tectonics continually recycles the crust, raising mountain ranges and opening ocean basins.',
      },
      {
        title: 'Atmosphere',
        body: 'About 78% nitrogen and 21% oxygen, with argon, water vapour and trace gases such as carbon dioxide (about 0.04%). It shields the surface from most ultraviolet radiation and small meteoroids.',
      },
      {
        title: 'Magnetic field',
        body: 'A field generated in the liquid outer core deflects most of the solar wind; where charged particles reach the upper atmosphere near the poles, they light up as aurorae.',
      },
    ],
    imagery: {
      credit: 'Day: NASA Blue Marble Next Generation. Night: NASA Black Marble 2016 (Suomi NPP VIIRS). Both via NASA GIBS.',
      note: 'A cloud-free composite: real clouds are not shown. The day–night line is placed for the displayed time.',
    },
    sources: [
      { label: 'NASA Earth Fact Sheet', url: `${FACT_SHEET}earthfact.html` },
      { label: 'NASA Blue Marble', url: 'https://earthobservatory.nasa.gov/features/BlueMarble' },
      { label: 'NASA Black Marble', url: 'https://earthobservatory.nasa.gov/features/NightLights' },
    ],
  },
  moon: {
    id: 'moon',
    name: 'Moon',
    kind: 'Natural satellite of Earth',
    tagline: "Earth's companion, and the only other world people have walked on.",
    radiusKm: { equatorial: 1738.1, polar: 1736.0, mean: 1737.4 },
    color: '#c9c5bd',
    viewRadii: 3.4,
    facts: [
      { label: 'Diameter', value: '3,475 km' },
      { label: 'Mass', value: '0.073 × 10²⁴ kg', note: '1.2% of Earth' },
      { label: 'Surface gravity', value: '1.6 m/s²' },
      { label: 'Orbital period', value: '27.3 days', note: 'relative to the stars' },
      { label: 'Length of day', value: '708.7 hours', note: 'sunrise to sunrise' },
      { label: 'Mean distance from Earth', value: '384,400 km' },
      { label: 'Orbital eccentricity', value: '0.055' },
      { label: 'Mean temperature', value: '−20 °C' },
      { label: 'Atmosphere', value: 'None', note: 'a tenuous exosphere' },
    ],
    sections: [
      {
        title: 'Surface',
        body: 'The dark maria are ancient plains of basaltic lava; the bright highlands are older, heavily cratered crust. The South Pole–Aitken basin, about 2,500 km across, is one of the largest known impact structures in the Solar System.',
      },
      {
        title: 'Temperature',
        body: 'With no air to hold heat, the surface swings from about 120 °C in sunlight to about −130 °C at night, and permanently shadowed polar craters are colder still.',
      },
      {
        title: 'Orbit',
        body: 'The Moon turns once per orbit, so the same hemisphere always faces Earth. Tides are slowly pushing it away, by about 3.8 cm per year.',
      },
      {
        title: 'Exploration',
        body: 'Twelve astronauts walked on the Moon during six Apollo landings between 1969 and 1972.',
      },
    ],
    imagery: { credit: 'LRO Wide Angle Camera global mosaic (NASA/GSFC/Arizona State University), via NASA Moon Trek.' },
    sources: [
      { label: 'NASA Moon Fact Sheet', url: `${FACT_SHEET}moonfact.html` },
      { label: 'NASA Moon Trek', url: 'https://trek.nasa.gov/moon/' },
    ],
  },
  mars: {
    id: 'mars',
    name: 'Mars',
    kind: 'Planet',
    tagline: 'A cold desert world with the largest volcano in the Solar System.',
    radiusKm: { equatorial: 3396.2, polar: 3376.2, mean: 3389.5 },
    color: '#d0693f',
    viewRadii: 3.4,
    facts: [
      { label: 'Diameter', value: '6,792 km', note: 'equatorial' },
      { label: 'Mass', value: '0.642 × 10²⁴ kg', note: '11% of Earth' },
      { label: 'Surface gravity', value: '3.7 m/s²' },
      { label: 'Length of day', value: '24.7 hours' },
      { label: 'Orbital period', value: '687.0 days' },
      { label: 'Mean distance from Sun', value: '228.0 million km' },
      { label: 'Axial tilt', value: '25.2°' },
      { label: 'Mean temperature', value: '−65 °C' },
      { label: 'Surface pressure', value: '0.01 bar' },
      { label: 'Moons', value: '2', note: 'Phobos and Deimos' },
    ],
    sections: [
      {
        title: 'Surface',
        body: 'Olympus Mons rises about 22 km above the Martian datum, roughly two and a half times the height of Mount Everest above sea level. The canyon system Valles Marineris runs for about 4,000 km. Both polar caps hold water ice, topped in winter by carbon-dioxide frost.',
      },
      {
        title: 'Atmosphere',
        body: 'About 95% carbon dioxide, with nitrogen and argon. Average surface pressure is around 6 millibars, under 1% of Earth’s, and seasonal dust storms can occasionally engulf the whole planet.',
      },
      {
        title: 'Exploration',
        body: 'Orbiters have mapped Mars since the 1970s, and rovers including NASA’s Curiosity (landed 2012) and Perseverance (landed 2021) have studied its rocks for signs of past water and habitability.',
      },
    ],
    imagery: { credit: 'Viking Orbiter colorized global mosaic (MDIM 2.1; NASA/JPL/USGS), via NASA Mars Trek.' },
    sources: [
      { label: 'NASA Mars Fact Sheet', url: `${FACT_SHEET}marsfact.html` },
      { label: 'NASA Mars Trek', url: 'https://trek.nasa.gov/mars/' },
    ],
  },
  jupiter: {
    id: 'jupiter',
    name: 'Jupiter',
    kind: 'Planet (gas giant)',
    tagline: 'More than twice as massive as all the other planets combined.',
    radiusKm: { equatorial: 71_492, polar: 66_854, mean: 69_911 },
    color: '#d8b48a',
    viewRadii: 3.3,
    facts: [
      { label: 'Diameter', value: '142,984 km', note: 'equatorial, at 1 bar' },
      { label: 'Mass', value: '1,898 × 10²⁴ kg', note: '318 Earths' },
      { label: 'Gravity', value: '23.1 m/s²', note: 'at the 1 bar level' },
      { label: 'Length of day', value: '9.9 hours' },
      { label: 'Orbital period', value: '4,331 days', note: '11.9 years' },
      { label: 'Mean distance from Sun', value: '778.5 million km' },
      { label: 'Axial tilt', value: '3.1°' },
      { label: 'Mean temperature', value: '−110 °C', note: 'at the 1 bar level' },
      { label: 'Moons', value: '95', note: 'officially recognised as of 2023' },
      { label: 'Rings', value: 'Yes', note: 'faint dust rings' },
    ],
    sections: [
      {
        title: 'Clouds',
        body: 'Ammonia clouds form light zones and darker belts, sheared into bands by jet streams. The Great Red Spot, a storm wider than Earth, has been observed for well over 150 years.',
      },
      {
        title: 'Interior',
        body: 'Jupiter has no solid surface. Its hydrogen-and-helium atmosphere merges into a deep interior of liquid metallic hydrogen, which generates the strongest planetary magnetic field in the Solar System.',
      },
      {
        title: 'Moons',
        body: 'The four large moons Io, Europa, Ganymede and Callisto were discovered by Galileo in 1610. Ganymede is the largest moon in the Solar System.',
      },
      {
        title: 'Exploration',
        body: 'NASA’s Juno spacecraft entered orbit in 2016. ESA’s JUICE (launched 2023) and NASA’s Europa Clipper (launched 2024) are on their way to study the icy moons.',
      },
    ],
    imagery: {
      credit: 'Cassini narrow-angle camera map from the December 2000 flyby (NASA/JPL/Space Science Institute, PIA07782).',
      note: 'Jupiter’s clouds drift and change, so features today are not where this map shows them.',
    },
    sources: [
      { label: 'NASA Jupiter Fact Sheet', url: `${FACT_SHEET}jupiterfact.html` },
      { label: 'NASA Jovian Satellite Fact Sheet', url: `${FACT_SHEET}joviansatfact.html` },
      { label: 'NASA Photojournal PIA07782', url: 'https://photojournal.jpl.nasa.gov/catalog/PIA07782' },
    ],
  },
}

export interface SatelliteInfo {
  name: string
  radiusKm: number
  /** Mean distance from Jupiter. */
  orbitKm: number
  periodDays: number
  color: string
  note: string
}

/** Jupiter's four large moons (NASA Jovian Satellite Fact Sheet). Drawn as plain spheres. */
export const GALILEAN: Record<GalileanMoon, SatelliteInfo> = {
  io: { name: 'Io', radiusKm: 1821.6, orbitKm: 421_700, periodDays: 1.769, color: '#e3c65c', note: 'The most volcanically active world known.' },
  europa: { name: 'Europa', radiusKm: 1560.8, orbitKm: 671_100, periodDays: 3.551, color: '#dacdb6', note: 'An ice shell over what is very likely a global salty ocean.' },
  ganymede: { name: 'Ganymede', radiusKm: 2631.2, orbitKm: 1_070_400, periodDays: 7.155, color: '#9e9282', note: 'The largest moon in the Solar System, and the only one with its own magnetic field.' },
  callisto: { name: 'Callisto', radiusKm: 2410.3, orbitKm: 1_882_700, periodDays: 16.689, color: '#746a5f', note: 'One of the most heavily cratered surfaces known.' },
}

/** The journey, in order. */
export const JOURNEY: BodyId[] = ['earth', 'moon', 'mars', 'jupiter']

export const DATA_SOURCES: Source[] = [
  { label: 'JPL approximate planetary positions', url: 'https://ssd.jpl.nasa.gov/planets/approx_pos.html' },
  { label: 'JPL Horizons (used to verify accuracy)', url: 'https://ssd.jpl.nasa.gov/horizons/' },
  { label: 'IAU WGCCRE rotational elements', url: 'https://astrogeology.usgs.gov/groups/iau-wgccre' },
  { label: 'Yale Bright Star Catalogue (CDS V/50)', url: 'https://cdsarc.cds.unistra.fr/viz-bin/cat/V/50' },
  { label: 'NASA Planetary Fact Sheets', url: FACT_SHEET },
]

export function isBodyId(value: string): value is BodyId {
  return Object.prototype.hasOwnProperty.call(BODIES, value)
}
