import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/nebulae')

export default function Page() {
  return <ReferencePage slug="nebulae" lang="ar" />
}
