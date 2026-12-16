import { JourneyIndex } from '@/components/journeys/JourneyPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/journeys')

export default function JourneysPage() {
  return <JourneyIndex lang="ar" />
}
