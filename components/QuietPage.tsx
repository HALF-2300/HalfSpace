'use client'

import { useEffect } from 'react'

/** Keeps the site's floating badges and background animation out of the way on games and full views. */
export default function QuietPage() {
  useEffect(() => {
    document.documentElement.setAttribute('data-immersive', '')
    return () => document.documentElement.removeAttribute('data-immersive')
  }, [])
  return null
}
