import { notFound } from 'next/navigation'
import { JourneyPage } from '@/components/journeys/JourneyPages'
import { findJourney, JOURNEYS } from '@/data/journeys'
import { journeyMetadata } from '@/utils/pageMetadata'

type Props = { params: { slug: string } }

export const dynamicParams = false
export const generateStaticParams = () => JOURNEYS.map(({ slug }) => ({ slug }))
export const generateMetadata = ({ params }: Props) => journeyMetadata(params.slug, 'ar')

export default function Page({ params }: Props) {
  const journey = findJourney(params.slug)
  if (!journey) notFound()
  return <JourneyPage journey={journey} lang="ar" />
}
