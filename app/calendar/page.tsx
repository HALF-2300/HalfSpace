import CalendarPage from '@/components/sky/CalendarPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/calendar')

export default function Page() {
  return <CalendarPage lang="en" />
}
