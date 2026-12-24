import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/triton')

export default function Page() {
  return <ReferencePage slug="triton" lang="es" />
}
