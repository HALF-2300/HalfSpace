'use client'

import type { AppManifest, SharedItem } from '../engine/types'
import { Dialog } from './dialog'

/** The visitor decides where data goes; closing this sends nothing. */
export function ShareDialog({
  item,
  targets,
  onSend,
  onClose,
}: {
  item: SharedItem
  targets: AppManifest[]
  onSend: (app: AppManifest) => void
  onClose: () => void
}) {
  return (
    <Dialog title="Send data to another app" onClose={onClose}>
      <p className="mt-2 text-sm text-white/75">
        <strong className="text-white">{item.from}</strong> wants to send “{item.title}”: {item.rows.length.toLocaleString('en-US')} rows of{' '}
        {item.columns.map((c) => c.name.toLowerCase()).join(', ')}. Only this table is sent.
      </p>
      <ul className="mt-4 space-y-2">
        {targets.map((app) => (
          <li key={app.id}>
            <button
              type="button"
              onClick={() => onSend(app)}
              className="flex w-full items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-3 text-start hover:border-cyan-300/50 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <span aria-hidden="true" className="text-2xl">
                {app.icon}
              </span>
              <span>
                <span className="block text-sm font-semibold">Send to {app.title}</span>
                <span className="block text-xs text-white/60">{app.description}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </Dialog>
  )
}
