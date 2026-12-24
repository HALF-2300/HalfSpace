import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/black-holes')

export default function Page() {
  return <ReferencePage slug="black-holes" lang="zh" />
}
