import { MissionsIndex } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/missions', { title: 'Misiones espaciales', description: 'Misiones actuales y previstas, con fuentes oficiales.' })

export default function Page() {
  return <MissionsIndex lang="es" />
}
