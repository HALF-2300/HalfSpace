import { earthMoon } from './earthMoon.ts'
import { orbits } from './orbits.ts'
import type { Journey } from './types.ts'

export const JOURNEYS: Journey[] = [earthMoon, orbits]
export const findJourney = (slug: string) => JOURNEYS.find((journey) => journey.slug === slug)
