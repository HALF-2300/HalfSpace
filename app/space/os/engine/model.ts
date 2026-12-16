/** Space OS state: pure functions only, so it can be tested without a browser. */
import type { Dataset, Json, OSStore, PerfMode, Project, Rect, SharedItem, UiMode, WindowState } from './types'

export const STORE_KEY = 'space_os_v2'
export const OLD_SESSION_KEY = 'space_os_session_v1'

export const LIMITS = { projects: 50, windows: 20, title: 120, notes: 2000, columns: 8, rows: 2000, appStateBytes: 400_000 }
export const MIN_W = 320
export const MIN_H = 240
const TOP = 56

type Obj = Record<string, unknown>
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v)
const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)
const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `id_${Math.random().toString(36).slice(2)}_${Date.now()}`

// ------------------------------------------------------------------ shared data

/** Checks data coming from any app. Returns a clean copy, or null if anything is off. */
export function parseDataset(value: unknown): Dataset | null {
  if (!isObj(value)) return null
  const title = text(value.title, LIMITS.title)
  if (!title || !Array.isArray(value.columns) || !Array.isArray(value.rows)) return null
  const { columns, rows } = value
  if (columns.length < 1 || columns.length > LIMITS.columns || rows.length < 1 || rows.length > LIMITS.rows) return null
  const cleanColumns: Dataset['columns'] = []
  for (const column of columns) {
    const name = isObj(column) ? text(column.name, 60) : ''
    if (!name) return null
    const unit = text((column as Obj).unit, 30)
    cleanColumns.push(unit ? { name, unit } : { name })
  }
  const cleanRows: number[][] = []
  for (const row of rows) {
    if (!Array.isArray(row) || row.length !== columns.length || !row.every(isNum)) return null
    cleanRows.push([...row])
  }
  const notes = text(value.notes, LIMITS.notes)
  return { title, columns: cleanColumns, rows: cleanRows, ...(notes ? { notes } : {}) }
}

export function parseSharedItem(value: unknown): SharedItem | null {
  const dataset = parseDataset(value)
  if (!dataset) return null
  const { from, sentAt } = value as Obj
  return { ...dataset, from: text(from, 60) || 'Unknown app', sentAt: isNum(sentAt) ? sentAt : 0 }
}

/** CSV with a header row: `name (unit)`. Text that a spreadsheet would run as a formula is defused. */
export function datasetToCsv(dataset: Dataset): string {
  const cell = (value: string) => `"${(/^[=+\-@\t\r]/.test(value) ? `'${value}` : value).replace(/"/g, '""')}"`
  const header = dataset.columns.map((c) => cell(c.unit ? `${c.name} (${c.unit})` : c.name)).join(',')
  return [header, ...dataset.rows.map((row) => row.join(','))].join('\r\n')
}

// ------------------------------------------------------------------ projects

export function newProject(name: string, now = Date.now()): Project {
  return { id: newId(), name: text(name, 60) || 'Untitled project', updatedAt: now, windows: [], activeWindowId: null, appState: {} }
}

export function defaultStore(weak: boolean): OSStore {
  const project = newProject('My first project')
  return { version: 2, uiMode: weak ? 'tabs' : 'windows', perfMode: weak ? 'low' : 'high', currentId: project.id, projects: [project] }
}

function parseWindow(value: unknown, isKnownApp: (id: string) => boolean): WindowState | null {
  if (!isObj(value) || typeof value.id !== 'string' || typeof value.appId !== 'string' || !isKnownApp(value.appId) || !isObj(value.rect)) return null
  const { x, y, w, h } = value.rect
  if (![x, y, w, h].every(isNum)) return null
  return {
    id: value.id,
    appId: value.appId,
    rect: { x: x as number, y: y as number, w: Math.max(MIN_W, w as number), h: Math.max(MIN_H, h as number) },
    z: isNum(value.z) ? value.z : 1,
    minimized: value.minimized === true,
    maximized: value.maximized === true,
  }
}

/** Rebuilds a project from untrusted JSON (storage or an imported file). */
export function parseProject(value: unknown, isKnownApp: (id: string) => boolean): Project | null {
  if (!isObj(value)) return null
  const windows: WindowState[] = []
  for (const entry of Array.isArray(value.windows) ? value.windows : []) {
    const win = parseWindow(entry, isKnownApp)
    if (win && windows.length < LIMITS.windows && !windows.some((w) => w.appId === win.appId || w.id === win.id)) windows.push(win)
  }
  const appState: Project['appState'] = {}
  if (isObj(value.appState)) {
    for (const [id, state] of Object.entries(value.appState)) if (isKnownApp(id)) appState[id] = state as Json
  }
  return {
    id: typeof value.id === 'string' && value.id ? value.id : newId(),
    name: text(value.name, 60) || 'Untitled project',
    updatedAt: isNum(value.updatedAt) ? value.updatedAt : 0,
    windows,
    activeWindowId: windows.some((w) => w.id === value.activeWindowId) ? (value.activeWindowId as string) : null,
    appState,
  }
}

export function parseStore(raw: string | null, isKnownApp: (id: string) => boolean): OSStore | null {
  if (!raw) return null
  try {
    const value: unknown = JSON.parse(raw)
    if (!isObj(value) || value.version !== 2 || !Array.isArray(value.projects)) return null
    const projects: Project[] = []
    for (const entry of value.projects.slice(0, LIMITS.projects)) {
      const project = parseProject(entry, isKnownApp)
      if (project && !projects.some((p) => p.id === project.id)) projects.push(project)
    }
    if (!projects.length) return null
    return {
      version: 2,
      uiMode: value.uiMode === 'tabs' ? 'tabs' : 'windows',
      perfMode: value.perfMode === 'low' ? 'low' : 'high',
      currentId: projects.some((p) => p.id === value.currentId) ? (value.currentId as string) : projects[0].id,
      projects,
    }
  } catch {
    return null
  }
}

/** Brings the open windows of the first Space OS version into a project. */
export function migrateOldSession(raw: string | null, isKnownApp: (id: string) => boolean): OSStore | null {
  if (!raw) return null
  try {
    const old: unknown = JSON.parse(raw)
    if (!isObj(old)) return null
    const project = parseProject({ name: 'My first project', windows: old.windows, updatedAt: Date.now() }, isKnownApp)
    if (!project) return null
    const uiMode: UiMode = old.uiMode === 'tabs' ? 'tabs' : 'windows'
    const perfMode: PerfMode = old.perfMode === 'low' ? 'low' : 'high'
    return { version: 2, uiMode, perfMode, currentId: project.id, projects: [project] }
  } catch {
    return null
  }
}

export const currentProject = (store: OSStore) => store.projects.find((p) => p.id === store.currentId) ?? store.projects[0]

export function updateProject(store: OSStore, change: (project: Project) => Project): OSStore {
  const id = currentProject(store).id
  return { ...store, projects: store.projects.map((p) => (p.id === id ? { ...change(p), updatedAt: Date.now() } : p)) }
}

export function addProject(store: OSStore, project: Project): OSStore {
  if (store.projects.length >= LIMITS.projects) return store
  const unique = store.projects.some((p) => p.id === project.id) ? { ...project, id: newId() } : project
  return { ...store, projects: [...store.projects, unique], currentId: unique.id }
}

export function deleteProject(store: OSStore, id: string): OSStore {
  const rest = store.projects.filter((p) => p.id !== id)
  const projects = rest.length ? rest : [newProject('My first project')]
  return { ...store, projects, currentId: projects.some((p) => p.id === store.currentId) ? store.currentId : projects[0].id }
}

/** Saves one app's state. Oversized state is refused so one app can't use up the storage. */
export function setAppState(store: OSStore, projectId: string, appId: string, state: Json): OSStore {
  if (JSON.stringify(state).length > LIMITS.appStateBytes) return store
  return {
    ...store,
    projects: store.projects.map((p) => (p.id === projectId ? { ...p, updatedAt: Date.now(), appState: { ...p.appState, [appId]: state } } : p)),
  }
}

// ------------------------------------------------------------------ windows

export type Viewport = { width: number; height: number }
const topZ = (windows: WindowState[]) => windows.reduce((max, w) => Math.max(max, w.z), 0)

/** Keeps a window's title bar reachable, whatever the screen size. */
export function clampRect(rect: Rect, view: Viewport): Rect {
  const w = Math.max(MIN_W, Math.min(Math.max(MIN_W, view.width - 16), rect.w))
  const h = Math.max(MIN_H, Math.min(Math.max(MIN_H, view.height - TOP - 16), rect.h))
  return {
    x: Math.max(160 - w, Math.min(view.width - 120, rect.x)),
    y: Math.max(TOP, Math.min(Math.max(TOP, view.height - 130), rect.y)),
    w,
    h,
  }
}

const patch = (project: Project, id: string, change: Partial<WindowState>): Project => ({
  ...project,
  windows: project.windows.map((w) => (w.id === id ? { ...w, ...change } : w)),
})

export function focusWindow(project: Project, id: string): Project {
  const target = project.windows.find((w) => w.id === id)
  if (!target) return project
  const top = topZ(project.windows)
  if (project.activeWindowId === id && !target.minimized && target.z === top) return project
  return { ...patch(project, id, { z: top + 1, minimized: false }), activeWindowId: id }
}

/** Opens an app, or brings its window forward: each app has one window per project. */
export function openApp(project: Project, appId: string, size: { w: number; h: number }, view: Viewport): Project {
  const existing = project.windows.find((w) => w.appId === appId)
  if (existing) return focusWindow(project, existing.id)
  if (project.windows.length >= LIMITS.windows) return project
  const step = project.windows.length % 5
  const id = newId()
  const rect = clampRect({ x: 150 + step * 44, y: 76 + step * 32, w: size.w, h: Math.min(size.h, view.height - 190) }, view)
  return {
    ...project,
    windows: [...project.windows, { id, appId, rect, z: topZ(project.windows) + 1, minimized: false, maximized: false }],
    activeWindowId: id,
  }
}

const nextActive = (windows: WindowState[]) =>
  windows.filter((w) => !w.minimized).reduce<WindowState | null>((best, w) => (!best || w.z > best.z ? w : best), null)?.id ?? null

export function closeWindow(project: Project, id: string): Project {
  const windows = project.windows.filter((w) => w.id !== id)
  return { ...project, windows, activeWindowId: project.activeWindowId === id ? nextActive(windows) : project.activeWindowId }
}

export function minimizeWindow(project: Project, id: string): Project {
  const next = patch(project, id, { minimized: true })
  return { ...next, activeWindowId: nextActive(next.windows) }
}

export const toggleMaximize = (project: Project, id: string): Project =>
  focusWindow(patch(project, id, { maximized: !project.windows.find((w) => w.id === id)?.maximized }), id)

export const moveWindow = (project: Project, id: string, rect: Rect, view: Viewport): Project => patch(project, id, { rect: clampRect(rect, view) })
