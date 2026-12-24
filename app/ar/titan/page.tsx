import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/titan')

export default function Page() {
  return <ReferencePage slug="titan" lang="ar" />
}
