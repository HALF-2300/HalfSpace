import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/stars')

export default function Page() {
  return <ReferencePage slug="stars" lang="en" />
}
