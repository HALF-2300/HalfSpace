import { TimelineIndex } from '@/components/wings/WingPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/timeline')

export default function Page() {
  return <TimelineIndex lang="en" />
}
