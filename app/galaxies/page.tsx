import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/galaxies')

export default function Page() {
  return <ReferencePage slug="galaxies" lang="en" />
}
