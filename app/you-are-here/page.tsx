import YouAreHereClient from '@/components/sky/YouAreHereClient'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/you-are-here')

export default function Page() {
  return <YouAreHereClient lang="en" />
}
