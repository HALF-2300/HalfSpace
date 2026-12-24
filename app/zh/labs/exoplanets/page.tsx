import { LabExoplanets } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/labs/exoplanets')

export default function Page() {
  return <LabExoplanets lang="zh" />
}
