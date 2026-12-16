import Glossary from '@/components/Glossary'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/glossary')

export default function GlossaryPage() {
  return <Glossary />
}
