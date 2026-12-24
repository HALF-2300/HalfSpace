import DayOnWorld from '@/components/experiences/DayOnWorld'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/day-on-another-world')

export default function Page() {
  return <DayOnWorld lang="en" />
}
