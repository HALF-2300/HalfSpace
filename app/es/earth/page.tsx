import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/earth')

export default function Page() {
  return <ReferencePage slug="earth" lang="es" />
}
