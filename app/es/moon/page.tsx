import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/moon')

export default function Page() {
  return <ReferencePage slug="moon" lang="es" />
}
