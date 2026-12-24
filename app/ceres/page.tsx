import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ceres')

export default function Page() {
  return <ReferencePage slug="ceres" lang="en" />
}
