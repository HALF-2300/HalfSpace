import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/haumea')

export default function Page() {
  return <ReferencePage slug="haumea" lang="en" />
}
