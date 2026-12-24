import { notFound } from 'next/navigation'
import { SkyDetail } from '@/components/wings/WingPages'
import { skyEntries } from '@/lib/content'
import { pageMetadata } from '@/utils/pageMetadata'

type Props = { params: { slug: string } }

export const dynamicParams = false
export const generateStaticParams = () => skyEntries().map((item) => ({ slug: item.slug }))
export function generateMetadata({ params }: Props) {
  return pageMetadata('/ar/sky/' + params.slug)
}

export default function Page({ params }: Props) {
  const found = skyEntries().find((item) => item.slug === params.slug)
  if (!found) notFound()
  return <SkyDetail lang="ar" slug={params.slug} />
}
