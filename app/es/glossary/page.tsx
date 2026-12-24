import { GlossaryIndex } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/glossary')

export default function Page() {
  return <GlossaryIndex lang="es" />
}
