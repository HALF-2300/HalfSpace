import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/haumea')

export default function Page() {
  return <ReferencePage slug="haumea" lang="ar" />
}
