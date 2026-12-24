/**
 * Privacy-safe visit events kept on this device. No coordinates, no account, no network.
 * City slugs are allowed; precise GPS is never recorded.
 */
const KEY = 'halfspace_measure'
const MAX = 80

export type MeasureEvent = {
  at: number
  name: string
  detail?: Record<string, string | number | boolean>
}

export function record(name: string, detail?: MeasureEvent['detail']) {
  if (typeof window === 'undefined') return
  try {
    const prev = JSON.parse(localStorage.getItem(KEY) || '[]') as MeasureEvent[]
    const next = [...prev, { at: Date.now(), name, ...(detail ? { detail } : {}) }].slice(-MAX)
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Storage blocked: the visit still works.
  }
}

export function readEvents(): MeasureEvent[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]') as MeasureEvent[]
  } catch {
    return []
  }
}
