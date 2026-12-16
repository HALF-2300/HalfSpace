import PersonalPage from '@/components/tools/PersonalPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/tools/weight-on-other-planets')

export default function Page() {
  return <PersonalPage tool="weight" lang="ar" />
}
