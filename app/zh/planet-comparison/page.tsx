import PlanetsPage from '@/components/reference/PlanetsPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/planet-comparison')

export default function Page() {
  return <PlanetsPage lang="zh" compare />
}
