import { MysteryIndex } from '@/components/mysteries/MysteryPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/mysteries', { title: "ألغاز الفضاء", description: "أربعة وعشرون سؤالًا مفتوحًا في خمس غرف، مع صور وفرضيات ومصادر." })

export default function Page() {
  return <MysteryIndex lang="ar" />
}
