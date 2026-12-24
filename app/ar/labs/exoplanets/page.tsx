import { LabExoplanets } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/labs/exoplanets')

export default function Page() {
  return <LabExoplanets lang="ar" />
}
