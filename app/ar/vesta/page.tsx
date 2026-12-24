import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/vesta')

export default function Page() {
  return <ReferencePage slug="vesta" lang="ar" />
}
