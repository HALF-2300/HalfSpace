import CalendarPage from '@/components/sky/CalendarPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/calendar', {
  title: '天文日历',
  description: '日食、月食、流星雨、满月，以及观看每颗行星的最佳时机。',
})

export default function Page() {
  return <CalendarPage lang="zh" />
}
