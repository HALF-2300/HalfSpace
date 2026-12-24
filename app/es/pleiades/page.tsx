import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/pleiades')

export default function Page() {
  return <ReferencePage slug="pleiades" lang="es" />
}
