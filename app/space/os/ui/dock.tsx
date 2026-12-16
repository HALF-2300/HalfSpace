'use client'

import type { AppManifest, Project } from '../engine/types'

/** All apps, with a mark under the open ones. Choosing an open app brings it forward. */
export function Dock({ apps, project, onOpen }: { apps: AppManifest[]; project: Project; onOpen: (app: AppManifest) => void }) {
  return (
    <nav aria-label="Apps" className="pointer-events-none absolute inset-x-0 bottom-0 z-40 flex justify-center px-2 pb-3">
      <ul className="pointer-events-auto flex max-w-full gap-2 overflow-x-auto rounded-2xl border border-white/15 bg-[#070b1c] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-3 py-2 shadow-[0_10px_40px_rgba(0,0,0,0.35)]">
        {apps.map((app) => {
          const win = project.windows.find((w) => w.appId === app.id)
          const active = !!win && win.id === project.activeWindowId
          return (
            <li key={app.id} className="shrink-0">
              <button
                type="button"
                onClick={() => onOpen(app)}
                aria-label={`${app.title}${win ? ' (open)' : ''}`}
                aria-current={active ? 'true' : undefined}
                title={app.title}
                className={`relative h-11 w-11 rounded-xl border text-xl transition-colors hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                  active ? 'border-cyan-300/50 bg-white/15' : 'border-white/10 bg-white/5'
                }`}
              >
                <span aria-hidden="true">{app.icon}</span>
                {win && <span aria-hidden="true" className="absolute bottom-0.5 left-1/2 h-1 w-4 -translate-x-1/2 rounded-full bg-cyan-300/90" />}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
