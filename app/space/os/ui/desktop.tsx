'use client'

import type { AppManifest } from '../engine/types'

export function Desktop({ apps, onOpen }: { apps: AppManifest[]; onOpen: (app: AppManifest) => void }) {
  return (
    <div className="absolute inset-0 z-10 overflow-y-auto px-4 pb-28 pt-20 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold text-white sm:text-4xl">Your universe. Your tools.</h1>
        <p className="mt-2 max-w-2xl text-white/70">
          Open several apps side by side, send results from one to another, and come back later to find everything where you left it.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {apps.map((app) => (
            <li key={app.id}>
              <button
                type="button"
                onClick={() => onOpen(app)}
                className="flex h-full w-full flex-col items-start rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-start transition-colors hover:border-cyan-300/40 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span aria-hidden="true" className="text-3xl">
                  {app.icon}
                </span>
                <span className="mt-3 font-semibold text-white">{app.title}</span>
                <span className="mt-1 text-sm leading-snug text-white/65">{app.description}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
