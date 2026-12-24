'use client'

import { useEffect } from 'react'
import dynamic from 'next/dynamic'
import { rememberVisit, stamp } from '@/lib/play/passport'

/** Loads the 3D explorer (three.js) only in the browser, after the page itself has rendered. */
const UniverseExplorer = dynamic(() => import('./UniverseExplorer'), {
  ssr: false,
  loading: () => (
    <div className="flex h-[100svh] min-h-[560px] w-full items-center justify-center bg-black text-gray-300" role="status">
      <div className="text-center">
        <div aria-hidden="true" className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-2 border-purple-500/30 border-t-purple-400 motion-reduce:animate-none" />
        <p>Preparing the Solar System…</p>
      </div>
    </div>
  ),
})

export default function UniverseClient() {
  useEffect(() => {
    rememberVisit('/universe')
    stamp('universe', 'flew')
  }, [])
  return <UniverseExplorer />
}
