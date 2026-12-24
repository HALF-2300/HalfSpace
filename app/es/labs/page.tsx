import { LabsIndex } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/labs')

export default function Page() {
  return <LabsIndex lang="es" />
}
