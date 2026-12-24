import CalendarPage from '@/components/sky/CalendarPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/calendar', {
  title: 'Calendario astronómico',
  description: 'Fechas de eclipses, lluvias de meteoros, lunas llenas y los mejores momentos para ver cada planeta.',
})

export default function Page() {
  return <CalendarPage lang="es" />
}
