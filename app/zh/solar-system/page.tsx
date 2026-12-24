import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/solar-system')

export default function Page() {
  return <ReferencePage slug="solar-system" lang="zh" />
}
