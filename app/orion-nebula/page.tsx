import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/orion-nebula')

export default function Page() {
  return <ReferencePage slug="orion-nebula" lang="en" />
}
