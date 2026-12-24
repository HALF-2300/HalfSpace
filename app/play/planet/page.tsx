import ExperienceFrame, { AfterLinks } from '@/components/play/ExperienceFrame'
import PlanetForge from '@/components/play/PlanetForge'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/play/planet')

export default function Page() {
  return (
    <ExperienceFrame crumbs={[['Play', '/play'], ['Planet forge', '/play/planet']]} title="Planet forge" lead="Make a world: mass, size, air and distance from a Sun-like star. Then try to keep a small settlement alive.">
      <PlanetForge lang="en" />
      <AfterLinks lang="en" links={[['/habitable-zone', 'The habitable zone'], ['/tools/weight-on-other-planets', 'Weight on other planets'], ['/play', 'More games']]} />
    </ExperienceFrame>
  )
}
