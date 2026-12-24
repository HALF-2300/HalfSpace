import TonightPage from '@/components/sky/TonightPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/tonight', {
  title: 'سماء الليلة',
  description: 'أي الكواكب تظهر من مدينتك الليلة، ومتى، وأين تنظر، مع القمر والكوكبات.',
})

export default function Page() {
  return <TonightPage lang="ar" />
}
