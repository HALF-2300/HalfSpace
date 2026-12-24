import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/triton')

export default function Page() {
  return <ReferencePage slug="triton" lang="zh" />
}
