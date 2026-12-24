import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/enceladus')

export default function Page() {
  return <ReferencePage slug="enceladus" lang="ar" />
}
