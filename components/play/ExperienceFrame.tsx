import type { ReactNode } from 'react'
import Link from 'next/link'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import QuietPage from '@/components/QuietPage'
import VisitLog from '@/components/play/VisitLog'

export default function ExperienceFrame({
  lang = 'en',
  crumbs,
  title,
  lead,
  children,
}: {
  lang?: 'en' | 'ar'
  crumbs: [string, string][]
  title: string
  lead: string
  children: ReactNode
}) {
  const href = crumbs[crumbs.length - 1]?.[1] ?? (lang === 'ar' ? '/ar/play' : '/play')
  return (
    <div className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-28 text-gray-200 sm:px-6" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <QuietPage />
      <VisitLog href={href} />
      <Breadcrumbs lang={lang} items={crumbs} />
      <h1 className="mt-3 text-4xl font-bold text-white">{title}</h1>
      <p className="mb-6 mt-2 max-w-2xl text-lg text-gray-300">{lead}</p>
      {children}
    </div>
  )
}

export function AfterLinks({ lang, links }: { lang: 'en' | 'ar'; links: [string, string][] }) {
  return (
    <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-purple-300">
      {links.map(([href, label]) => (
        <Link key={href} href={href}>
          {label}
        </Link>
      ))}
      <Link href={lang === 'ar' ? '/ar/passport' : '/passport'}>{lang === 'ar' ? 'جواز الفضاء' : 'Space passport'}</Link>
    </p>
  )
}
