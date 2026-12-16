import { DeepReader } from '@/components/reading'
import { CHAPTERS } from '@/lib/deepReading'
import { pageMetadata } from '@/utils/pageMetadata'

export const dynamicParams = false

export function generateMetadata({ params }: { params: { chapterId: string } }) {
  const chapter = CHAPTERS.find(({ id }) => id === params.chapterId)
  return chapter ? pageMetadata(`/library/${chapter.id}`, { title: chapter.title, description: chapter.description }) : {}
}

export const generateStaticParams = () => CHAPTERS.map(({ id }) => ({ chapterId: id }))

export default function ChapterPage({ params }: { params: { chapterId: string } }) {
  return (
    <div className="min-h-screen pt-16 pb-12">
      <DeepReader chapterId={params.chapterId} />
    </div>
  )
}
