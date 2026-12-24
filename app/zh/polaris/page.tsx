import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/polaris')

export default function Page() {
  return <ReferencePage slug="polaris" lang="zh" />
}
