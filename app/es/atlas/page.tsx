import { AtlasIndex } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/atlas', { title: 'Atlas', description: 'Lugares y objetos revisados. Cada entrada abre su página de referencia.' })

export default function Page() {
  return <AtlasIndex lang="es" />
}
