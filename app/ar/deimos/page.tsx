import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/deimos')

export default function Page() {
  return <ReferencePage slug="deimos" lang="ar" />
}
