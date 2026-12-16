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
  /** Radius to frame on arrival when it is larger than the body (Saturn's rings). */
  frameRadiusKm?: number
  facts: Fact[]
  sections: { title: string; body: string }[]
  /** `simplified`: a rendering in the body's typical colours rather than a map made from imagery. */
  imagery?: { credit: string; note?: string; simplified?: boolean }
  sources: Source[]
}

const FACT_SHEET = 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/'

export const BODIES: Record<BodyId, BodyInfo> = {
  sun: {
    id: 'sun',
    name: 'Sun',
    kind: 'Star (G2 V)',
    tagline: 'The star at the centre of the Solar System, holding 99.8% of its mass.',
    radiusKm: { equatorial: 695_700, polar: 695_700, mean: 695_700 },
    color: '#ffd27a',
    viewRadii: 4,
    facts: [
      { label: 'Diameter', value: '1,391,400 km', note: '109 Earths' },
      { label: 'Mass', value: '1,988,400 × 10²⁴ kg', note: '332,900 Earths' },
      { label: 'Surface temperature', value: '5,772 K', note: 'effective temperature' },
      { label: 'Core temperature', value: '15.7 million K', note: 'model value' },
      { label: 'Rotation period', value: '25.4 days', note: 'at 16° latitude; faster at the equator' },
      { label: 'Luminosity', value: '3.828 × 10²⁶ W' },
      { label: 'Mass converted to energy', value: '4.26 million tonnes per second' },
      { label: 'Composition (by number of atoms)', value: '91% hydrogen, 8.9% helium' },
      { label: 'Sunspot cycle', value: '11.4 years', note: 'average' },
    ],
    sections: [
      {
        title: 'Surface',
        body: 'The visible surface, the photosphere, is a layer about 500 km thick at roughly 5,500 °C. Sunspots are cooler regions where strong magnetic fields hold back the convection that carries heat up from inside; their number rises and falls over a cycle of about 11 years.',
      },
      {
        title: 'Interior',
        body: 'In the core, nuclear fusion turns hydrogen into helium, converting about 4.26 million tonnes of matter into energy every second.',
      },
      {
        title: 'Why the edge looks darker',
        body: 'Near the edge of the disc you see higher, cooler layers of the photosphere, so the Sun is dimmer and redder there. This limb darkening is the one surface effect this rendering reproduces.',
      },
      {
        title: 'Exploration',
        body: 'NASA’s Parker Solar Probe has flown closer to the Sun than any other spacecraft, about 6.1 million km from its surface in December 2024. The Solar Dynamics Observatory has photographed it continuously since 2010.',
      },
    ],
    imagery: {
      credit: 'Rendered with physical limb darkening only. Sunspots and granulation change by the hour, so the latest observation from NASA’s Solar Dynamics Observatory is shown instead.',
      simplified: true,
    },
    sources: [
      { label: 'NASA Sun Fact Sheet', url: `${FACT_SHEET}sunfact.html` },
      { label: 'NASA Solar Dynamics Observatory', url: 'https://sdo.gsfc.nasa.gov/' },
      { label: 'Helioviewer (SDO image service)', url: 'https://helioviewer.org/' },
      { label: 'NASA Parker Solar Probe', url: 'https://science.nasa.gov/mission/parker-solar-probe/' },
    ],
  },
  mercury: {
    id: 'mercury',
    name: 'Mercury',
    kind: 'Planet',
    tagline: 'The smallest planet and the closest to the Sun.',
    radiusKm: { equatorial: 2440.5, polar: 2438.3, mean: 2439.7 },
    color: '#a8a29a',
    viewRadii: 3.4,
    facts: [
      { label: 'Diameter', value: '4,879 km' },
      { label: 'Mass', value: '0.330 × 10²⁴ kg', note: '5.5% of Earth' },
      { label: 'Surface gravity', value: '3.7 m/s²' },
      { label: 'Length of day', value: '4,222.6 hours', note: '176 Earth days, sunrise to sunrise' },
      { label: 'Orbital period', value: '88.0 days' },
      { label: 'Mean distance from Sun', value: '57.9 million km' },
      { label: 'Orbital eccentricity', value: '0.206', note: 'the most elongated planetary orbit' },
      { label: 'Mean temperature', value: '167 °C' },
      { label: 'Atmosphere', value: 'None', note: 'a thin exosphere' },
      { label: 'Moons', value: '0' },
    ],
    sections: [
      {
        title: 'Surface',
        body: 'Heavily cratered like the Moon, and crossed by cliffs hundreds of kilometres long that formed as the planet’s interior cooled and shrank. The Caloris basin, one of the largest impact basins in the Solar System, is about 1,550 km across.',
      },
      {
        title: 'Temperature',
        body: 'With almost no air to hold heat, the dayside reaches about 430 °C while the nightside drops to about −180 °C. Craters near the poles that never see sunlight hold water ice.',
      },
      {
        title: 'A slow day',
        body: 'Mercury turns three times for every two orbits, so a solar day, sunrise to sunrise, lasts 176 Earth days: two of its 88-day years.',
      },
      {
        title: 'Exploration',
        body: 'Mariner 10 flew past three times in 1974–75 and MESSENGER orbited from 2011 to 2015. The European–Japanese BepiColombo mission, launched in 2018, is due to begin orbiting it in late 2026.',
      },
    ],
    imagery: { credit: 'MESSENGER MDIS monochrome global mosaic (NASA/Johns Hopkins APL/Carnegie Institution of Washington), via NASA Mercury Trek.' },
    sources: [
      { label: 'NASA Mercury Fact Sheet', url: `${FACT_SHEET}mercuryfact.html` },
      { label: 'NASA Mercury Trek', url: 'https://trek.nasa.gov/mercury/' },
    ],
  },
  venus: {
    id: 'venus',
    name: 'Venus',
    kind: 'Planet',
    tagline: 'Earth-sized, and the hottest planet in the Solar System.',
    radiusKm: { equatorial: 6051.8, polar: 6051.8, mean: 6051.8 },
    color: '#e8cf96',
    viewRadii: 3.3,
    facts: [
      { label: 'Diameter', value: '12,104 km', note: '95% of Earth' },
      { label: 'Mass', value: '4.87 × 10²⁴ kg', note: '82% of Earth' },
      { label: 'Surface gravity', value: '8.9 m/s²' },
      { label: 'Length of day', value: '2,802 hours', note: '117 Earth days' },
      { label: 'Rotation period', value: '243 days', note: 'backwards (retrograde)' },
      { label: 'Orbital period', value: '224.7 days' },
      { label: 'Mean distance from Sun', value: '108.2 million km' },
      { label: 'Mean temperature', value: '464 °C' },
      { label: 'Surface pressure', value: '92 bar' },
      { label: 'Moons', value: '0' },
    ],
    sections: [
      {
        title: 'Atmosphere',
        body: 'Carbon dioxide (96.5%) with clouds of sulfuric acid droplets. At the surface the pressure is 92 times Earth’s, like being nearly a kilometre under the sea.',
      },
      {
        title: 'Temperature',
        body: 'A runaway greenhouse effect keeps the surface at about 464 °C, day and night, everywhere: hotter than Mercury’s dayside, although Venus is almost twice as far from the Sun.',
      },
      {
        title: 'Rotation',
        body: 'Venus spins backwards, once every 243 Earth days, while its cloud tops race around the planet in about four.',
      },
      {
        title: 'Exploration',
        body: 'Soviet Venera landers returned the only pictures from the surface (1975–1982). NASA’s Magellan orbiter mapped the hidden surface by radar from 1990 to 1994.',
      },
    ],
    imagery: {
      credit: 'Simplified rendering of the cloud tops, which look almost featureless in visible light. Not imagery.',
      simplified: true,
    },
    sources: [
      { label: 'NASA Venus Fact Sheet', url: `${FACT_SHEET}venusfact.html` },
      { label: 'NASA Magellan mission', url: 'https://science.nasa.gov/mission/magellan/' },
    ],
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
  saturn: {
    id: 'saturn',
    name: 'Saturn',
    kind: 'Planet (gas giant)',
    tagline: 'The ringed planet, less dense than water.',
    radiusKm: { equatorial: 60_268, polar: 54_364, mean: 58_232 },
    color: '#e3c27f',
    viewRadii: 3.3,
    frameRadiusKm: 136_780,
    facts: [
      { label: 'Diameter', value: '120,536 km', note: 'equatorial, at 1 bar' },
      { label: 'Mass', value: '568 × 10²⁴ kg', note: '95 Earths' },
      { label: 'Gravity', value: '9.0 m/s²', note: 'at the 1 bar level' },
      { label: 'Length of day', value: '10.7 hours' },
      { label: 'Orbital period', value: '10,747 days', note: '29.4 years' },
      { label: 'Mean distance from Sun', value: '1,432 million km' },
      { label: 'Axial tilt', value: '26.7°' },
      { label: 'Mean density', value: '687 kg/m³', note: 'water is 1,000' },
      { label: 'Mean temperature', value: '−140 °C', note: 'at the 1 bar level' },
      { label: 'Moons', value: '274', note: 'NASA fact sheet, 2025' },
    ],
    sections: [
      {
        title: 'Rings',
        body: 'The bright main rings reach 136,780 km from Saturn’s centre, yet are typically only 10 to 30 metres thick. They are made of countless pieces of water ice, from dust grains to boulders. The dark gap between the B and A rings is the Cassini Division.',
      },
      {
        title: 'Atmosphere',
        body: 'Hydrogen (96%) and helium (3%), with ammonia-ice clouds. Winds reach about 400 m/s near the equator, and a six-sided jet stream circles the north pole.',
      },
      {
        title: 'Moons',
        body: 'Titan, larger than Mercury, has a thick nitrogen atmosphere and lakes of liquid methane. Enceladus sprays water into space from an ocean beneath its icy crust.',
      },
      {
        title: 'Exploration',
        body: 'Cassini orbited Saturn from 2004 until it plunged into the planet in 2017. Its Huygens probe landed on Titan in 2005, the most distant landing ever made.',
      },
    ],
    imagery: {
      credit: 'Simplified rendering in Saturn’s typical colours: no true-colour global map exists. The rings are drawn from the measured radii and opacities in NASA’s Saturnian Rings Fact Sheet; fine ringlet structure is not shown.',
      simplified: true,
    },
    sources: [
      { label: 'NASA Saturn Fact Sheet', url: `${FACT_SHEET}saturnfact.html` },
      { label: 'NASA Saturnian Rings Fact Sheet', url: `${FACT_SHEET}satringfact.html` },
      { label: 'NASA Cassini mission', url: 'https://science.nasa.gov/mission/cassini/' },
    ],
  },
  uranus: {
    id: 'uranus',
    name: 'Uranus',
    kind: 'Planet (ice giant)',
    tagline: 'An ice giant that rolls around the Sun on its side.',
    radiusKm: { equatorial: 25_559, polar: 24_973, mean: 25_362 },
    color: '#9ad7e0',
    viewRadii: 3.3,
    facts: [
      { label: 'Diameter', value: '51,118 km', note: 'equatorial, at 1 bar' },
      { label: 'Mass', value: '86.8 × 10²⁴ kg', note: '14.5 Earths' },
      { label: 'Gravity', value: '8.7 m/s²', note: 'at the 1 bar level' },
      { label: 'Length of day', value: '17.2 hours', note: 'rotates backwards' },
      { label: 'Orbital period', value: '30,589 days', note: '84 years' },
      { label: 'Mean distance from Sun', value: '2,867 million km' },
      { label: 'Axial tilt', value: '97.8°' },
      { label: 'Mean temperature', value: '−195 °C', note: 'at the 1 bar level' },
      { label: 'Moons', value: '28' },
      { label: 'Rings', value: 'Yes', note: '13 known, narrow and dark' },
    ],
    sections: [
      {
        title: 'Sideways seasons',
        body: 'Its axis is tipped by 98°, so each pole spends about 42 years in continuous sunlight and then 42 years in darkness.',
      },
      {
        title: 'Atmosphere',
        body: 'Hydrogen and helium with about 2.3% methane, which absorbs red light and gives the planet its pale cyan colour.',
      },
      {
        title: 'Interior',
        body: 'An “ice giant”: most of its mass is a hot, dense fluid of water, methane and ammonia surrounding a small rocky core.',
      },
      {
        title: 'Exploration',
        body: 'Voyager 2 is the only spacecraft to have visited, flying past in January 1986.',
      },
    ],
    imagery: { credit: 'Simplified rendering in Uranus’s typical colours: it shows little detail in visible light. Not imagery.', simplified: true },
    sources: [
      { label: 'NASA Uranus Fact Sheet', url: `${FACT_SHEET}uranusfact.html` },
      { label: 'NASA Voyager 2', url: 'https://science.nasa.gov/mission/voyager/voyager-2/' },
    ],
  },
  neptune: {
    id: 'neptune',
    name: 'Neptune',
    kind: 'Planet (ice giant)',
    tagline: 'The windiest world, found by mathematics before it was seen.',
    radiusKm: { equatorial: 24_764, polar: 24_341, mean: 24_622 },
    color: '#5b7fe0',
    viewRadii: 3.3,
    facts: [
      { label: 'Diameter', value: '49,528 km', note: 'equatorial, at 1 bar' },
      { label: 'Mass', value: '102 × 10²⁴ kg', note: '17 Earths' },
      { label: 'Gravity', value: '11.0 m/s²', note: 'at the 1 bar level' },
      { label: 'Length of day', value: '16.1 hours' },
      { label: 'Orbital period', value: '59,800 days', note: '164.8 years' },
      { label: 'Mean distance from Sun', value: '4,515 million km' },
      { label: 'Axial tilt', value: '28.3°' },
      { label: 'Mean temperature', value: '−200 °C', note: 'at the 1 bar level' },
      { label: 'Moons', value: '16' },
      { label: 'Rings', value: 'Yes', note: 'faint' },
    ],
    sections: [
      {
        title: 'Winds',
        body: 'The fastest winds measured on any planet, up to about 580 m/s, more than 2,000 km/h.',
      },
      {
        title: 'Discovery',
        body: 'The first planet found by prediction: in 1846 Johann Galle found it close to where Urbain Le Verrier had calculated it must be, from the way it tugged on Uranus.',
      },
      {
        title: 'Triton',
        body: 'Its largest moon orbits backwards, so it was probably captured from the Kuiper Belt. Voyager 2 saw plumes erupting from its surface.',
      },
      {
        title: 'Exploration',
        body: 'Voyager 2 flew past in August 1989, the only visit so far.',
      },
    ],
    imagery: { credit: 'Simplified rendering in Neptune’s typical colours. Not imagery.', simplified: true },
    sources: [
      { label: 'NASA Neptune Fact Sheet', url: `${FACT_SHEET}neptunefact.html` },
      { label: 'NASA Voyager 2', url: 'https://science.nasa.gov/mission/voyager/voyager-2/' },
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

/** Every body the explorer can travel to, from the Sun outwards. */
export const SOLAR_DESTINATIONS: BodyId[] = ['sun', 'mercury', 'venus', 'earth', 'moon', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune']

/** The eight planets, for comparisons. */
export const PLANETS: BodyId[] = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune']

export const DATA_SOURCES: Source[] = [
  { label: 'JPL approximate planetary positions', url: 'https://ssd.jpl.nasa.gov/planets/approx_pos.html' },
  { label: 'JPL Horizons (used to verify accuracy)', url: 'https://ssd.jpl.nasa.gov/horizons/' },
  { label: 'IAU WGCCRE rotational elements', url: 'https://astrogeology.usgs.gov/groups/iau-wgccre' },
  { label: 'Yale Bright Star Catalogue (CDS V/50)', url: 'https://cdsarc.cds.unistra.fr/viz-bin/cat/V/50' },
  { label: 'NASA Planetary Fact Sheets', url: FACT_SHEET },
  { label: 'SIMBAD astronomical database (stars)', url: 'https://simbad.cds.unistra.fr/' },
  { label: 'NASA Exoplanet Archive', url: 'https://exoplanetarchive.ipac.caltech.edu/' },
  { label: 'Reid et al. 2019: Milky Way spiral arms', url: 'https://doi.org/10.3847/1538-4357/ab4a11' },
  { label: 'McConnachie 2012: Local Group galaxies', url: 'https://doi.org/10.1088/0004-6256/144/1/4' },
  { label: '2MASS Redshift Survey (Huchra et al. 2012)', url: 'https://doi.org/10.1088/0067-0049/199/2/26' },
  { label: 'NASA LAMBDA: WMAP nine-year microwave sky', url: 'https://lambda.gsfc.nasa.gov/product/wmap/dr5/ilc_map_info.html' },
]

export function isBodyId(value: string): value is BodyId {
  return Object.prototype.hasOwnProperty.call(BODIES, value)
}
