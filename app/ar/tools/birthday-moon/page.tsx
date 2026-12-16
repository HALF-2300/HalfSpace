import PersonalPage from '@/components/tools/PersonalPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/tools/birthday-moon')

export default function Page() {
  return <PersonalPage tool="moon" lang="ar" />
}
