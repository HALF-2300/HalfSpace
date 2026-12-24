import TonightPage from '@/components/sky/TonightPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/tonight')

export default function Page() {
  return <TonightPage lang="en" />
}
