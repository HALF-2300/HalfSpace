import { MissionsIndex } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/missions')

export default function Page() {
  return <MissionsIndex lang="ar" />
}
