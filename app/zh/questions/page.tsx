import { QuestionIndex } from '@/components/questions/QuestionPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/zh/questions', {
  title: '太空问题与解答',
  description: '人们最常问的太空问题，附简短清楚的答案、解释和来源。',
})

export default function QuestionsPage() {
  return <QuestionIndex lang="zh" />
}
