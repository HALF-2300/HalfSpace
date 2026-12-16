import HistoricalImagesGallery from '@/components/HistoricalImagesGallery'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/historical-images')

export default function HistoricalImagesPage() {
  return <HistoricalImagesGallery />
}

