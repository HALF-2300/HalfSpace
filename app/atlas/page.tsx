import { AtlasIndex } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/atlas')

export default function Page() {
  return <AtlasIndex lang="en" />
}
