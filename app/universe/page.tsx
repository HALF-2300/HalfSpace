import type { Metadata } from 'next'
import UniverseClient from '@/components/explorer/UniverseClient'
import { DATA_SOURCES } from '@/lib/explorer/catalog'

export const metadata: Metadata = {
  title: 'Explore the Solar System in 3D: Earth, Moon, Mars, Jupiter | HalfSPACE',
  description:
    'Fly from Earth to the Moon, Mars and Jupiter at true scale. Planet positions are computed for the current date from JPL orbital elements, with NASA imagery and measured data for every stop.',
}

const NOTES = [
  {
    title: 'Real positions, right now',
    body: 'Each body sits where it actually is at the displayed time, computed in your browser from JPL’s published orbital elements and a lunar theory, and checked against JPL Horizons. Earth’s day–night line, the Moon’s phase and the distances shown are all derived from those positions.',
  },
  {
    title: 'True scale',
    body: 'Sizes and distances are not exaggerated. That is why Mars and Jupiter are only points of light from Earth, and why the journey pulls far back while travelling: the Solar System is mostly empty space.',
  },
  {
    title: 'Real imagery',
    body: 'Earth uses NASA’s Blue Marble and Black Marble (city lights); the Moon, the Lunar Reconnaissance Orbiter’s global mosaic; Mars, the Viking orbiter mosaic; Jupiter, Cassini’s map from its 2000 flyby. The sky is the Yale Bright Star Catalogue.',
  },
  {
    title: 'Measured facts, labelled',
    body: 'Values marked “Measured” come from NASA’s Planetary Fact Sheets; values under “Right now” are computed for the displayed time. Simplifications are stated: Earth is shown without clouds, and Jupiter’s clouds have moved since Cassini mapped them.',
  },
]

export default function UniversePage() {
  return (
    <>
      <h1 className="sr-only">Explore the Solar System in 3D</h1>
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
