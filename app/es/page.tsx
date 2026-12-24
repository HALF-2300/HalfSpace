import HomePageContent from '@/components/HomePageContent'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es')

export default function EsHomePage() {
  return <HomePageContent locale="es" basePath="/es" />
}
