import TodayPage from '@/components/today/TodayPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/today')

export default function ArTodayPage() {
  return <TodayPage locale="ar" />
}
