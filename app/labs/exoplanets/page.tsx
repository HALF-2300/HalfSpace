import { LabExoplanets } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/labs/exoplanets')

export default function Page() {
  return <LabExoplanets lang="en" />
}
