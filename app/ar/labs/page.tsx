import { LabsIndex } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/labs')

export default function Page() {
  return <LabsIndex lang="ar" />
}
