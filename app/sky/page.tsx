import { SkyIndex } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/sky')

export default function Page() {
  return <SkyIndex lang="en" />
}
