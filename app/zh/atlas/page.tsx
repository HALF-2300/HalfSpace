import { AtlasIndex } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/atlas', { title: '图谱', description: '已核对的地点与天体。每个条目打开其参考页。' })

export default function Page() {
  return <AtlasIndex lang="zh" />
}
