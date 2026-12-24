import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/enceladus')

export default function Page() {
  return <ReferencePage slug="enceladus" lang="zh" />
}
