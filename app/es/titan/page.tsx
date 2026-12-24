import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/titan')

export default function Page() {
  return <ReferencePage slug="titan" lang="es" />
}
