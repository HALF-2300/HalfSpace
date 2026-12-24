import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/neptune')

export default function Page() {
  return <ReferencePage slug="neptune" lang="ar" />
}
