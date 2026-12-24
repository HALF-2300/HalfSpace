import ExperienceFrame, { AfterLinks } from '@/components/play/ExperienceFrame'
import PassportBook from '@/components/play/PassportBook'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/passport')

export default function Page() {
  return (
    <ExperienceFrame lang="ar" crumbs={[['الجواز', '/ar/passport']]} title="جواز الفضاء" lead="تبقى الأختام والزيارات في هذا المتصفح. لا حاجة إلى حساب، ولا يُرسل شيء.">
      <PassportBook lang="ar" />
      <AfterLinks lang="ar" links={[['/ar/play/daily', 'تحدي اليوم'], ['/universe', 'الكون ثلاثي الأبعاد'], ['/tonight', 'سماء الليلة']]} />
    </ExperienceFrame>
  )
}
