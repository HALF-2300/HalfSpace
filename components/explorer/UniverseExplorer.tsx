'use client'

import './explorer.css'
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { BODIES, JOURNEY } from '@/lib/explorer/catalog'
import {
  DESTINATIONS,
  ExplorerEngine,
  type Destination,
  type EngineSnapshot,
  type FlightState,
  type SavedView,
} from '@/lib/explorer/engine'
import { formatKm, formatLightTime } from '@/lib/explorer/format'
import type { ImageryStatus } from '@/lib/explorer/textures'
import InfoPanel from './InfoPanel'
import JourneyBar from './JourneyBar'
import TimeControls from './TimeControls'
import NoWebGL from './NoWebGL'

const VIEW_KEY = 'halfspace.universe.view.v1'
const HINT_KEY = 'halfspace.universe.hint.v1'

const isDestination = (value: unknown): value is Destination =>
  typeof value === 'string' && (DESTINATIONS as string[]).includes(value)

function readSavedView(): SavedView | null {
  try {
    const value = JSON.parse(localStorage.getItem(VIEW_KEY) ?? 'null')
    if (!value || !isDestination(value.focus)) return null
    const offset = Array.isArray(value.offset) && value.offset.length === 3 && value.offset.every(Number.isFinite) ? value.offset : undefined
    return { focus: value.focus, offset }
  } catch {
    return null
  }
}

function writeSavedView(view: SavedView) {
  try {
    localStorage.setItem(VIEW_KEY, JSON.stringify(view))
  } catch {
    // Storage unavailable (private mode): the view simply isn't remembered.
  }
}

/** A #moon style link wins; otherwise resume where the visitor left off; otherwise Earth. */
function initialView(): SavedView {
  const saved = readSavedView()
  const hash = window.location.hash.slice(1)
  if (isDestination(hash)) return saved?.focus === hash ? saved : { focus: hash }
  return saved ?? { focus: 'earth' }
}

function webglAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl')
    // Release the test context now rather than whenever it is garbage-collected.
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return Boolean(gl)
  } catch {
    return false
  }
}

const PANEL_WIDTH = 384

export default function UniverseExplorer() {
  const rootRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const labelsRef = useRef<HTMLDivElement>(null)
  const engineRef = useRef<ExplorerEngine | null>(null)
  const goingBack = useRef(false)
  const [status, setStatus] = useState<'starting' | 'running' | 'unsupported' | 'lost'>('starting')
  const [focus, setFocus] = useState<Destination>('earth')
  const [flight, setFlight] = useState<FlightState | null>(null)
  const [snapshot, setSnapshot] = useState<EngineSnapshot | null>(null)
  const [imagery, setImagery] = useState<Partial<Record<Destination, ImageryStatus>>>({})
  const [panelOpen, setPanelOpen] = useState(false)
  const [wide, setWide] = useState(false)
  const [backStack, setBackStack] = useState<Destination[]>([])
  const [announcement, setAnnouncement] = useState('')
  const [showHint, setShowHint] = useState(false)
  const [recoveryStalled, setRecoveryStalled] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    const labelLayer = labelsRef.current
    if (!container || !labelLayer) return
    if (!webglAvailable()) {
      setStatus('unsupported')
      return
    }
    const initial = initialView()
    setFocus(initial.focus)
    let engine: ExplorerEngine
    // Nothing is remembered until the visitor has arrived somewhere, so leaving during the
    // opening approach (or React's development double-mount) doesn't skip it next time.
    let arrived = false
    try {
      engine = new ExplorerEngine({
        container,
        labelLayer,
        obstacleRoot: rootRef.current ?? undefined,
        reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        initial,
        callbacks: {
          onArrive: (id) => {
            arrived = true
            setFocus(id)
            setFlight(null)
            setAnnouncement(`Arrived at ${BODIES[id].name}.`)
            window.history.replaceState(window.history.state, '', `#${id}`)
            writeSavedView(engine.savedView())
          },
          onDepart: (state) => {
            setFlight(state)
            setAnnouncement(`Travelling to ${BODIES[state.to].name}, ${formatKm(state.distanceKm)} away.`)
            if (goingBack.current) goingBack.current = false
            else setBackStack((stack) => [...stack.slice(-9), state.from])
          },
          onImagery: (id, value) => setImagery((previous) => ({ ...previous, [id]: value })),
          onContextLost: () => setStatus('lost'),
          onContextRestored: () => setStatus('running'),
        },
      })
    } catch (error) {
      console.error('[explorer] Could not start WebGL:', error)
      setStatus('unsupported')
      return
    }
    engineRef.current = engine
    // Lets the site's animated background pause while it is hidden behind the explorer.
    document.documentElement.setAttribute('data-immersive', '')
    setStatus('running')
    // For debugging (development builds, or ?diagnostics for scripts/verify-explorer.mjs), like HalfMap's window.halfmap.
    if (process.env.NODE_ENV === 'development' || new URLSearchParams(window.location.search).has('diagnostics')) {
      ;(window as unknown as { __explorer?: ExplorerEngine }).__explorer = engine
    }

    const poll = window.setInterval(() => {
      const next = engine.snapshot()
      setSnapshot(next)
      setFlight(next.flight)
    }, 250)
    const save = () => {
      if (arrived) writeSavedView(engine.savedView())
    }
    const saveTimer = window.setInterval(save, 4000)
    const onHash = () => {
      const hash = window.location.hash.slice(1)
      if (isDestination(hash) && hash !== engine.snapshot().focus) engine.travelTo(hash)
    }
    window.addEventListener('pagehide', save)
    window.addEventListener('hashchange', onHash)
    return () => {
      window.clearInterval(poll)
      window.clearInterval(saveTimer)
      window.removeEventListener('pagehide', save)
      window.removeEventListener('hashchange', onHash)
      save()
      engine.dispose()
      engineRef.current = null
      const debug = window as unknown as { __explorer?: ExplorerEngine }
      if (debug.__explorer === engine) delete debug.__explorer
      document.documentElement.removeAttribute('data-immersive')
    }
  }, [])

  // Details panel: open beside the view on wide screens, closed (as a sheet) on small ones.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const update = () => setWide(query.matches)
    update()
    setPanelOpen(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    engineRef.current?.setViewShift(wide && panelOpen ? PANEL_WIDTH / 2 + 12 : 0)
  }, [wide, panelOpen, status])

  useEffect(() => {
    try {
      if (!localStorage.getItem(HINT_KEY)) setShowHint(true)
    } catch {
      setShowHint(true)
    }
  }, [])

  // After a lost graphics context, give the browser a few seconds to restore it before offering a reload.
  useEffect(() => {
    setRecoveryStalled(false)
    if (status !== 'lost') return
    const timer = window.setTimeout(() => setRecoveryStalled(true), 6000)
    return () => window.clearTimeout(timer)
  }, [status])

  const dismissHint = useCallback(() => {
    setShowHint(false)
    try {
      localStorage.setItem(HINT_KEY, '1')
    } catch {
      // ignore
    }
  }, [])

  const travel = useCallback((id: Destination) => engineRef.current?.travelTo(id), [])

  const goBack = useCallback(() => {
    const previous = backStack[backStack.length - 1]
    if (!previous || !engineRef.current) return
    goingBack.current = true
    setBackStack(backStack.slice(0, -1))
    engineRef.current.travelTo(previous)
  }, [backStack])

  const openHalfMap = useCallback(() => {
    const engine = engineRef.current
    const view = engine?.earthSurfaceView()
    if (engine) writeSavedView(engine.savedView())
    const hash = view ? `#map=${view.zoom.toFixed(2)}/${view.lat.toFixed(5)}/${view.lng.toFixed(5)}` : ''
    window.location.assign(`/halfmap${hash}`)
  }, [])

  const viewJupiterMoons = useCallback(() => engineRef.current?.viewJupiterMoons(), [])
  const setRate = useCallback((rate: number) => engineRef.current?.setRate(rate), [])
  const resetTime = useCallback(() => engineRef.current?.resetTime(), [])

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const engine = engineRef.current
    const target = event.target as HTMLElement
    if (!engine || event.altKey || event.ctrlKey || event.metaKey || target.closest('[data-ux-panel]')) return
    const stopIndex = JOURNEY.indexOf(flight?.to ?? focus)
    switch (event.key) {
      case 'ArrowLeft':
        engine.orbit(-0.12, 0)
        break
      case 'ArrowRight':
        engine.orbit(0.12, 0)
        break
      case 'ArrowUp':
        engine.orbit(0, -0.08)
        break
      case 'ArrowDown':
        engine.orbit(0, 0.08)
        break
      case '+':
      case '=':
        engine.zoom(0.8)
        break
      case '-':
      case '_':
        engine.zoom(1.25)
        break
      case '1':
      case '2':
      case '3':
      case '4':
        travel(JOURNEY[Number(event.key) - 1] as Destination)
        break
      case 'n':
      case 'N':
        if (stopIndex < JOURNEY.length - 1) travel(JOURNEY[stopIndex + 1] as Destination)
        break
      case 'p':
      case 'P':
        if (stopIndex > 0) travel(JOURNEY[stopIndex - 1] as Destination)
        break
      case 'b':
      case 'B':
        goBack()
        break
      default:
        return
    }
    // The site binds digits to category jumps and ←/→ to page navigation; inside the
    // explorer these keys steer the view instead.
    event.preventDefault()
    event.stopPropagation()
  }

  // Clicking or touching the 3D view moves keyboard focus into the explorer, so its keys
  // (not the site-wide shortcuts) apply afterwards.
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!(event.target as HTMLElement).closest('button, a, input, select, textarea, summary, [data-ux-panel]')) {
      rootRef.current?.focus({ preventScroll: true })
    }
  }

  const previous = backStack[backStack.length - 1]
  const nearSurface = focus === 'earth' && !flight && snapshot !== null && snapshot.altitudeKm < 2500
  const loadingImagery = Object.values(imagery).some((value) => value === 'loading')
  const info = BODIES[focus]

  if (status === 'unsupported') return <NoWebGL />

  return (
    <div
      ref={rootRef}
      className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-black text-white outline-none"
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      tabIndex={-1}
      role="region"
      aria-label="Solar System explorer"
      aria-describedby="ux-keys"
    >
      <div ref={containerRef} className="absolute inset-0" />
      <div ref={labelsRef} className="ux-labels" />

      <p id="ux-keys" className="sr-only">
        Arrow keys rotate the view, plus and minus zoom, 1 to 4 choose a destination, N goes to the next stop, P to the
        previous one and B back.
      </p>
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      {/* Location, back and scale */}
      <div className="pointer-events-none absolute left-4 top-24 z-10 flex max-w-[60%] flex-col items-start gap-2">
        <div data-ux-obstacle>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-300">HalfSPACE Explorer</p>
          <p className="text-lg font-semibold text-white drop-shadow sm:text-xl">
            {flight ? `Travelling to ${BODIES[flight.to].name}` : `${focus === 'moon' ? 'Orbiting the' : 'Orbiting'} ${info.name}`}
          </p>
        </div>
        <div data-ux-obstacle className="pointer-events-auto flex flex-wrap gap-2">
          {previous && !flight && (
            <button
              type="button"
              onClick={goBack}
              className="glass rounded-xl border border-white/15 px-3 py-1.5 text-sm text-gray-100 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              ← Back to {BODIES[previous].name}
            </button>
          )}
          <details className="group">
            <summary className="glass cursor-pointer list-none rounded-xl border border-white/15 px-3 py-1.5 text-sm text-gray-100 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400">
              True scale <span aria-hidden="true">ⓘ</span>
            </summary>
            <div className="glass mt-2 max-w-xs rounded-xl border border-white/15 p-3 text-xs leading-relaxed text-gray-200" style={{ background: 'rgba(10, 14, 39, 0.9)' }}>
              Sizes and distances are real: nothing is enlarged or moved closer. Distant bodies are only a few pixels
              across, so labels mark them. Positions and lighting are computed for the displayed time. The background
              stars are the 9,096 stars of the Yale Bright Star Catalogue, placed where they are on the sky.
            </div>
          </details>
          {!panelOpen && (
            <button
              type="button"
              onClick={() => setPanelOpen(true)}
              className="glass rounded-xl border border-purple-400/40 px-3 py-1.5 text-sm text-purple-100 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              About {info.name}
            </button>
          )}
        </div>
        {loadingImagery && <p className="text-xs text-gray-400">Loading NASA imagery…</p>}
      </div>

      {/* Flight progress */}
      {flight && (
        <div className="pointer-events-none absolute left-1/2 top-24 z-10 w-[min(90%,420px)] -translate-x-1/2 text-center">
          <div data-ux-obstacle className="glass rounded-2xl border border-blue-400/30 px-4 py-3" style={{ background: 'rgba(10, 14, 39, 0.75)' }}>
            <p className="text-sm text-gray-200">
              {BODIES[flight.from].name} → <span className="font-semibold text-white">{BODIES[flight.to].name}</span>
            </p>
            <p className="font-mono text-lg text-white">{formatKm(flight.distanceKm)}</p>
            <p className="text-xs text-gray-400">Light covers this in {formatLightTime(flight.distanceKm)}</p>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-purple-400 to-blue-400" style={{ width: `${Math.round(flight.progress * 100)}%` }} />
            </div>
          </div>
        </div>
      )}

      {/* Details */}
      {panelOpen && (
        <div
          data-ux-panel
          data-ux-obstacle
          className={
            wide
              ? 'absolute bottom-40 right-4 top-24 z-20 flex w-96 flex-col'
              : 'absolute inset-x-2 bottom-60 top-40 z-20 flex flex-col'
          }
        >
          <InfoPanel
            body={flight ? flight.to : focus}
            snapshot={snapshot}
            imagery={imagery[flight ? flight.to : focus]}
            onOpenHalfMap={openHalfMap}
            onViewJupiterMoons={viewJupiterMoons}
            onClose={() => setPanelOpen(false)}
          />
        </div>
      )}

      {/* Surface handoff */}
      {nearSurface && (
        <div data-ux-obstacle className="absolute bottom-64 left-1/2 z-10 -translate-x-1/2 lg:bottom-40">
          <button
            type="button"
            onClick={openHalfMap}
            className="ux-fade-in rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-2xl hover:from-cyan-500 hover:to-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            {formatKm(Math.max(0, snapshot!.altitudeKm))} up · Continue to the surface in HalfMap →
          </button>
        </div>
      )}

      {/* Hint */}
      {showHint && status === 'running' && (
        <div data-ux-obstacle className="absolute left-4 top-48 z-10 w-[min(calc(100%-2rem),380px)]">
          <div className="glass ux-fade-in rounded-2xl border border-purple-400/30 p-4 text-sm text-gray-100" style={{ background: 'rgba(10, 14, 39, 0.85)' }}>
            <p className="font-semibold text-white">Fly from Earth to the Moon, Mars and Jupiter</p>
            <ul className="mt-2 space-y-1 text-gray-300">
              <li>Drag to look around · scroll or pinch to zoom</li>
              <li>Click a planet or its label, or use the journey bar, to travel</li>
              <li className="hidden sm:list-item">Keys: arrows rotate, + / − zoom, 1–4 destinations, N next, B back</li>
            </ul>
            <button
              type="button"
              onClick={dismissHint}
              className="mt-3 rounded-lg bg-purple-600 px-3 py-1.5 font-semibold text-white hover:bg-purple-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
            >
              Start exploring
            </button>
          </div>
        </div>
      )}

      {/* Bottom: time and journey, clear of the site's search hint */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-2 p-3 pb-24 pr-20 sm:pr-24 lg:flex-row lg:items-end lg:justify-between lg:p-5 lg:pb-20">
        <TimeControls time={snapshot?.time ?? null} rate={snapshot?.rate ?? 1} live={snapshot?.live ?? true} onRate={setRate} onNow={resetTime} />
        <JourneyBar focus={focus} flight={flight} onTravel={travel} />
        <div className="hidden w-[220px] lg:block" />
      </div>

      {status === 'lost' && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/80 p-6">
          <div className="glass max-w-md rounded-2xl border border-white/15 p-6 text-center">
            <p className="text-lg font-semibold" role="status">{recoveryStalled ? 'The 3D view stopped' : 'Restoring the 3D view…'}</p>
            <p className="mt-2 text-sm text-gray-300">
              The browser released the graphics context, which can happen when the device sleeps or the GPU is under load.
            </p>
            {recoveryStalled && (
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-4 rounded-xl bg-purple-600 px-4 py-2 font-semibold hover:bg-purple-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
              >
                Reload the explorer
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
