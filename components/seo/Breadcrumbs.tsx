import Link from 'next/link'
import { getSiteUrl } from '@/utils/seo'

/** The way back up, for visitors and (as structured data) for search engines. */
export default function Breadcrumbs({ items, lang = 'en' }: { items: [name: string, href: string][]; lang?: 'en' | 'ar' | 'es' | 'zh' }) {
  const home: [string, string] = lang === 'ar' ? ['الرئيسية', '/ar'] : lang === 'es' ? ['Inicio', '/es'] : lang === 'zh' ? ['首页', '/zh'] : ['Home', '/']
  const all: [string, string][] = [home, ...items]
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${getSiteUrl()}${href}` })),
  }
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-gray-400">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
      <ol className="flex flex-wrap gap-x-2">
        {all.map(([name, href], i) => (
          <li key={href} className="flex gap-x-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i < all.length - 1 ? (
              <Link href={href} className="inline-block py-1 hover:text-white">{name}</Link>
            ) : (
              <span aria-current="page" className="inline-block py-1 text-gray-300">{name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
