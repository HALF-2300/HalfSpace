import ReferencePage from '@/components/reference/ReferencePage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/asteroids')

export default function Page() {
  return <ReferencePage slug="asteroids" lang="es" />
}
