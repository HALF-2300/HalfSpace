import { DeepReader } from '@/components/reading'
import { pageMetadata } from '@/utils/pageMetadata'
import spaceLibrary from '@/data/spaceLibrary.json'

type SpaceLibrary = {
  items?: Array<{ id: string; title?: string; summary?: string; description?: string }>
}

export function generateMetadata({ params }: { params: { chapterId: string } }) {
  const item = (spaceLibrary as unknown as SpaceLibrary).items?.find((entry) => entry.id === params.chapterId)
  return pageMetadata(`/library/${params.chapterId}`, {
    title: item?.title ?? 'Space Reading Library',
    description: (item?.summary ?? item?.description ?? '').slice(0, 155),
  })
}

export function generateStaticParams(): Array<{ chapterId: string }> {
  const lib = spaceLibrary as unknown as SpaceLibrary
  const ids = (lib.items || []).map((item) => item.id).filter(Boolean)
  return ids.map((chapterId) => ({ chapterId }))
}

export default function ChapterPage({ params }: { params: { chapterId: string } }) {
  return (
    <div className="min-h-screen pt-16 pb-12">
      <DeepReader chapterId={params.chapterId} />
    </div>
  )
}
