'use client'

import { useEffect } from 'react'
import { rememberVisit } from '@/lib/play/passport'

export default function VisitLog({ href }: { href: string }) {
  useEffect(() => {
    rememberVisit(href)
  }, [href])
  return null
}
