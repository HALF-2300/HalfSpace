import { SkyIndex } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/sky', { title: 'Eventos del cielo', description: 'Eclipses y lluvias de meteoros del calendario del sitio. Los eclipses solares llevan una nota de seguridad.' })

export default function Page() {
  return <SkyIndex lang="es" />
}
