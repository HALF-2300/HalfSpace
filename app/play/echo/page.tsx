import ExperienceFrame, { AfterLinks } from '@/components/play/ExperienceFrame'
import MoonEcho from '@/components/play/MoonEcho'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/play/echo')

export default function Page() {
  return (
    <ExperienceFrame crumbs={[['Play', '/play'], ['Moon echo', '/play/echo']]} title="Moon echo" lead="Time a radio ping to the Moon and back, then turn that delay into a distance.">
      <MoonEcho lang="en" />
      <AfterLinks lang="en" links={[['/questions/how-far-is-the-moon', 'How far away is the Moon?'], ['/moon', 'The Moon'], ['/play', 'More games']]} />
    </ExperienceFrame>
  )
}
