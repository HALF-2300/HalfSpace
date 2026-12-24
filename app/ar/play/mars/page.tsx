import ExperienceFrame, { AfterLinks } from '@/components/play/ExperienceFrame'
import MarsDrive from '@/components/play/MarsDrive'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/play/mars')

export default function Page() {
  return (
    <ExperienceFrame lang="ar" crumbs={[['العب', '/ar/play'], ['قيادة المريخ', '/ar/play/mars']]} title="قيادة المريخ" lead="قُد جوّالًا على خريطة تشبه يزيرو، واجمع ثلاث عينات، وراقب البطارية والغبار.">
      <MarsDrive lang="ar" />
      <AfterLinks lang="ar" links={[['/ar/mars', 'حقائق المريخ'], ['/ar/journeys/earth-and-moon', 'اهبط على القمر']]} />
    </ExperienceFrame>
  )
}
