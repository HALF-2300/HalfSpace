import { SkyIndex } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/sky', { title: '天象', description: '来自本站日历的日食、月食和流星雨。日食附有安全说明。' })

export default function Page() {
  return <SkyIndex lang="zh" />
}
