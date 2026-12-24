import { MysteryIndex } from '@/components/mysteries/MysteryPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/mysteries')

export default function Page() {
  return <MysteryIndex lang="en" />
}
