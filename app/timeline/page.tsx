import CinematicTimeline from '@/components/CinematicTimeline'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/timeline')

export default function TimelinePage() {
  return <CinematicTimeline />
}

