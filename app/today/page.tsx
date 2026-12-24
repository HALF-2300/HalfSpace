import TodayPage from '@/components/today/TodayPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/today')

export default function TodayInSpacePage() {
  return <TodayPage locale="en" />
}
