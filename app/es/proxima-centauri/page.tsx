import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/proxima-centauri')

export default function Page() {
  return <ReferencePage slug="proxima-centauri" lang="es" />
}
