import dynamic from 'next/dynamic'
import { getCatalogInput } from './lib/serverCatalog'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/space/packager')

/** Builds links from the browser's address, so it can't be drawn ahead of time. */
const PackagerClient = dynamic(() => import('./PackagerClient'), { ssr: false })

export default function SpacePackagerPage() {
  return <PackagerClient catalogInput={getCatalogInput()} />
}

