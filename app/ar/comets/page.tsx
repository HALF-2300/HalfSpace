import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/comets')

export default function Page() {
  return <ReferencePage slug="comets" lang="ar" />
}
