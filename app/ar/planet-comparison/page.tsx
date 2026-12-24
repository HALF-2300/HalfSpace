import PlanetsPage from '@/components/reference/PlanetsPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/planet-comparison')

export default function Page() {
  return <PlanetsPage lang="ar" compare />
}
