import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/polaris')

export default function Page() {
  return <ReferencePage slug="polaris" lang="es" />
}
