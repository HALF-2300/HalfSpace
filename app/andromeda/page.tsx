import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/andromeda')

export default function Page() {
  return <ReferencePage slug="andromeda" lang="en" />
}
