import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/andromeda')

export default function Page() {
  return <ReferencePage slug="andromeda" lang="es" />
}
