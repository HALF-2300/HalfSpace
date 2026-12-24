import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/phobos')

export default function Page() {
  return <ReferencePage slug="phobos" lang="ar" />
}
