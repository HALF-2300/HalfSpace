import ExperienceFrame, { AfterLinks } from '@/components/play/ExperienceFrame'
import RocketYard from '@/components/play/RocketYard'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/play/rocket')

export default function Page() {
  return (
    <ExperienceFrame crumbs={[['Play', '/play'], ['Rocket yard', '/play/rocket']]} title="Rocket yard" lead="Build a two-stage rocket and fly it into orbit. After the engines stop, only gravity and the air decide the path.">
      <RocketYard lang="en" />
      <AfterLinks lang="en" links={[['/journeys/understanding-orbits', 'Understanding orbits'], ['/tools/orbit-calculator', 'Orbit calculator'], ['/play', 'More games']]} />
    </ExperienceFrame>
  )
}
