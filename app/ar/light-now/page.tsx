import LightNowClient from '@/components/sky/LightNowClient'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/light-now', {
  title: 'الضوء الذي يصل الآن',
  description: 'كم عمر ضوء القمر والشمس والكواكب والنجوم حين يصل إليك؟ المسافات الحية للكواكب، وقيم فهرسية للنجوم.',
})

export default function Page() {
  return <LightNowClient lang="ar" />
}
