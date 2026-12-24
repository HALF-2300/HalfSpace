import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/makemake')

export default function Page() {
  return <ReferencePage slug="makemake" lang="ar" />
}
