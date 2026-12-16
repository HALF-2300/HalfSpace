import ComingSoon from '@/components/ComingSoon'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/solar-system-moons')

export default function SolarSystemMoonsPage() {
  return <ComingSoon slugSegment="solar-system-moons" locale="en" />
}

