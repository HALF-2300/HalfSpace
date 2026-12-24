import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/callisto')

export default function Page() {
  return <ReferencePage slug="callisto" lang="ar" />
}
