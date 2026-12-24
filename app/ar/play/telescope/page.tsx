import ExperienceFrame, { AfterLinks } from '@/components/play/ExperienceFrame'
import TelescopeNight from '@/components/play/TelescopeNight'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/play/telescope')

export default function Page() {
  return (
    <ExperienceFrame lang="ar" crumbs={[['العب', '/ar/play'], ['ليلة التلسكوب', '/ar/play/telescope']]} title="ليلة التلسكوب" lead="وجّه تلسكوبًا إلى سماء الليلة من مدينتك. اعثر على القمر والكواكب اللامعة وحزام الجبار.">
      <TelescopeNight lang="ar" />
      <AfterLinks lang="ar" links={[['/tonight', 'سماء الليلة'], ['/ar/telescopes', 'كيف تعمل التلسكوبات']]} />
    </ExperienceFrame>
  )
}
