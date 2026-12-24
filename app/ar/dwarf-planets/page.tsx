import DwarfPlanetsPage from '@/components/reference/DwarfPlanetsPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/dwarf-planets')

export default function Page() {
  return <DwarfPlanetsPage lang="ar" />
}
