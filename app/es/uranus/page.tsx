import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/uranus')

export default function Page() {
  return <ReferencePage slug="uranus" lang="es" />
}
