import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/andromeda')

export default function Page() {
  return <ReferencePage slug="andromeda" lang="zh" />
}
