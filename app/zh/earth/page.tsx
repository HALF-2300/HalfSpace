import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/earth')

export default function Page() {
  return <ReferencePage slug="earth" lang="zh" />
}
