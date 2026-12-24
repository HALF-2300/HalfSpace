import ExperienceFrame, { AfterLinks } from '@/components/play/ExperienceFrame'
import StarlightDetective from '@/components/play/StarlightDetective'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/play/spectrum')

export default function Page() {
  return (
    <ExperienceFrame lang="ar" crumbs={[['العب', '/ar/play'], ['محقق ضوء النجوم', '/ar/play/spectrum']]} title="محقق ضوء النجوم" lead="لم يلمس أحد نجمًا قط. اقرأ الخطوط الداكنة في ضوئه لتعرف ممّ يتكون، ثم قِس سرعة ابتعاد مجرة.">
      <StarlightDetective lang="ar" />
      <AfterLinks lang="ar" links={[['/ar/mysteries/hubble-tension', 'توتر هابل'], ['/ar/stars', 'النجوم'], ['/ar/play', 'ألعاب أخرى']]} />
    </ExperienceFrame>
  )
}
