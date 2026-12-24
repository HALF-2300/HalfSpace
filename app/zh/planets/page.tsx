import PlanetsPage from '@/components/reference/PlanetsPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/planets')

export default function Page() {
  return <PlanetsPage lang="zh" />
}
