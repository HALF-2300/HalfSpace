import Breadcrumbs from '@/components/seo/Breadcrumbs'
import type { Lang } from '@/data/reference/types'
import { prefixFor } from '@/lib/locale'

export default function WingChrome({ lang, title, lead, crumb, children }: { lang: Lang; title: string; lead: string; crumb: [string, string]; children: React.ReactNode }) {
  return (
    <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <Breadcrumbs lang={lang} items={[crumb]} />
      <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-300">{lead}</p>
      <div className="mt-8">{children}</div>
      <p className="sr-only">{prefixFor(lang)}</p>
    </div>
  )
}
