import { notFound } from 'next/navigation'
import { QuestionPage } from '@/components/questions/QuestionPages'
import { findQuestion, QUESTIONS } from '@/data/questions'
import { questionMetadata } from '@/utils/pageMetadata'

type Props = { params: { slug: string } }

export const dynamicParams = false
export const generateStaticParams = () => QUESTIONS.map(({ slug }) => ({ slug }))
export const generateMetadata = ({ params }: Props) => questionMetadata(params.slug, 'ar')

export default function Page({ params }: Props) {
  const question = findQuestion(params.slug)
  if (!question) notFound()
  return <QuestionPage question={question} lang="ar" />
}
