import Link from 'next/link'
import CosmicOrder from '@/components/play/CosmicOrder'
import QuietPage from '@/components/QuietPage'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import Faq from '@/components/seo/Faq'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/play/daily')

export default function DailyPage() {
  return (
    <div className="relative z-10 mx-auto max-w-3xl px-4 pb-16 pt-28 sm:px-6">
      <QuietPage />
      <Breadcrumbs items={[['Play', '/play'], ['Cosmic Order', '/play/daily']]} />
      <h1 className="mb-6 mt-3 text-4xl font-bold text-white">Cosmic Order</h1>
      <CosmicOrder lang="en" />
      <div className="mt-14">
        <Faq
          title="About the challenge"
          items={[
            ['How do you play?', 'Put the five things in the right order, from top to bottom, and check. The ones in the right place lock, and you have four tries. The subject changes every day: size, gravity, length of the year, history and more.'],
            ['When is there a new puzzle?', 'At midnight where you are. Everyone gets the same puzzle on the same date, so you can compare results.'],
            ['What breaks a streak?', 'Missing a day or running out of tries. Your streak is kept in this browser, so clearing its data resets it.'],
            ['Where do the numbers come from?', 'Sizes, years, spins, gravity and temperatures are from NASA’s planetary fact sheets. Distances to stars and galaxies are current best estimates.'],
          ]}
        />
        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-purple-300">
          <Link href="/play">More games</Link>
          <Link href="/questions">Space questions, answered</Link>
          <Link href="/planet-comparison">Compare the planets</Link>
        </p>
      </div>
    </div>
  )
}
