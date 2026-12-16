/** Which steps of each journey a visitor has finished. Kept in their browser; see useProgress. */
export const PROGRESS_KEY = 'halfspace_journeys'
export type Progress = Record<string, { done: string[] }>

const parse = (raw: string | null): Record<string, unknown> => {
  try {
    const value: unknown = JSON.parse(raw ?? '{}')
    return typeof value === 'object' && value !== null && !Array.isArray(value) ? (value as Record<string, unknown>) : {}
  } catch {
    return {}
  }
}

/** The finished steps of one journey, in the journey's order. Damaged or outdated entries are ignored. */
export function readProgress(raw: string | null, journey: string, steps: string[]): string[] {
  const done = (parse(raw)[journey] as { done?: unknown } | undefined)?.done
  return Array.isArray(done) ? steps.filter((step) => done.includes(step)) : []
}

export function withStep(all: Progress, journey: string, step: string): Progress {
  const done = all[journey]?.done ?? []
  return done.includes(step) ? all : { ...all, [journey]: { done: [...done, step] } }
}

export function saveStep(journey: string, step: string) {
  try {
    const all = parse(localStorage.getItem(PROGRESS_KEY)) as Progress
    const clean = Array.isArray(all[journey]?.done) ? all : { ...all, [journey]: { done: [] } }
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(withStep(clean, journey, step)))
  } catch {
    // No storage: the journey still works, it just starts fresh next time.
  }
}
