import TonightPage from '@/components/sky/TonightPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/tonight', {
  title: '今夜星空',
  description: '今晚从你的城市能看到哪些行星、何时看、朝哪里看，以及月球和星座。',
})

export default function Page() {
  return <TonightPage lang="zh" />
}
