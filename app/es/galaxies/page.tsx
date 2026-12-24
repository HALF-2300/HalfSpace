import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/galaxies')

export default function Page() {
  return <ReferencePage slug="galaxies" lang="es" />
}
