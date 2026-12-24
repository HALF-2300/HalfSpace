import ExperienceFrame, { AfterLinks } from '@/components/play/ExperienceFrame'
import RocketYard from '@/components/play/RocketYard'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/play/rocket')

export default function Page() {
  return (
    <ExperienceFrame lang="ar" crumbs={[['العب', '/ar/play'], ['ساحة الصواريخ', '/ar/play/rocket']]} title="ساحة الصواريخ" lead="ابنِ صاروخًا من مرحلتين وحلّق به إلى المدار. بعد توقف المحركات تقرر الجاذبية والهواء المسار.">
      <RocketYard lang="ar" />
      <AfterLinks lang="ar" links={[['/ar/journeys/understanding-orbits', 'فهم المدارات'], ['/tools/orbit-calculator', 'حاسبة المدار']]} />
    </ExperienceFrame>
  )
}
