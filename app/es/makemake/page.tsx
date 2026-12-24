import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/makemake')

export default function Page() {
  return <ReferencePage slug="makemake" lang="es" />
}
