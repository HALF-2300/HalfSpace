import ExperienceFrame, { AfterLinks } from '@/components/play/ExperienceFrame'
import StationWalk from '@/components/play/StationWalk'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/play/station')

export default function Page() {
  return (
    <ExperienceFrame lang="ar" crumbs={[['العب', '/ar/play'], ['محطة الفضاء', '/ar/play/station']]} title="محطة الفضاء" lead="تجوّل في محطة تشبه محطة الفضاء الدولية، وأنجز مهمة في كل وحدة، واعرف لماذا يبدو المدار طفوًا.">
      <StationWalk lang="ar" />
      <AfterLinks lang="ar" links={[['/ar/space-stations', 'محطات الفضاء'], ['/ar/life-in-space', 'الحياة في الفضاء']]} />
    </ExperienceFrame>
  )
}
