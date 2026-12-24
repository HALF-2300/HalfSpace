import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/halleys-comet')

export default function Page() {
  return <ReferencePage slug="halleys-comet" lang="zh" />
}
