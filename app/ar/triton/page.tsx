import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/triton')

export default function Page() {
  return <ReferencePage slug="triton" lang="ar" />
}
