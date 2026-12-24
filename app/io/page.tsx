import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/io')

export default function Page() {
  return <ReferencePage slug="io" lang="en" />
}
