'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/** A native modal dialog: keeps focus inside and closes with Escape. */
export function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && ref.current?.close()}
      className="m-auto w-[min(92vw,460px)] rounded-2xl border border-white/20 bg-[#0b1126] p-0 text-white shadow-2xl backdrop:bg-black/60"
    >
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="-m-2 h-9 w-9 rounded-lg text-white/70 hover:bg-white/10">
            ×
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
