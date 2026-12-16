import SpaceOS from './space-os'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/space/os')

export default function SpaceOSPage() {
  // NOTE: `/app/space/layout.tsx` adds global Space chrome (CTA/News/QuickNav).
  // We keep this route immersive by rendering a full-viewport, high z-index shell.
  return <SpaceOS />
}

