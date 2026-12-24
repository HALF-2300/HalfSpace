import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/triton')

export default function Page() {
  return <ReferencePage slug="triton" lang="en" />
}
