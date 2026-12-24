import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/galaxies')

export default function Page() {
  return <ReferencePage slug="galaxies" lang="ar" />
}
