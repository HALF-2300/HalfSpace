import { MissionsIndex } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/missions')

export default function Page() {
  return <MissionsIndex lang="es" />
}
