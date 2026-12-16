import Link from 'next/link'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import Faq from '@/components/seo/Faq'
import ToolFrame from './ToolFrame'

export default function ToolPage({
  path,
  title,
  intro,
  tool,
  children,
  questions,
  related,
}: {
  path: string
  title: string
  intro: string
  tool: React.ComponentProps<typeof ToolFrame>['tool']
  children: React.ReactNode
  questions: [string, string][]
  related: [name: string, href: string][]
}) {
  return (
    <div className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-28 text-gray-200 sm:px-6">
      <Breadcrumbs items={[['Tools', '/tools'], [title, path]]} />
      <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-300">{intro}</p>
      <ToolFrame tool={tool} title={title} />
      <div className="mt-14 max-w-3xl space-y-4 text-lg leading-relaxed [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white [&_li]:ms-5 [&_li]:list-disc [&_strong]:text-white">
        {children}
      </div>
      <div className="mt-12 max-w-3xl">
        <Faq items={questions} />
      </div>
      <nav aria-label="Related" className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-6 font-semibold text-purple-300">
        {related.map(([name, href]) => (
          <Link key={href} href={href} className="py-1 hover:text-purple-200">
            {name}
          </Link>
        ))}
      </nav>
    </div>
  )
}
