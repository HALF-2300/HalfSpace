import { earthMoon } from './earthMoon.ts'
import type { Journey } from './types.ts'

export const JOURNEYS: Journey[] = [earthMoon]
export const findJourney = (slug: string) => JOURNEYS.find((journey) => journey.slug === slug)
