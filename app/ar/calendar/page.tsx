import CalendarPage from '@/components/sky/CalendarPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/calendar', {
  title: 'التقويم الفلكي',
  description: 'مواعيد الكسوف والخسوف وزخات الشهب والبدر وأفضل أوقات رؤية الكواكب.',
})

export default function Page() {
  return <CalendarPage lang="ar" />
}
