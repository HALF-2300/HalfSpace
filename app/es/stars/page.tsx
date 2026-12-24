import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/stars')

export default function Page() {
  return <ReferencePage slug="stars" lang="es" />
}
