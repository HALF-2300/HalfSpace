import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/charon')

export default function Page() {
  return <ReferencePage slug="charon" lang="en" />
}
