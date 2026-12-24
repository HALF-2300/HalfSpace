import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/sun')

export default function Page() {
  return <ReferencePage slug="sun" lang="ar" />
}
