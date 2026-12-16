import Link from 'next/link'
import LightSpeed from '@/components/play/LightSpeed'
import QuietPage from '@/components/QuietPage'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import Faq from '@/components/seo/Faq'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/play/light-speed')

export default function LightSpeedPage() {
  return (
    <div className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6">
      <QuietPage />
      <Breadcrumbs items={[['Play', '/play'], ['Ride a beam of light', '/play/light-speed']]} />
      <h1 className="mb-6 mt-3 text-4xl font-bold text-white">Ride a beam of light</h1>
      <LightSpeed />
      <div className="mt-12 max-w-3xl">
        <Faq
          items={[
            ['How fast is light?', 'Exactly 299,792.458 km a second in empty space. At that speed you could go around Earth seven and a half times in one second.'],
            ['Could a spaceship travel at light speed?', 'No. Anything with mass would need endless energy to get there. The fastest spacecraft so far, Parker Solar Probe, reaches about 0.06% of light speed when it swings past the Sun.'],
            ['Is this what it would look like?', 'No. The distances and times are real, but the streaking stars are only for effect: stars are so far away that you wouldn’t see them move. The planets are drawn far larger than they would appear.'],
          ]}
        />
        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-purple-300">
          <Link href="/questions/what-is-a-light-year">What is a light-year?</Link>
          <Link href="/tools/time-dilation-calculator">Time dilation calculator</Link>
          <Link href="/universe#solar-system">See the Solar System in 3D</Link>
        </p>
      </div>
    </div>
  )
}
