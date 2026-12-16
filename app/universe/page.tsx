import type { Metadata } from 'next'
import UniverseClient from '@/components/explorer/UniverseClient'
import { DATA_SOURCES } from '@/lib/explorer/catalog'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/universe')

const NOTES = [
  {
    title: 'One continuous journey',
    body: 'Thirteen stops, from a single world to everything we can see: Earth, the Moon, the planets, the whole Solar System, the nearby stars, the Milky Way, the Local Group of galaxies, the cosmic web and the observable universe. Keep zooming out from the Solar System and the view carries on without a cut, from kilometres to light-years.',
  },
  {
    title: 'Real positions, right now',
    body: 'Each body sits where it actually is at the displayed time, computed in your browser from JPL’s published orbital elements and a lunar theory, and checked against JPL Horizons. Earth’s day–night line, the Moon’s phase and the distances shown are all derived from those positions.',
  },
  {
    title: 'True scale',
    body: 'Sizes and distances are not exaggerated. That is why Mars and Jupiter are only points of light from Earth, and why the journey pulls far back while travelling: the Solar System is mostly empty space.',
  },
  {
    title: 'Real catalogues beyond the planets',
    body: 'Over 20,000 stars and brown dwarfs placed by their measured parallaxes (SIMBAD, mostly Gaia and Hipparcos) with 595 confirmed planets from the NASA Exoplanet Archive; 199 star-forming regions whose parallaxes trace the Milky Way’s spiral arms (Reid et al. 2019); 101 galaxies of the Local Group (McConnachie 2012); 43,000 galaxies of the 2MASS Redshift Survey; and NASA’s WMAP map of the cosmic microwave background.',
  },
  {
    title: 'Models are labelled as models',
    body: 'Nobody has photographed the Milky Way from outside, so its glowing disc is a model built from published spiral-arm fits; the far side is extrapolated and drawn dashed. Venus, Saturn, Uranus and Neptune have no true-colour global maps, so they are simplified renderings in their typical colours. Every panel separates measured data from illustration.',
  },
  {
    title: 'Real imagery',
    body: 'Earth uses NASA’s Blue Marble and Black Marble (city lights); Mercury, MESSENGER’s global mosaic; the Moon, the Lunar Reconnaissance Orbiter’s; Mars, the Viking orbiter mosaic; Jupiter, Cassini’s map from its 2000 flyby. Saturn’s rings follow the measured ring radii and opacities. The Sun’s panel shows today’s image from NASA’s Solar Dynamics Observatory.',
  },
  {
    title: 'Measured facts, labelled',
    body: 'Values marked “Measured” come from NASA’s Planetary Fact Sheets; values under “Right now” are computed for the displayed time. Simplifications are stated: Earth is shown without clouds, and Jupiter’s clouds have moved since Cassini mapped them.',
  },
]

export default function UniversePage() {
  return (
    <>
      <h1 className="sr-only">Explore the universe in 3D, from Earth to the observable universe</h1>
      <UniverseClient />
      <section className="relative z-10 mx-auto max-w-6xl px-4 py-16 text-white" aria-labelledby="universe-how">
        <h2 id="universe-how" className="text-3xl font-bold text-gradient">
          How this view works
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {NOTES.map((note) => (
            <div key={note.title} className="glass rounded-2xl border border-purple-500/20 p-6">
              <h3 className="text-lg font-semibold">{note.title}</h3>
              <p className="mt-2 leading-relaxed text-gray-300">{note.body}</p>
            </div>
          ))}
        </div>
        <h3 className="mt-10 text-sm font-semibold uppercase tracking-widest text-gray-400">Data sources</h3>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {DATA_SOURCES.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-purple-300 underline-offset-2 hover:underline">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
