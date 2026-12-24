import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/io')

export default function Page() {
  return <ReferencePage slug="io" lang="ar" />
}
