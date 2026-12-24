import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/vesta')

export default function Page() {
  return <ReferencePage slug="vesta" lang="zh" />
}
