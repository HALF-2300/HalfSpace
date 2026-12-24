import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/proxima-centauri')

export default function Page() {
  return <ReferencePage slug="proxima-centauri" lang="zh" />
}
