import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/asteroid-belt')

export default function Page() {
  return <ReferencePage slug="asteroid-belt" lang="es" />
}
