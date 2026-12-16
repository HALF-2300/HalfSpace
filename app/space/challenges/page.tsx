import SpaceChallengesClient from '@/components/space/challenges/SpaceChallengesClient'
import challengesBundle from '@/data/space/challenges.json'
import type { ChallengesBundle } from '@/components/space/challenges/types'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/space/challenges')

export default function SpaceChallengesPage() {
  return <SpaceChallengesClient bundle={challengesBundle as ChallengesBundle} />
}

