import { JourneyIndex } from '@/components/journeys/JourneyPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/journeys')

export default function JourneysPage() {
  return <JourneyIndex lang="en" />
}
