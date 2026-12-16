import Link from 'next/link'
import QuietPage from '@/components/QuietPage'
import Faq from '@/components/seo/Faq'
import TonightClient from '@/components/sky/TonightClient'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/tonight')

const QUESTIONS: [string, string][] = [
  [
    'Which planets can I see with the naked eye?',
    'Mercury, Venus, Mars, Jupiter and Saturn. Not all of them are up on any one night: the list above shows which ones are, when, and where to look. Uranus needs binoculars and Neptune a telescope.',
  ],
  [
    'How do I tell a planet from a star?',
    'Planets shine with a steady light, while stars twinkle. Planets also keep close to the path the Sun and Moon take across the sky, so you will not find one near the Big Dipper or the Southern Cross.',
  ],
  [
    'When is the best time to look?',
    'For faint stars and the Milky Way, wait until the Sun is well below the horizon and choose a night near new Moon. Bright planets can be seen as soon as dusk falls. Give your eyes about 20 minutes to adjust, and avoid bright screens.',
  ],
  [
    'Does this show clouds or the space station?',
    'No. It shows where things are, not the weather, so check a local forecast. Satellites are not included either.',
  ],
]

export default function TonightPage() {
  return (
    <div className="pt-20">
      <QuietPage />
      <h1 className="sr-only">The night sky tonight: planets, Moon and constellations from your city</h1>
      <TonightClient />
      <div className="relative z-10 mx-auto max-w-3xl px-4 pb-16 text-gray-200 sm:px-6">
        <Faq items={QUESTIONS} />
        <h2 className="mt-12 text-2xl font-bold text-white">How this is worked out</h2>
        <p className="mt-3 leading-relaxed">
          Planet positions come from orbital elements published by NASA’s Jet Propulsion Laboratory, and the Moon’s from a lunar theory. Both are checked against JPL’s Horizons system.
          The stars are the real ones, from the Yale Bright Star Catalogue. Rise and set times assume a flat horizon, so hills and buildings will change them a little. If you share your
          location it is used only in this page, and is never sent to us.
        </p>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-purple-300">
          <Link href="/calendar" className="hover:text-purple-200">Astronomy calendar</Link>
          <Link href="/moon-phases" className="hover:text-purple-200">How Moon phases work</Link>
          <Link href="/planets" className="hover:text-purple-200">Meet the planets</Link>
          <Link href="/universe" className="hover:text-purple-200">Fly there in 3D</Link>
        </p>
      </div>
    </div>
  )
}
