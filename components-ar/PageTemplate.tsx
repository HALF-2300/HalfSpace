'use client'

import { usePathname } from 'next/navigation'
import Quiz from '@/components-ar/Quiz'
import TopicTemplate, { type TopicTemplateProps } from '@/components/topic/TopicTemplate'

type Props = TopicTemplateProps & {
  /** No longer shown: see data/reference/pictures.ts. */
  heroImage?: string
  heroImageAlt?: string
  quiz?: Array<{ question: string; options: string[]; correct: number; explanation: string }>
  lang?: 'en' | 'ar' | 'es' | 'zh'
  showTodayInSpace?: boolean
  showIconicMissions?: boolean
  showSpaceFactsWidget?: boolean
  showMissionStrip?: boolean
  showGlossaryMini?: boolean
  showDidYouKnowMini?: boolean
  showTimelineMini?: boolean
  galleryImages?: string[]
  galleryCategory?: 'solar-system' | 'missions' | 'black-holes' | 'stars' | 'telescopes'
  galleryViewMoreHref?: string
  titleAs?: 'h1' | 'h2'
}

/** Topic pages without a reference entry. The layout is in components/topic/TopicTemplate. */
export default function PageTemplate({ quiz, lang = 'ar', titleAs = 'h1', ...topic }: Props) {
  const path = usePathname() ?? '/'
  return (
    <TopicTemplate {...topic} path={path} lang={lang} titleAs={titleAs}>
      {quiz && quiz.length > 0 && (
        <section className="mt-14">
          <Quiz questions={quiz} title={topic.title} />
        </section>
      )}
    </TopicTemplate>
  )
}
