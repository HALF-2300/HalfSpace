import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/nebulae')

export default function Page() {
  return <ReferencePage slug="nebulae" lang="es" />
}
