import YouAreHereClient from '@/components/sky/YouAreHereClient'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/you-are-here', {
  title: '你在这里：你在宇宙中的地址',
  description: '从你的城市到地球、太阳系、银河系和可观测宇宙。',
})

export default function Page() {
  return <YouAreHereClient lang="zh" />
}
