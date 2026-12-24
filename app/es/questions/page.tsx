import { QuestionIndex } from '@/components/questions/QuestionPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/questions', {
  title: 'Preguntas del espacio, respondidas',
  description: 'Respuestas cortas y claras a las preguntas más comunes sobre el espacio, con la explicación y las fuentes.',
})

export default function QuestionsPage() {
  return <QuestionIndex lang="es" />
}
