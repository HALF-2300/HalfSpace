import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/kuiper-belt')

export default function Page() {
  return <ReferencePage slug="kuiper-belt" lang="es" />
}
