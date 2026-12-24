import HomePageContent from '@/components/HomePageContent'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh')

export default function ZhHomePage() {
  return <HomePageContent locale="zh" basePath="/zh" />
}
