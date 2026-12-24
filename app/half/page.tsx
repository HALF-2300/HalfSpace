import HalfSkyClient from '@/components/sky/HalfSkyClient'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/half')

export default function Page() {
  return <HalfSkyClient lang="en" />
}
