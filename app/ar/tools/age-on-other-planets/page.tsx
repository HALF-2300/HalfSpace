import PersonalPage from '@/components/tools/PersonalPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/tools/age-on-other-planets')

export default function Page() {
  return <PersonalPage tool="age" lang="ar" />
}
