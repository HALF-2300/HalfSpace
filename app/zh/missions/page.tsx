import { MissionsIndex } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/missions', { title: '太空任务', description: '正在进行和计划中的任务，附官方来源。' })

export default function Page() {
  return <MissionsIndex lang="zh" />
}
