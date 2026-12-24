import { TimelineIndex } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/timeline')

export default function Page() {
  return <TimelineIndex lang="es" />
}
