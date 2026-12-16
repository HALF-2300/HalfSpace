import GalaxyMap from '@/components/GalaxyMap'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/galaxy-map')

export default function GalaxyMapPage() {
  return <GalaxyMap />
}

