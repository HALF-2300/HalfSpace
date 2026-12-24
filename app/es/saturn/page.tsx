import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/saturn')

export default function Page() {
  return <ReferencePage slug="saturn" lang="es" />
}
