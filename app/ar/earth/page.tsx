import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/earth')

export default function Page() {
  return <ReferencePage slug="earth" lang="ar" />
}
