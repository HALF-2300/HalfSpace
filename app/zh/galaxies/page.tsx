import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/galaxies')

export default function Page() {
  return <ReferencePage slug="galaxies" lang="zh" />
}
