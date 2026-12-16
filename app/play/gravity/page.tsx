import Link from 'next/link'
import GravityShot from '@/components/play/GravityShot'
import QuietPage from '@/components/QuietPage'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/play/gravity')

export default function GravityPage() {
  return (
    <div className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-28 text-gray-200 sm:px-6">
      <QuietPage />
      <Breadcrumbs items={[['Play', '/play'], ['Gravity Shot', '/play/gravity']]} />
      <h1 className="mt-3 text-4xl font-bold text-white">Gravity Shot</h1>
      <p className="mb-6 mt-2 max-w-2xl text-lg text-gray-300">Get the probe to the green ring. You have one push, and after that only gravity steers.</p>
      <GravityShot />
      <div className="mt-14 max-w-3xl text-lg leading-relaxed">
        <h2 className="text-2xl font-bold text-white">The real thing</h2>
        <p className="mt-3">
          Spacecraft do this for a living. Voyager 2 flew past Jupiter, Saturn, Uranus and Neptune on one launch, using each planet’s gravity to bend its path and pick up speed for the next. The trick is called a gravity assist, or slingshot.
        </p>
        <p className="mt-4">
          In the game, every world pulls on the probe with a force that falls with the square of the distance, as Newton described. Distances and sizes are squeezed to fit the screen, and nothing else pushes the probe: no air, no engines.
        </p>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-purple-300">
          <Link href="/tools/orbit-calculator">Orbit calculator</Link>
          <Link href="/questions/is-there-gravity-in-space">Is there gravity in space?</Link>
          <Link href="/play">More games</Link>
        </p>
      </div>
    </div>
  )
}
