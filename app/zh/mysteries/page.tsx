import { MysteryIndex } from '@/components/mysteries/MysteryPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/mysteries', { title: "太空之谜", description: "五个展厅里的二十四个未解问题，附图片、假说和来源。" })

export default function Page() {
  return <MysteryIndex lang="zh" />
}
