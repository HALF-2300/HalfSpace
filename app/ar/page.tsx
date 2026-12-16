import type { Metadata } from 'next'
import HomePageContent from '@/components/HomePageContent'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar')

export default function ArHomePage() {
  return <HomePageContent locale="ar" basePath="/ar" />
}
