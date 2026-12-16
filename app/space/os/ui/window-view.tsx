'use client'

import { useRef, type PointerEvent, type ReactNode } from 'react'
import type { AppManifest, PerfMode, Rect, WindowState } from '../engine/types'

const control =
  'h-8 w-8 shrink-0 rounded-lg border text-xs text-white/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300'
const plain = `${control} border-white/10 bg-white/5 hover:bg-white/10`

export function WindowView({
  win,
  app,
  active,
  tabs,
  perfMode,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onRect,
  children,
}: {
  win: WindowState
  app: AppManifest
  active: boolean
  /** Full-area mode for small screens: only the active app shows. */
  tabs: boolean
  perfMode: PerfMode
  onFocus: () => void
  onClose: () => void
  onMinimize: () => void
  onToggleMaximize: () => void
  onRect: (rect: Rect) => void
  children: ReactNode
}) {
  const drag = useRef<{ resize: boolean; x: number; y: number; rect: Rect } | null>(null)
  const frame = useRef(0)

  // Hidden windows stay mounted, so an app keeps running where the visitor left it.
  const hidden = tabs ? !active : win.minimized
  const full = tabs || win.maximized

  const start = (event: PointerEvent, resize: boolean) => {
    if (event.button !== 0 || full) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { resize, x: event.clientX, y: event.clientY, rect: win.rect }
  }
  const move = (event: PointerEvent) => {
    const d = drag.current
    if (!d) return
    const dx = event.clientX - d.x
    const dy = event.clientY - d.y
    const rect = d.resize
      ? { ...d.rect, w: d.rect.w + dx, h: d.rect.h + dy }
      : { ...d.rect, x: d.rect.x + dx, y: d.rect.y + dy }
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => onRect(rect))
  }
  const end = () => {
    drag.current = null
  }
  const dragging = (resize: boolean) => ({
    onPointerDown: (event: PointerEvent) => start(event, resize),
    onPointerMove: move,
    onPointerUp: end,
    onPointerCancel: end,
  })

  const shape = tabs
    ? 'inset-x-0 bottom-[76px] top-14 border-x-0'
    : win.maximized
      ? 'inset-x-3 bottom-[88px] top-14 rounded-2xl'
      : 'rounded-2xl'
  const glass = perfMode === 'high' ? 'bg-[#070b1c]/85 backdrop-blur-xl' : 'bg-[#070b1c]'

  return (
    <section
      aria-label={app.title}
      data-os-window={app.id}
      className={`absolute flex-col overflow-hidden border shadow-[0_18px_70px_rgba(0,0,0,0.55)] ${hidden ? 'hidden' : 'flex'} ${shape} ${glass} ${
        active ? 'border-white/30' : 'border-white/10'
      }`}
      style={{ zIndex: win.z, transition: 'none', ...(full ? {} : { left: win.rect.x, top: win.rect.y, width: win.rect.w, height: win.rect.h }) }}
      onPointerDownCapture={onFocus}
      onFocusCapture={onFocus}
    >
      <header className="flex h-11 shrink-0 items-center gap-2 border-b border-white/10 bg-black/30 pe-2 ps-3">
        {/* Only this part drags, so the buttons beside it get their clicks. */}
        <div
          className={`flex h-full min-w-0 flex-1 items-center gap-2 ${full ? '' : 'cursor-move touch-none'}`}
          onDoubleClick={tabs ? undefined : onToggleMaximize}
          {...dragging(false)}
        >
          <span aria-hidden="true" className="text-lg">
            {app.icon}
          </span>
          <h2 className="truncate text-sm font-medium text-white/90">{app.title}</h2>
        </div>
        {app.runtime === 'page' && (
          <a
            href={app.src}
            target="_blank"
            rel="noopener"
            className={`${plain} flex items-center justify-center`}
            aria-label={`Open ${app.title} in a new tab`}
            title="Open in a new tab"
          >
            ↗
          </a>
        )}
        <button type="button" onClick={onMinimize} className={plain} aria-label={`Minimise ${app.title}`} title="Minimise">
          —
        </button>
        {!tabs && (
          <button
            type="button"
            onClick={onToggleMaximize}
            className={plain}
            aria-label={`${win.maximized ? 'Restore' : 'Maximise'} ${app.title}`}
            title={win.maximized ? 'Restore' : 'Maximise'}
          >
            {win.maximized ? '❐' : '▢'}
          </button>
        )}
        <button
          type="button"
          onClick={onClose}
          className={`${control} border-red-300/20 bg-red-500/15 hover:bg-red-500/30`}
          aria-label={`Close ${app.title}`}
          title="Close"
        >
          ×
        </button>
      </header>
      <div className="relative min-h-0 flex-1 select-text overflow-auto">
        {children}
        {/* A frame swallows clicks, so a window behind another needs this to come forward. */}
        {!active && app.runtime !== 'native' && <div className="absolute inset-0" aria-hidden="true" />}
      </div>
      {!full && (
        <div className="absolute bottom-0 right-0 h-5 w-5 cursor-nwse-resize touch-none" aria-hidden="true" {...dragging(true)}>
          <div className="absolute bottom-1 right-1 h-3 w-3 border-b border-r border-white/40" />
        </div>
      )}
    </section>
  )
}
