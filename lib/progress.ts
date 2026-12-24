export const PROGRESS_KEY = 'halfspace-progress-v1'

export type ProgressState = {
  mysteriesRead: string[]
  roomsVisited: string[]
  missionsBookmarked: string[]
  quizScore: number
  quizTaken: number
  quizzesFinished: number
}

export const emptyProgress = (): ProgressState => ({
  mysteriesRead: [],
  roomsVisited: [],
  missionsBookmarked: [],
  quizScore: 0,
  quizTaken: 0,
  quizzesFinished: 0,
})

export function readProgress(): ProgressState {
  if (typeof window === 'undefined') return emptyProgress()
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY)
    if (!raw) return emptyProgress()
    return { ...emptyProgress(), ...JSON.parse(raw) }
  } catch {
    return emptyProgress()
  }
}

export function writeProgress(next: ProgressState) {
  window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(next))
  window.dispatchEvent(new Event('halfspace-progress'))
}

export function markMystery(slug: string, room: string) {
  const current = readProgress()
  writeProgress({
    ...current,
    mysteriesRead: [...new Set([...current.mysteriesRead, slug])],
    roomsVisited: [...new Set([...current.roomsVisited, room])],
  })
}

export function toggleMission(id: string) {
  const current = readProgress()
  const has = current.missionsBookmarked.includes(id)
  writeProgress({
    ...current,
    missionsBookmarked: has ? current.missionsBookmarked.filter((item) => item !== id) : [...current.missionsBookmarked, id],
  })
}

export function recordQuiz(score: number, total: number) {
  const current = readProgress()
  writeProgress({
    ...current,
    quizScore: Math.max(current.quizScore, score),
    quizTaken: Math.max(current.quizTaken, total),
    quizzesFinished: current.quizzesFinished + 1,
  })
}
