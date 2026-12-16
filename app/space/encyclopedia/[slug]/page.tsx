import { notFound } from 'next/navigation'
import { encyclopediaSlugs, findArticle } from '@/lib/encyclopedia'
import { pageMetadata } from '@/utils/pageMetadata'
import ClientPage from './ClientPage'

type Props = { params: { slug: string } }

export const dynamicParams = false

export const generateStaticParams = () => encyclopediaSlugs().map((slug) => ({ slug }))

export function generateMetadata({ params }: Props) {
  const article = findArticle(params.slug)
  return article ? pageMetadata(`/space/encyclopedia/${params.slug}`, { title: article.title_en, description: article.summary_en }) : {}
}

export default function Page({ params }: Props) {
  const article = findArticle(params.slug)
  if (!article) notFound()
  return <ClientPage article={article} />
}
