'use client'

import { Component, memo, Suspense, useEffect, useRef, type ReactNode } from 'react'
import type { AppHandle, AppManifest, Dataset, Json } from './types'

/** Runs an app inside its window with the runtime it declares. */
export const AppHost = memo(function AppHost({ app, os }: { app: AppManifest; os: AppHandle }) {
  if (app.runtime === 'native') {
    const App = app.component
    return (
      <AppErrorBoundary title={app.title}>
        <Suspense
          fallback={
            <p className="p-5 text-sm text-white/60" role="status">
              Opening {app.title}…
            </p>
          }
        >
          <App os={os} />
        </Suspense>
      </AppErrorBoundary>
    )
  }
  if (app.runtime === 'sandbox') return <SandboxFrame app={app} os={os} />
  return <iframe src={app.src} title={app.title} className="block h-full w-full border-0 bg-black" allow="fullscreen" />
})

/**
 * A standalone app in a locked-down frame. `allow-scripts` without `allow-same-origin` gives it an
 * origin of its own: it can't read the site, its storage or other apps. It can only send the messages
 * handled below, and everything it sends is checked before use (see parseDataset and setAppState).
 *
 * App to platform: { halfspace: 1, type: 'ready' } | { type: 'save', state } | { type: 'share', dataset }
 * Platform to app: { halfspace: 1, type: 'init', state } | { type: 'data', item }
 */
function SandboxFrame({ app, os }: { app: AppManifest & { runtime: 'sandbox' }; os: AppHandle }) {
  const frame = useRef<HTMLIFrameElement>(null)
  const ready = useRef(false)
  const latest = useRef(os)
  latest.current = os

  // The frame's origin is opaque ("null"), so '*' is the only target that can reach it.
  const post = (message: object) => frame.current?.contentWindow?.postMessage({ halfspace: 1, ...message }, '*')
  const deliver = () => {
    const { incoming, received } = latest.current
    if (!ready.current || !incoming) return
    post({ type: 'data', item: incoming })
    received()
  }

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (!frame.current || event.source !== frame.current.contentWindow || event.origin !== 'null') return
      const message = event.data as { halfspace?: unknown; type?: unknown; state?: unknown; dataset?: unknown } | null
      if (typeof message !== 'object' || message?.halfspace !== 1) return
      if (message.type === 'ready') {
        ready.current = true
        post({ type: 'init', state: latest.current.initialState ?? null })
        deliver()
      } else if (message.type === 'save') {
        try {
          latest.current.saveState(JSON.parse(JSON.stringify(message.state ?? null)) as Json)
        } catch {
          // Not plain data: ignore it.
        }
      } else if (message.type === 'share') {
        latest.current.share(message.dataset as Dataset)
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(deliver, [os.incoming])

  return (
    <iframe
      ref={frame}
      src={app.src}
      title={app.title}
      sandbox="allow-scripts"
      referrerPolicy="no-referrer"
      className="block h-full w-full border-0"
    />
  )
}

/** One app crashing must not take the others down. */
class AppErrorBoundary extends Component<{ title: string; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="p-5 text-sm text-white/80" role="alert">
        <p>{this.props.title} stopped working. Your other apps are not affected.</p>
        <button
          type="button"
          className="mt-3 rounded-lg border border-white/20 px-3 py-2 hover:bg-white/10"
          onClick={() => this.setState({ failed: false })}
        >
          Try again
        </button>
      </div>
    )
  }
}
