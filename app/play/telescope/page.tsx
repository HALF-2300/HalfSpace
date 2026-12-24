import ExperienceFrame, { AfterLinks } from '@/components/play/ExperienceFrame'
import TelescopeNight from '@/components/play/TelescopeNight'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/play/telescope')

export default function Page() {
  return (
    <ExperienceFrame crumbs={[['Play', '/play'], ['Telescope night', '/play/telescope']]} title="Telescope night" lead="Point a telescope at tonight’s sky from your city. Find the Moon, bright planets and Orion’s belt.">
      <TelescopeNight lang="en" />
      <AfterLinks lang="en" links={[['/tonight', 'Tonight’s sky'], ['/telescopes', 'How telescopes work'], ['/play', 'More games']]} />
    </ExperienceFrame>
  )
}
