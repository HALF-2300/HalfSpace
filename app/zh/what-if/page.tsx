import WhatIf from '@/components/experiences/WhatIf'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/what-if', {
  title: "如果……会怎样？移动地球、移动月球、造一个黑洞",
  description: "把地球移到别的轨道，把月球拉近，或把太阳压成黑洞。每个答案都用真实的物理算出来。",
})

export default function Page() {
  return <WhatIf lang="zh" />
}
