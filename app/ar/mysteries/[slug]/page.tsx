import { notFound } from 'next/navigation'
import { MysteryArticle } from '@/components/mysteries/MysteryPages'
import { findMystery, MYSTERY_SLUGS } from '@/data/mysteries'
import { mysteryMetadata } from '@/utils/pageMetadata'

type Props = { params: { slug: string } }

export const dynamicParams = false
export const generateStaticParams = () => MYSTERY_SLUGS.map((slug) => ({ slug }))
export function generateMetadata({ params }: Props) {
  const mystery = findMystery(params.slug)
  if (!mystery) return {}
  const text = mystery.text['ar']
  return mysteryMetadata(params.slug, 'ar', text.title, text.answer, mystery.picture.src)
}

export default function Page({ params }: Props) {
  if (!findMystery(params.slug)) notFound()
  return <MysteryArticle slug={params.slug} lang="ar" />
}
