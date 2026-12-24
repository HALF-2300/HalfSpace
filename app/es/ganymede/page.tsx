import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/ganymede')

export default function Page() {
  return <ReferencePage slug="ganymede" lang="es" />
}
