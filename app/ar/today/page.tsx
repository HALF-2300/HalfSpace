import ComingSoon from '@/components/ComingSoon'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/today')

export default function ArTodayPage() {
  return <ComingSoon slugSegment="today" locale="ar" />
}
