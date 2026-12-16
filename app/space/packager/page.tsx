import PackagerClient from './PackagerClient'
import { getCatalogInput } from './lib/serverCatalog'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/space/packager')

export default function SpacePackagerPage() {
  return <PackagerClient catalogInput={getCatalogInput()} />
}

