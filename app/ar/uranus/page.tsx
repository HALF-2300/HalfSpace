import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/uranus')

export default function Page() {
  return <ReferencePage slug="uranus" lang="ar" />
}
