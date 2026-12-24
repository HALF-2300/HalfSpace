import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/mercury')

export default function Page() {
  return <ReferencePage slug="mercury" lang="zh" />
}
