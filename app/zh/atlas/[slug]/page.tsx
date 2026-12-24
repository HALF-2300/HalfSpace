import { notFound } from 'next/navigation'
import { AtlasDetail } from '@/components/wings/WingPages'
import { atlasEntries } from '@/lib/content'
import { pageMetadata } from '@/utils/pageMetadata'

type Props = { params: { slug: string } }

export const dynamicParams = false
export const generateStaticParams = () => atlasEntries().map((item) => ({ slug: item.slug }))
export function generateMetadata({ params }: Props) {
  const found = atlasEntries().find((item) => item.slug === params.slug)
  return found ? pageMetadata('/zh/atlas/' + params.slug, { title: found.title.zh, description: found.summary.zh }) : {}
}

export default function Page({ params }: Props) {
  const found = atlasEntries().find((item) => item.slug === params.slug)
  if (!found) notFound()
  return <AtlasDetail lang="zh" slug={params.slug} />
}
