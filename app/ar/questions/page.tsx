import { QuestionIndex } from '@/components/questions/QuestionPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/questions')

export default function QuestionsPage() {
  return <QuestionIndex lang="ar" />
}
