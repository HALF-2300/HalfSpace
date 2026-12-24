import DayOnWorld from '@/components/experiences/DayOnWorld'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/day-on-another-world', {
  title: "在另一个世界的一天",
  description: "站上水星、金星、月球、火星、木星、土卫六和冥王星：一天有多长，太阳在天空中有多大，重力如何，你在那里有多重。",
})

export default function Page() {
  return <DayOnWorld lang="zh" />
}
