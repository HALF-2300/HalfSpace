import EraExplorer from '@/components/space/EraExplorer'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/space/eras')

export default function SpaceErasPage() {
  return <EraExplorer />
}
