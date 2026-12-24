import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/nebulae')

export default function Page() {
  return <ReferencePage slug="nebulae" lang="zh" />
}
