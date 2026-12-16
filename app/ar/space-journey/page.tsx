import ComingSoon from '@/components/ComingSoon'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/space-journey')

export default function ArSpaceJourneyPage() {
  return <ComingSoon slugSegment="space-journey" locale="ar" />
}
