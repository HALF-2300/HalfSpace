import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/halleys-comet')

export default function Page() {
  return <ReferencePage slug="halleys-comet" lang="ar" />
}
