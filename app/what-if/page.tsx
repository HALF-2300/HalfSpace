import WhatIf from '@/components/experiences/WhatIf'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/what-if')

export default function Page() {
  return <WhatIf lang="en" />
}
