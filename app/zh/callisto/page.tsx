import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/callisto')

export default function Page() {
  return <ReferencePage slug="callisto" lang="zh" />
}
