import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/venus')

export default function Page() {
  return <ReferencePage slug="venus" lang="zh" />
}
