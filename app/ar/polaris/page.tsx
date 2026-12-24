import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/polaris')

export default function Page() {
  return <ReferencePage slug="polaris" lang="ar" />
}
