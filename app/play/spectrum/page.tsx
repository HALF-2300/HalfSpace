import ExperienceFrame, { AfterLinks } from '@/components/play/ExperienceFrame'
import StarlightDetective from '@/components/play/StarlightDetective'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/play/spectrum')

export default function Page() {
  return (
    <ExperienceFrame crumbs={[['Play', '/play'], ['Starlight detective', '/play/spectrum']]} title="Starlight detective" lead="Nobody has ever touched a star. Read the dark lines in its light to find what it is made of, then measure how fast a galaxy is leaving.">
      <StarlightDetective lang="en" />
      <AfterLinks lang="en" links={[['/tools/redshift-calculator', 'Redshift calculator'], ['/mysteries/hubble-tension', 'The Hubble tension'], ['/stars', 'Stars'], ['/play', 'More games']]} />
    </ExperienceFrame>
  )
}
