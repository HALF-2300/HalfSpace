import type { ComponentType } from 'react'

export type PerfMode = 'high' | 'low'
export type UiMode = 'windows' | 'tabs'
export type Json = null | boolean | number | string | Json[] | { [key: string]: Json }

/** The only thing apps can hand to each other: a small, validated table of numbers. */
export type Dataset = {
  title: string
  columns: { name: string; unit?: string }[]
  rows: number[][]
  notes?: string
}

/** A dataset on its way to an app. The platform stamps the sender and time, never the app. */
export type SharedItem = Dataset & { from: string; sentAt: number }

/** Everything an app can do with the platform. */
export type AppHandle = {
  /** State saved in the current project for this app only. */
  initialState: Json | undefined
  saveState: (state: Json) => void
  /** Asks the visitor where to send data. Nothing moves until they choose. */
  share: (dataset: Dataset) => void
  /** What the share button does where the tool is running; "Send results…" in the OS. */
  shareLabel?: string
  /** Data the visitor has just sent here, until `received` is called. */
  incoming: SharedItem | null
  received: () => void
}

type BaseManifest = {
  id: string
  title: string
  icon: string
  description: string
  /** Can be chosen as the destination for shared data. */
  acceptsData?: boolean
  size?: { w: number; h: number }
}

export type AppManifest = BaseManifest &
  (
    | { /** Our own React code, loaded on first open. */ runtime: 'native'; component: ComponentType<{ os: AppHandle }> }
    | { /** A standalone app with no access to the site: only validated messages. */ runtime: 'sandbox'; src: string }
    | { /** One of our own site pages, shown in a window. */ runtime: 'page'; src: string }
  )

export type Rect = { x: number; y: number; w: number; h: number }

export type WindowState = {
  id: string
  appId: string
  rect: Rect
  z: number
  minimized: boolean
  maximized: boolean
}

export type Project = {
  id: string
  name: string
  updatedAt: number
  windows: WindowState[]
  activeWindowId: string | null
  appState: Record<string, Json>
}

export type OSStore = {
  version: 2
  uiMode: UiMode
  perfMode: PerfMode
  currentId: string
  projects: Project[]
}
