import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/exoplanets')

export default function Page() {
  return <ReferencePage slug="exoplanets" lang="ar" />
}
