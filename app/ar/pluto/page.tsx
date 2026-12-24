import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/pluto')

export default function Page() {
  return <ReferencePage slug="pluto" lang="ar" />
}
