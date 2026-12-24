import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/phobos')

export default function Page() {
  return <ReferencePage slug="phobos" lang="es" />
}
