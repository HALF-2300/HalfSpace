import ExperienceFrame, { AfterLinks } from '@/components/play/ExperienceFrame'
import MoonEcho from '@/components/play/MoonEcho'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/play/echo')

export default function Page() {
  return (
    <ExperienceFrame lang="ar" crumbs={[['العب', '/ar/play'], ['صدى القمر', '/ar/play/echo']]} title="صدى القمر" lead="قِس زمن نبضة راديو إلى القمر وعودتها، ثم حوّل هذا التأخير إلى مسافة.">
      <MoonEcho lang="ar" />
      <AfterLinks lang="ar" links={[['/ar/questions/how-far-is-the-moon', 'كم يبعد القمر؟'], ['/ar/moon', 'القمر']]} />
    </ExperienceFrame>
  )
}
