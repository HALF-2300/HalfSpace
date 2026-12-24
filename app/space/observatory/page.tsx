import Link from 'next/link'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/space/observatory')

const TELESCOPES = [
  {
    name: 'Hubble Space Telescope',
    launched: '24 April 1990',
    light: 'Visible, ultraviolet and near-infrared',
    place: 'Low Earth orbit',
    text: 'Hubble still returns images of planets, nebulae and distant galaxies. Its long record is why many of the pictures people know of the universe exist at all.',
    source: 'https://science.nasa.gov/mission/hubble/',
    sourceLabel: 'NASA: Hubble',
  },
  {
    name: 'James Webb Space Telescope',
    launched: '25 December 2021',
    light: 'Infrared',
    place: 'About 1.5 million km from Earth, near L2',
    text: 'Webb sees through dust that blocks visible light, and it can observe some of the first galaxies. Infrared pictures are coloured so the eye can read them; the captions on our gallery say when that has been done.',
    source: 'https://science.nasa.gov/mission/webb/',
    sourceLabel: 'NASA: Webb',
  },
  {
    name: 'Kepler Space Telescope',
    launched: '7 March 2009, retired 2018',
    light: 'Visible light, watching for tiny dips in starlight',
    place: 'Earth-trailing solar orbit',
    text: 'Kepler stared at one patch of sky and found thousands of planets around other stars. That census is why we now know planets are common.',
    source: 'https://science.nasa.gov/mission/kepler/',
    sourceLabel: 'NASA: Kepler',
  },
  {
    name: 'Nancy Grace Roman Space Telescope',
    launched: '30 August 2026',
    light: 'Infrared, with a wide field of view',
    place: 'On the way to L2 after launch',
    text: 'Roman launched on 30 August 2026. It is built to survey large areas of sky for dark energy and planets around other stars. Early operations are still under way.',
    source: 'https://science.nasa.gov/mission/roman-space-telescope/',
    sourceLabel: 'NASA: Roman',
  },
]

export default function ObservatoryPage() {
  return (
    <article className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-300">HalfSPACE</p>
      <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">Observatory</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-200">
        The telescopes that made the pictures, what kind of light they collect, and where to go next. News items on this site need a primary source and a real event date. Unverified stories stay out.
      </p>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-white">Telescopes</h2>
        <ul className="mt-6 grid gap-5">
          {TELESCOPES.map((scope) => (
            <li key={scope.name} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-xl font-bold text-white">{scope.name}</h3>
              <dl className="mt-3 grid gap-2 text-sm text-gray-300 sm:grid-cols-3">
                <div>
                  <dt className="text-gray-400">Launch</dt>
                  <dd className="font-medium text-white">{scope.launched}</dd>
                </div>
                <div>
                  <dt className="text-gray-400">Light</dt>
                  <dd className="font-medium text-white">{scope.light}</dd>
                </div>
                <div>
                  <dt className="text-gray-400">Where it is</dt>
                  <dd className="font-medium text-white">{scope.place}</dd>
                </div>
              </dl>
              <p className="mt-4 text-gray-200">{scope.text}</p>
              <a href={scope.source} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-purple-300 underline-offset-4 hover:underline">
                {scope.sourceLabel}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 p-6">
          <h2 className="text-xl font-bold text-white">Visible light</h2>
          <p className="mt-3 text-gray-200">The colours our eyes can see. Dust clouds can hide what lies behind them.</p>
        </div>
        <div className="rounded-2xl border border-white/10 p-6">
          <h2 className="text-xl font-bold text-white">Infrared light</h2>
          <p className="mt-3 text-gray-200">Longer wavelengths than visible light. Infrared can pass through dust and show cooler or more distant objects.</p>
        </div>
      </section>

      <p className="mt-12 flex flex-wrap gap-4 text-sm font-semibold text-purple-300">
        <Link href="/space/gallery" className="hover:text-purple-200">Space pictures</Link>
        <Link href="/telescopes" className="hover:text-purple-200">Telescopes guide</Link>
        <Link href="/live" className="hover:text-purple-200">Sourced news and missions</Link>
        <Link href="/tonight" className="hover:text-purple-200">Tonight’s sky</Link>
      </p>
    </article>
  )
}
