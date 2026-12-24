import { MissionsIndex } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/missions')

export default function Page() {
  return <MissionsIndex lang="zh" />
}
