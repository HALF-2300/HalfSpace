import type { Fact, Source } from './catalog'
import type { CosmicLevel } from './cosmic'

/**
 * What the explorer says about each scale beyond the planets. Each level separates what is
 * measured data from what is an illustration, and names its sources.
 */

export interface LevelInfo {
  id: CosmicLevel
  name: string
  /** Short label for the journey bar. */
  short: string
  scale: string
  tagline: string
  facts: Fact[]
  /** What the visitor is looking at that comes straight from measurements. */
  measured: string
  /** What is drawn as an illustration or model, and why. */
  illustrated?: string
  sections: { title: string; body: string }[]
  sources: Source[]
}

const SIMBAD: Source = { label: 'SIMBAD astronomical database (CDS)', url: 'https://simbad.cds.unistra.fr/' }

export const LEVELS: Record<CosmicLevel, LevelInfo> = {
  stars: {
    id: 'stars',
    name: 'Nearby stars',
    short: 'Nearby stars',
    scale: 'About 200 light-years across',
    tagline: 'The Sun’s neighbourhood, every star where it really is.',
    facts: [
      { label: 'Nearest star', value: 'Proxima Centauri', note: '4.25 light-years' },
      { label: 'Light from Sirius takes', value: '8.6 years' },
      { label: 'Ten nearest star systems', value: '2 visible to the naked eye', note: 'Alpha Centauri and Sirius' },
    ],
    measured:
      'Every point is a catalogued star or brown dwarf, placed in 3D from its measured parallax (mostly from ESA’s Gaia and Hipparcos missions, compiled by SIMBAD). Stars with confirmed planets come from the NASA Exoplanet Archive.',
    illustrated:
      'Brightness is what you would see from the camera’s position, but faint stars are boosted like a long-exposure photograph so that red dwarfs show up. Colours are approximate, from spectral types.',
    sections: [
      {
        title: 'Move and watch the parallax',
        body: 'Fly around: nearby stars slide across the more distant ones and brighten as you approach. The constellations only look the way they do from here.',
      },
      {
        title: 'Most neighbours are faint',
        body: 'Red dwarfs, cooler and smaller than the Sun, are by far the most common stars nearby, yet not one of them can be seen without a telescope. White dwarfs, the cooling cores of dead stars, and brown dwarfs, too small to sustain fusion, are here too.',
      },
      {
        title: 'Planets next door',
        body: 'Proxima Centauri, the nearest star, has a confirmed planet, Proxima b, in its habitable zone. Select a star to see its known planets.',
      },
    ],
    sources: [
      SIMBAD,
      { label: 'ESA Gaia mission', url: 'https://www.cosmos.esa.int/web/gaia' },
      { label: 'IAU Catalog of Star Names (WGSN)', url: 'https://www.iau.org/public/themes/naming_stars/' },
      { label: 'NASA Exoplanet Archive', url: 'https://exoplanetarchive.ipac.caltech.edu/' },
    ],
  },
  'milky-way': {
    id: 'milky-way',
    name: 'Milky Way',
    short: 'Milky Way',
    scale: 'About 100,000 light-years across',
    tagline: 'Our galaxy: a barred spiral of 100 to 400 billion stars.',
    facts: [
      { label: 'Sun to the Galactic centre', value: '26,600 light-years', note: '8.15 kpc (Reid et al. 2019)' },
      { label: 'Central black hole', value: 'Sagittarius A*', note: 'about 4 million solar masses' },
      { label: 'One orbit of the Sun', value: 'About 230 million years' },
      { label: 'Thickness of the disc', value: 'About 1,000 light-years' },
    ],
    measured:
      'The coloured points are 199 star-forming regions whose distances were measured directly, from the parallax of their masers, with radio telescopes across the globe (Reid et al. 2019). Colours mark the spiral arm each belongs to. Labelled landmarks have measured distances too.',
    illustrated:
      'The glowing disc is a model, not a picture: no one has seen our galaxy from outside. It follows the spiral-arm fits of Reid et al. (2019), a central bar about 5 kpc long (Wegg et al. 2015) and an exponential disc. The far side of the Galaxy, behind its dusty centre, is barely mapped, so the arms there are extrapolated.',
    sections: [
      {
        title: 'You are here',
        body: 'The Sun lies in the Local Arm, a short spur between the Sagittarius–Carina and Perseus arms. At this scale the whole of the previous view, the nearby stars, is far smaller than a single pixel at the Sun’s marker.',
      },
      {
        title: 'Seen from inside',
        body: 'From Earth, the disc appears as the band of the Milky Way across the night sky. Dust in the disc hides most of the Galaxy from visible light, which is why radio and infrared measurements map it.',
      },
    ],
    sources: [
      { label: 'Reid et al. 2019, ApJ 885, 131: spiral arms from maser parallaxes', url: 'https://doi.org/10.3847/1538-4357/ab4a11' },
      { label: 'Wegg, Gerhard & Portail 2015, MNRAS 450, 4050: the long bar', url: 'https://doi.org/10.1093/mnras/stv745' },
      { label: 'Bland-Hawthorn & Gerhard 2016, ARA&A 54, 529: the Galaxy in context', url: 'https://doi.org/10.1146/annurev-astro-081915-023441' },
      { label: 'Event Horizon Telescope: Sagittarius A*', url: 'https://eventhorizontelescope.org/' },
      SIMBAD,
    ],
  },
  'local-group': {
    id: 'local-group',
    name: 'Local Group',
    short: 'Local Group',
    scale: 'About 10 million light-years across',
    tagline: 'The Milky Way, Andromeda, Triangulum and dozens of dwarf galaxies, bound by gravity.',
    facts: [
      { label: 'Andromeda (M31)', value: '2.55 million light-years', note: 'McConnachie 2012' },
      { label: 'Andromeda is approaching at', value: 'About 110 km/s', note: 'van der Marel et al. 2012' },
      { label: 'Large Magellanic Cloud', value: '166,000 light-years' },
    ],
    measured:
      'Every galaxy is placed from its measured distance and sky position, and the dwarf galaxies are drawn at their measured half-light size (McConnachie 2012).',
    illustrated:
      'The Milky Way, Andromeda and Triangulum are drawn as particle discs with their measured tilt and approximate size; their detailed structure is illustrative.',
    sections: [
      {
        title: 'Two giants',
        body: 'Andromeda and the Milky Way hold most of the group’s mass, each with its own swarm of satellite galaxies. The Large and Small Magellanic Clouds, visible from the southern hemisphere, are the Milky Way’s largest companions.',
      },
      {
        title: 'A future encounter',
        body: 'Andromeda and the Milky Way are falling towards each other. Earlier work predicted a merger in about 5 billion years; a 2025 study that included the other galaxies’ pull put the chance of a merger within 10 billion years at about one in two (Sawala et al. 2025).',
      },
    ],
    sources: [
      { label: 'McConnachie 2012, AJ 144, 4: galaxies in and around the Local Group', url: 'https://doi.org/10.1088/0004-6256/144/1/4' },
      { label: 'van der Marel et al. 2012, ApJ 753, 8: M31’s velocity vector', url: 'https://doi.org/10.1088/0004-637X/753/1/8' },
      { label: 'Sawala et al. 2025, Nature Astronomy: no certain Milky Way–Andromeda collision', url: 'https://doi.org/10.1038/s41550-025-02563-1' },
    ],
  },
  'cosmic-web': {
    id: 'cosmic-web',
    name: 'Cosmic web',
    short: 'Cosmic web',
    scale: 'About 2 billion light-years across',
    tagline: 'Tens of thousands of real galaxies in 3D: clusters, filaments and the voids between them.',
    facts: [
      { label: 'Nearest large cluster', value: 'Virgo Cluster', note: 'about 53 million light-years, from redshift' },
      { label: 'Coma Cluster', value: 'About 320 million light-years' },
      { label: 'Hubble constant used', value: '70 km/s per megaparsec' },
    ],
    measured:
      'Each point is a galaxy from the 2MASS Redshift Survey (Huchra et al. 2012), the most complete infrared map of the nearby universe. Directions are measured precisely.',
    illustrated:
      'Distances come from redshift through Hubble’s law, so they are approximate: each galaxy’s own motion adds error and stretches clusters into “fingers” pointing at us. Nearby galaxies, whose motions swamp the expansion, are left out.',
    sections: [
      {
        title: 'The empty band',
        body: 'A gap runs through the map: the zone of avoidance, where dust in our own galaxy’s disc hides the galaxies behind it.',
      },
      {
        title: 'Laniakea',
        body: 'The Milky Way sits on the outskirts of the Laniakea Supercluster, which includes the Virgo Cluster and whose galaxies flow towards the Great Attractor, near the Norma Cluster (Tully et al. 2014).',
      },
    ],
    sources: [
      { label: 'Huchra et al. 2012, ApJS 199, 26: the 2MASS Redshift Survey', url: 'https://doi.org/10.1088/0067-0049/199/2/26' },
      { label: 'Tully et al. 2014, Nature 513, 71: the Laniakea supercluster', url: 'https://doi.org/10.1038/nature13674' },
      SIMBAD,
    ],
  },
  'observable-universe': {
    id: 'observable-universe',
    name: 'Observable universe',
    short: 'Universe',
    scale: 'About 93 billion light-years across',
    tagline: 'Everything whose light has had time to reach us since the Big Bang.',
    facts: [
      { label: 'Radius', value: '46.5 billion light-years', note: 'today’s distance to the horizon' },
      { label: 'Age of the universe', value: '13.8 billion years', note: 'Planck 2018' },
      { label: 'Temperature of the background', value: '2.7255 K', note: 'Fixsen 2009' },
      { label: 'Colour scale', value: '±0.0003 K', note: 'red slightly warmer, blue slightly cooler' },
    ],
    measured:
      'The sphere is painted with NASA’s WMAP nine-year map of the cosmic microwave background (Bennett et al. 2013): light released about 380,000 years after the Big Bang, when the universe first became transparent. It is the farthest light anyone can see.',
    illustrated:
      'This is a diagram, not a view: there is no outside of the universe. The sphere is centred on us, and observers elsewhere have observable universes of their own. Only the far half is drawn so the centre stays visible.',
    sections: [
      {
        title: 'Why 46 billion, not 13.8',
        body: 'Light from the edge has travelled for 13.8 billion years, but space expanded while it travelled: the matter that emitted it is now about 46 billion light-years away.',
      },
      {
        title: 'Everything so far',
        body: 'The galaxy map from the previous view is the small glow at the centre. The stars, the Milky Way and the Local Group are far too small to see at this scale.',
      },
    ],
    sources: [
      { label: 'NASA LAMBDA: WMAP nine-year ILC map', url: 'https://lambda.gsfc.nasa.gov/product/wmap/dr5/ilc_map_info.html' },
      { label: 'Bennett et al. 2013, ApJS 208, 20: WMAP nine-year maps', url: 'https://doi.org/10.1088/0067-0049/208/2/20' },
      { label: 'Planck Collaboration 2020, A&A 641, A6: cosmological parameters', url: 'https://doi.org/10.1051/0004-6361/201833910' },
      { label: 'Fixsen 2009, ApJ 707, 916: the CMB temperature', url: 'https://doi.org/10.1088/0004-637X/707/2/916' },
    ],
  },
}

export const SOLAR_SYSTEM_INFO = {
  name: 'Solar System',
  scale: 'About 9 billion km across (Neptune’s orbit)',
  tagline: 'The Sun, eight planets and their orbits, where they are right now.',
}
