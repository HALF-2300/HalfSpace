import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/saturn')

export default function Page() {
  return <ReferencePage slug="saturn" lang="ar" />
}
