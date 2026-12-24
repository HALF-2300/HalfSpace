import MoonsPage from '@/components/reference/MoonsPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/solar-system-moons')

export default function Page() {
  return <MoonsPage lang="zh" />
}
