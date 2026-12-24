import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/pleiades')

export default function Page() {
  return <ReferencePage slug="pleiades" lang="ar" />
}
