import { bodyHorizontal, toHorizontal, type Place, type SkyBody } from './astro.ts'
import { ANDROMEDA, NAMED_STARS, type NamedStar } from './namedStars.ts'

export type HalfObject = {
  id: string
  kind: 'body' | 'star' | 'galaxy'
  alt: number
  az: number
  above: boolean
}

const BODIES: SkyBody[] = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune']

export function starHorizontal(star: Pick<NamedStar, 'ra' | 'dec'>, time: number, place: Place) {
  return toHorizontal(star.ra, star.dec, time, place)
}

/** Everything HalfSPACE tracks for this place, split into the half above the horizon and the half below. */
export function halfSky(time: number, place: Place) {
  const bodies: HalfObject[] = BODIES.map((id) => {
    const h = bodyHorizontal(id, time, place)
    return { id, kind: 'body', alt: h.alt, az: h.az, above: h.alt > 0 }
  })
  const stars: HalfObject[] = NAMED_STARS.map((star) => {
    const h = starHorizontal(star, time, place)
    return { id: star.id, kind: 'star', alt: h.alt, az: h.az, above: h.alt > 0 }
  })
  const galaxyH = toHorizontal(ANDROMEDA.ra, ANDROMEDA.dec, time, place)
  const galaxy: HalfObject = { id: ANDROMEDA.id, kind: 'galaxy', alt: galaxyH.alt, az: galaxyH.az, above: galaxyH.alt > 0 }
  const all = [...bodies, ...stars, galaxy]
  return {
    all,
    above: all.filter((item) => item.above).sort((a, b) => b.alt - a.alt),
    below: all.filter((item) => !item.above).sort((a, b) => b.alt - a.alt),
    sunUp: bodies[0].above,
  }
}
