import { LabScale } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/labs/scale')

export default function Page() {
  return <LabScale lang="en" />
}
