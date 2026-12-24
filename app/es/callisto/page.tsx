import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/callisto')

export default function Page() {
  return <ReferencePage slug="callisto" lang="es" />
}
