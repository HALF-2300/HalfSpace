'use client'

import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { datasetToCsv, parseDataset } from '@/app/space/os/engine/model'
import type { AppHandle, Json } from '@/app/space/os/engine/types'
import ShareButton from '@/components/ShareButton'

const TOOLS = {
  orbit: lazy(() => import('@/app/space/os/apps/physics-lab')),
  redshift: lazy(() => import('@/app/space/os/apps/cosmology-tools').then((m) => ({ default: m.RedshiftTool }))),
  dilation: lazy(() => import('@/app/space/os/apps/cosmology-tools').then((m) => ({ default: m.DilationTool }))),
}

/**
 * Runs a HalfSpace OS tool on a page of its own. The values are kept in the page's address, so a
 * result can be shared or bookmarked; results can be downloaded instead of sent to another app.
 */
export default function ToolFrame({ tool, title }: { tool: keyof typeof TOOLS; title: string }) {
  const [initial, setInitial] = useState<Json | null | undefined>(undefined)
  const Tool = TOOLS[tool]

  useEffect(() => {
    const values = Object.fromEntries([...new URLSearchParams(window.location.search)].map(([key, value]) => [key, value.slice(0, 30)]))
    setInitial(Object.keys(values).length ? values : null)
  }, [])

  const os = useMemo<AppHandle>(
    () => ({
      initialState: initial ?? undefined,
      saveState: (state) => {
        const url = new URL(window.location.href)
        url.search = new URLSearchParams(Object.entries((state ?? {}) as Record<string, string>)).toString()
        window.history.replaceState(window.history.state, '', url)
      },
      shareLabel: 'Download the numbers (CSV)',
      share: (dataset) => {
        const clean = parseDataset(dataset)
        if (!clean) return
        const url = URL.createObjectURL(new Blob(['﻿', datasetToCsv(clean)], { type: 'text/csv;charset=utf-8' }))
        const link = document.createElement('a')
        link.href = url
        link.download = `halfspace-${tool}.csv`
        link.click()
        setTimeout(() => URL.revokeObjectURL(url), 1000)
      },
      incoming: null,
      received: () => {},
    }),
    [initial, tool],
  )

  const loading = (
    <p className="p-6 text-gray-300" role="status">
      Loading the calculator…
    </p>
  )
  return (
    <div className="mt-8">
      <div className="min-h-[420px] overflow-hidden rounded-2xl border border-white/15 bg-[#0a0e27]/80">
        {initial === undefined ? (
          loading
        ) : (
          <Suspense fallback={loading}>
            <Tool os={os} />
          </Suspense>
        )}
      </div>
      <div className="mt-3">
        <ShareButton title={title} label="Share this result" />
      </div>
    </div>
  )
}
