import PlanetsPage from '@/components/reference/PlanetsPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/planets')

export default function Page() {
  return <PlanetsPage lang="ar" />
}
