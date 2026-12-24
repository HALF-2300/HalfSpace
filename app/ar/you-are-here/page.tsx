import YouAreHereClient from '@/components/sky/YouAreHereClient'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/you-are-here', {
  title: 'أنت هنا: عنوانك في الكون',
  description: 'من مدينتك إلى الأرض والنظام الشمسي ودرب التبانة حتى الكون المرئي، مع جانب النهار أو الليل لمدينتك الآن.',
})

export default function Page() {
  return <YouAreHereClient lang="ar" />
}
