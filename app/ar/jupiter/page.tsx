import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/jupiter')

export default function Page() {
  return <ReferencePage slug="jupiter" lang="ar" />
}
