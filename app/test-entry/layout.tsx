import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/test-entry')

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
