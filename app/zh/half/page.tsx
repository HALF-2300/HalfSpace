import HalfSkyClient from '@/components/sky/HalfSkyClient'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/half', {
  title: '此刻你的半边天空',
  description: '查看此刻哪些行星和亮星在你的地平线之上，以及地球挡住了宇宙的哪一半。',
})

export default function Page() {
  return <HalfSkyClient lang="zh" />
}
