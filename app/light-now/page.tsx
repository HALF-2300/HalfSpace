import LightNowClient from '@/components/sky/LightNowClient'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/light-now')

export default function Page() {
  return <LightNowClient lang="en" />
}
