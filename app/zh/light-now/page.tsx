import LightNowClient from '@/components/sky/LightNowClient'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/light-now', {
  title: '此刻到达的光',
  description: '月亮、太阳、行星、亮星和仙女座星系的光离开了多久才到达你。',
})

export default function Page() {
  return <LightNowClient lang="zh" />
}
