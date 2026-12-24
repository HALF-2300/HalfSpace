import WhatIf from '@/components/experiences/WhatIf'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/what-if', {
  title: "ماذا لو؟ حرّك الأرض والقمر واصنع ثقبًا أسود",
  description: "انقل الأرض إلى مدار آخر، قرّب القمر، أو اضغط الشمس حتى تصير ثقبًا أسود. كل جواب محسوب بالفيزياء الحقيقية.",
})

export default function Page() {
  return <WhatIf lang="ar" />
}
