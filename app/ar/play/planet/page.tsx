import ExperienceFrame, { AfterLinks } from '@/components/play/ExperienceFrame'
import PlanetForge from '@/components/play/PlanetForge'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/play/planet')

export default function Page() {
  return (
    <ExperienceFrame lang="ar" crumbs={[['العب', '/ar/play'], ['مصنع الكواكب', '/ar/play/planet']]} title="مصنع الكواكب" lead="اصنع عالمًا: الكتلة والحجم والهواء والبعد عن نجم يشبه الشمس، ثم حاول إبقاء مستوطنة صغيرة حيّة.">
      <PlanetForge lang="ar" />
      <AfterLinks lang="ar" links={[['/ar/habitable-zone', 'المنطقة الصالحة للحياة'], ['/ar/tools/weight-on-other-planets', 'الوزن على الكواكب']]} />
    </ExperienceFrame>
  )
}
