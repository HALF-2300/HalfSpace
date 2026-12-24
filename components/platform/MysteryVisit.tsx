'use client'

import { useEffect } from 'react'
import { markMystery } from '@/lib/progress'

/** Records a mystery visit in localStorage. Renders nothing. */
export default function MysteryVisit({ slug, room }: { slug: string; room: string }) {
  useEffect(() => {
    markMystery(slug, room)
  }, [slug, room])
  return null
}
