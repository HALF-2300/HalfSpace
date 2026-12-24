import { SkyIndex } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/sky')

export default function Page() {
  return <SkyIndex lang="zh" />
}
