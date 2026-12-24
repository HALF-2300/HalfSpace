import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/eris')

export default function Page() {
  return <ReferencePage slug="eris" lang="ar" />
}
