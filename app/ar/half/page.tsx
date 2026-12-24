import HalfSkyClient from '@/components/sky/HalfSkyClient'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/half', {
  title: 'نصف سمائك الآن',
  description: 'اعرف أي الكواكب والنجوم اللامعة فوق أفقك الآن، وأي نصف من الكون تخفيه الأرض عنك.',
})

export default function Page() {
  return <HalfSkyClient lang="ar" />
}
