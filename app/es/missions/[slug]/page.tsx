import { notFound } from 'next/navigation'
import { MissionDetail } from '@/components/wings/WingPages'
import { MISSIONS } from '@/lib/content'
import { pageMetadata } from '@/utils/pageMetadata'

type Props = { params: { slug: string } }

export const dynamicParams = false
export const generateStaticParams = () => MISSIONS.map((item) => ({ slug: item.slug }))
export function generateMetadata({ params }: Props) {
  const found = MISSIONS.find((item) => item.slug === params.slug)
  return found ? pageMetadata('/es/missions/' + params.slug, { title: found.name.es, description: found.summary.es }) : {}
}

export default function Page({ params }: Props) {
  const found = MISSIONS.find((item) => item.slug === params.slug)
  if (!found) notFound()
  return <MissionDetail lang="es" slug={params.slug} />
}
