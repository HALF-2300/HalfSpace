import ExperienceFrame, { AfterLinks } from '@/components/play/ExperienceFrame'
import StationWalk from '@/components/play/StationWalk'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/play/station')

export default function Page() {
  return (
    <ExperienceFrame crumbs={[['Play', '/play'], ['Space station', '/play/station']]} title="Space station" lead="Walk through an ISS-like station, finish a task in each module, and see why orbit feels like floating.">
      <StationWalk lang="en" />
      <AfterLinks lang="en" links={[['/space-stations', 'Space stations'], ['/life-in-space', 'Life in space'], ['/play', 'More games']]} />
    </ExperienceFrame>
  )
}
