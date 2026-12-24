import ExperienceFrame, { AfterLinks } from '@/components/play/ExperienceFrame'
import MarsDrive from '@/components/play/MarsDrive'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/play/mars')

export default function Page() {
  return (
    <ExperienceFrame crumbs={[['Play', '/play'], ['Mars drive', '/play/mars']]} title="Mars drive" lead="Drive a rover across a Jezero-like map, collect three samples, and watch the battery and the dust.">
      <MarsDrive lang="en" />
      <AfterLinks lang="en" links={[['/mars', 'Mars facts'], ['/journeys/earth-and-moon', 'Land on the Moon or Mars'], ['/play', 'More games']]} />
    </ExperienceFrame>
  )
}
