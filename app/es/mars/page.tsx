import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/mars')

export default function Page() {
  return <ReferencePage slug="mars" lang="es" />
}
