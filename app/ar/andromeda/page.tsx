import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/andromeda')

export default function Page() {
  return <ReferencePage slug="andromeda" lang="ar" />
}
