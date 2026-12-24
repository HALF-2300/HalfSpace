import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/oort-cloud')

export default function Page() {
  return <ReferencePage slug="oort-cloud" lang="en" />
}
