import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/betelgeuse')

export default function Page() {
  return <ReferencePage slug="betelgeuse" lang="ar" />
}
