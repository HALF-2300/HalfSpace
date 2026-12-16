'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AppHost } from './engine/app-host'
import * as model from './engine/model'
import { APPS, getApp, isKnownApp } from './engine/registry'
import type { AppHandle, AppManifest, Dataset, Json, OSStore, Project, SharedItem } from './engine/types'
import styles from './space-os.module.css'
import { Desktop } from './ui/desktop'
import { Dock } from './ui/dock'
import { ProjectsDialog } from './ui/projects-dialog'
import { ShareDialog } from './ui/share-dialog'
import { SpaceBackground } from './ui/space-background'
import { WindowView } from './ui/window-view'
import { isWeakDevice } from './windowing/use-weak-device'

type Change = (update: (store: OSStore) => OSStore) => void

const viewport = () => ({ width: window.innerWidth, height: window.innerHeight })

function loadStore(): OSStore {
  try {
    const saved = model.parseStore(localStorage.getItem(model.STORE_KEY), isKnownApp)
    if (saved) return saved
    const old = model.migrateOldSession(localStorage.getItem(model.OLD_SESSION_KEY), isKnownApp)
    if (old) return old
  } catch {
    // Storage is blocked: run without saving.
  }
  return model.defaultStore(isWeakDevice())
}

export default function SpaceOS() {
  // Loaded in the browser only: the static page has no saved projects to show.
  const [store, setStore] = useState<OSStore | null>(null)
  const [saveFailed, setSaveFailed] = useState(false)
  const [narrow, setNarrow] = useState(false)
  const [projectsOpen, setProjectsOpen] = useState(false)
  const [sharing, setSharing] = useState<SharedItem | null>(null)
  const [deliveries, setDeliveries] = useState<Record<string, SharedItem>>({})
  const [notice, setNotice] = useState('')
  /** Raised when another browser tab changed the data, to restart apps from the new state. */
  const [generation, setGeneration] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const latest = useRef<OSStore | null>(null)
  const written = useRef<string | null>(null)
  latest.current = store

  const change = useCallback<Change>((update) => setStore((s) => (s ? update(s) : s)), [])
  const changeProject = useCallback((update: (project: Project) => Project) => change((s) => model.updateProject(s, update)), [change])

  const save = useCallback(() => {
    if (!latest.current) return
    const text = JSON.stringify(latest.current)
    if (text === written.current) return
    try {
      localStorage.setItem(model.STORE_KEY, text)
      written.current = text
      setSaveFailed(false)
    } catch {
      setSaveFailed(true)
    }
  }, [])

  useEffect(() => {
    setStore(loadStore())
    const html = document.documentElement
    const { body } = document
    const overflow = [html.style.overflow, body.style.overflow]
    html.setAttribute('data-immersive', '')
    html.style.overflow = body.style.overflow = 'hidden'
    const query = window.matchMedia('(max-width: 767px)')
    const onNarrow = () => setNarrow(query.matches)
    onNarrow()
    query.addEventListener('change', onNarrow)
    const onStorage = (event: StorageEvent) => {
      if (event.key !== model.STORE_KEY || event.newValue === written.current) return
      const next = model.parseStore(event.newValue, isKnownApp)
      if (!next) return
      written.current = event.newValue
      setStore(next)
      setGeneration((g) => g + 1)
    }
    window.addEventListener('storage', onStorage)
    window.addEventListener('pagehide', save)
    return () => {
      save()
      html.removeAttribute('data-immersive')
      ;[html.style.overflow, body.style.overflow] = overflow
      query.removeEventListener('change', onNarrow)
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('pagehide', save)
    }
  }, [save])

  useEffect(() => {
    if (!store) return
    const timer = setTimeout(save, 300)
    return () => clearTimeout(timer)
  }, [store, save])

  // The website's single-key shortcuts (such as J, which jumps to another page) must not fire in here.
  const ready = store !== null
  useEffect(() => {
    const element = root.current
    const stop = (event: KeyboardEvent) => event.stopPropagation()
    element?.addEventListener('keydown', stop)
    return () => element?.removeEventListener('keydown', stop)
  }, [ready])

  const open = useCallback(
    (app: AppManifest) => changeProject((p) => model.openApp(p, app.id, app.size ?? { w: 760, h: 560 }, viewport())),
    [changeProject],
  )

  const share = useCallback((from: AppManifest, dataset: Dataset) => {
    const clean = model.parseDataset(dataset)
    if (!clean) {
      setNotice(`${from.title} tried to send data that isn't a valid table, so it was blocked.`)
      return
    }
    setSharing({ ...clean, from: from.title, sentAt: Date.now() })
  }, [])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 5000)
    return () => clearTimeout(timer)
  }, [notice])

  if (!store) {
    return (
      <div className={`${styles.shell} fixed inset-0 z-[9999] flex items-center justify-center text-white/80`} role="status">
        Loading HalfSpace OS…
      </div>
    )
  }

  const project = model.currentProject(store)
  const tabs = narrow || store.uiMode === 'tabs'
  const showDesktop = () =>
    changeProject((p) => ({ ...p, activeWindowId: null, windows: p.windows.map((w) => ({ ...w, minimized: true })) }))

  return createPortal(
    <div ref={root} className={`${styles.shell} fixed inset-0 z-[9999]`} data-space-os>
      <SpaceBackground perfMode={store.perfMode} />

      <header className="absolute inset-x-0 top-0 z-40 flex h-14 items-center justify-between gap-3 px-3 sm:px-5">
        <div className="flex shrink-0 items-center gap-3">
          {/* A full page load, so the website starts clean. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className={`${styles.pillButton} flex items-center`} aria-label="Back to the HalfSPACE website">
            ← <span className="ms-1 hidden sm:inline">Website</span>
          </a>
          <button type="button" className="font-semibold tracking-wide text-white" title="Show the desktop" onClick={showDesktop}>
            HalfSpace <span className="text-cyan-300">OS</span>
          </button>
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <button type="button" className={`${styles.pillButton} min-w-0 truncate`} onClick={() => setProjectsOpen(true)} aria-haspopup="dialog">
            <span aria-hidden="true">📁 </span>
            {project.name}
          </button>
          <button
            type="button"
            className={`${styles.pillButton} hidden shrink-0 sm:block`}
            onClick={() => change((s) => ({ ...s, perfMode: s.perfMode === 'high' ? 'low' : 'high' }))}
            title="Fewer visual effects, for slower devices"
          >
            {store.perfMode === 'high' ? 'Full effects' : 'Light effects'}
          </button>
          {!narrow && (
            <button
              type="button"
              className={`${styles.pillButton} shrink-0`}
              onClick={() => change((s) => ({ ...s, uiMode: s.uiMode === 'windows' ? 'tabs' : 'windows' }))}
              title="Windows side by side, or one app at a time"
            >
              {store.uiMode === 'windows' ? 'Windows' : 'One at a time'}
            </button>
          )}
        </div>
      </header>

      <Desktop apps={APPS} onOpen={open} />

      {project.windows.map((win) => {
        const app = getApp(win.appId)
        if (!app) return null
        // "isolate" keeps window stacking numbers below the header and dock.
        return (
          <div key={`${project.id}:${win.id}:${generation}`} className="contents">
            <WindowView
              win={{ ...win, z: 20 + rank(project, win.id) }}
              app={app}
              active={project.activeWindowId === win.id}
              tabs={tabs}
              perfMode={store.perfMode}
              onFocus={() => project.activeWindowId !== win.id && changeProject((p) => model.focusWindow(p, win.id))}
              onClose={() => changeProject((p) => model.closeWindow(p, win.id))}
              onMinimize={() => changeProject((p) => (tabs ? { ...p, activeWindowId: null } : model.minimizeWindow(p, win.id)))}
              onToggleMaximize={() => changeProject((p) => model.toggleMaximize(p, win.id))}
              onRect={(rect) => changeProject((p) => model.moveWindow(p, win.id, rect, viewport()))}
            >
              <RunningApp
                app={app}
                projectId={project.id}
                saved={project.appState[app.id]}
                incoming={deliveries[app.id] ?? null}
                change={change}
                share={share}
                setDeliveries={setDeliveries}
              />
            </WindowView>
          </div>
        )
      })}

      <Dock apps={APPS} project={project} onOpen={open} />

      {(saveFailed || notice) && (
        <p
          role="alert"
          className="absolute left-1/2 top-16 z-50 w-[min(92vw,480px)] -translate-x-1/2 rounded-xl border border-amber-300/40 bg-[#1c1608] px-4 py-3 text-sm text-amber-100"
        >
          {notice || 'Your work can’t be saved: this browser’s storage is full or blocked. Export the project to keep it.'}
        </p>
      )}
      {projectsOpen && <ProjectsDialog store={store} change={change} onClose={() => setProjectsOpen(false)} />}
      {sharing && (
        <ShareDialog
          item={sharing}
          targets={APPS.filter((app) => app.acceptsData && app.title !== sharing.from)}
          onClose={() => setSharing(null)}
          onSend={(app) => {
            setDeliveries((d) => ({ ...d, [app.id]: sharing }))
            setSharing(null)
            open(app)
          }}
        />
      )}
    </div>,
    document.body,
  )
}

/** A window's place in the stack (0 at the back), so the numbers never outgrow the header and dock. */
const rank = (project: Project, id: string) => {
  const z = project.windows.find((w) => w.id === id)?.z ?? 0
  return Math.min(19, project.windows.filter((w) => w.z < z).length)
}

/** Gives an app its handle to the platform. The app re-renders only when data arrives for it. */
function RunningApp({
  app,
  projectId,
  saved,
  incoming,
  change,
  share,
  setDeliveries,
}: {
  app: AppManifest
  projectId: string
  saved: Json | undefined
  incoming: SharedItem | null
  change: Change
  share: (from: AppManifest, dataset: Dataset) => void
  setDeliveries: (update: (d: Record<string, SharedItem>) => Record<string, SharedItem>) => void
}) {
  const [initialState] = useState(saved)
  const os = useMemo<AppHandle>(
    () => ({
      initialState,
      saveState: (state) => change((s) => model.setAppState(s, projectId, app.id, state)),
      share: (dataset) => share(app, dataset),
      incoming,
      received: () =>
        setDeliveries((d) => {
          const { [app.id]: _done, ...rest } = d
          return rest
        }),
    }),
    [app, projectId, initialState, incoming, change, share, setDeliveries],
  )
  return <AppHost app={app} os={os} />
}
