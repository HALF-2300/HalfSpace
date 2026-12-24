import { notFound } from 'next/navigation'
import { SkyDetail } from '@/components/wings/WingPages'
import { skyEntries } from '@/lib/content'
import { pageMetadata } from '@/utils/pageMetadata'

type Props = { params: { slug: string } }

export const dynamicParams = false
export const generateStaticParams = () => skyEntries().map((item) => ({ slug: item.slug }))
export function generateMetadata({ params }: Props) {
  const found = skyEntries().find((item) => item.slug === params.slug)
  return found ? pageMetadata('/es/sky/' + params.slug, { title: found.title.es, description: found.bestViewingRegions.es }) : {}
}

export default function Page({ params }: Props) {
  const found = skyEntries().find((item) => item.slug === params.slug)
  if (!found) notFound()
  return <SkyDetail lang="es" slug={params.slug} />
}
