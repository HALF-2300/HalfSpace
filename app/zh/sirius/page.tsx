import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/sirius')

export default function Page() {
  return <ReferencePage slug="sirius" lang="zh" />
}
