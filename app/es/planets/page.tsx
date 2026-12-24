import PlanetsPage from '@/components/reference/PlanetsPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/planets')

export default function Page() {
  return <PlanetsPage lang="es" />
}
