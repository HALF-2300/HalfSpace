import DayOnWorld from '@/components/experiences/DayOnWorld'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/day-on-another-world', {
  title: "يوم على عالم آخر",
  description: "قف على عطارد والزهرة والقمر والمريخ والمشتري وتيتان وبلوتو: طول اليوم، وحجم الشمس في السماء، والجاذبية، ووزنك هناك.",
})

export default function Page() {
  return <DayOnWorld lang="ar" />
}
