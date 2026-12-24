import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/asteroids')

export default function Page() {
  return <ReferencePage slug="asteroids" lang="ar" />
}
