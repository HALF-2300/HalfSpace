import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/betelgeuse')

export default function Page() {
  return <ReferencePage slug="betelgeuse" lang="es" />
}
