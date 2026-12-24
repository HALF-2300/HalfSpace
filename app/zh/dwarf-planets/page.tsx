import DwarfPlanetsPage from '@/components/reference/DwarfPlanetsPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/dwarf-planets')

export default function Page() {
  return <DwarfPlanetsPage lang="zh" />
}
