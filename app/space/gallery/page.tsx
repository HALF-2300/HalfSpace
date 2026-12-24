import { GalleryPage } from '@/components/reference/PicturePages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/space/gallery')

export default function Page() {
  return <GalleryPage lang="en" />
}
