import { notFound } from 'next/navigation'
import { GlossaryDetail } from '@/components/wings/WingPages'
import { GLOSSARY } from '@/lib/content'
import { pageMetadata } from '@/utils/pageMetadata'

type Props = { params: { slug: string } }

export const dynamicParams = false
export const generateStaticParams = () => GLOSSARY.map((item) => ({ slug: item.slug }))
export function generateMetadata({ params }: Props) {
  return pageMetadata('/zh/glossary/' + params.slug)
}

export default function Page({ params }: Props) {
  const found = GLOSSARY.find((item) => item.slug === params.slug)
  if (!found) notFound()
  return <GlossaryDetail lang="zh" slug={params.slug} />
}
