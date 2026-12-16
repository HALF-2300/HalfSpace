import SpaceTwinClient from '@/components/space/twin/SpaceTwinClient'
import universeModel from '@/data/space/universe-model.json'
import type { UniverseModel } from '@/components/space/twin/universeModel'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/space/twin')

export default function SpaceTwinPage() {
  return <SpaceTwinClient model={universeModel as UniverseModel} />
}

