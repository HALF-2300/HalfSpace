import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/solar-system')

export default function Page() {
  return <ReferencePage slug="solar-system" lang="ar" />
}
