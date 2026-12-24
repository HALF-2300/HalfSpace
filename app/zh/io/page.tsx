import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/io')

export default function Page() {
  return <ReferencePage slug="io" lang="zh" />
}
