import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/europa')

export default function Page() {
  return <ReferencePage slug="europa" lang="en" />
}
