import ExperienceFrame, { AfterLinks } from '@/components/play/ExperienceFrame'
import PassportBook from '@/components/play/PassportBook'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/passport')

export default function Page() {
  return (
    <ExperienceFrame crumbs={[['Passport', '/passport']]} title="Space passport" lead="Stamps and visits stay in this browser. No account is needed, and nothing is sent away.">
      <PassportBook lang="en" />
      <AfterLinks lang="en" links={[['/play', 'Play'], ['/universe', 'Universe in 3D'], ['/tonight', 'Tonight’s sky']]} />
    </ExperienceFrame>
  )
}
