/**
 * A wide view of the sky from the ground, for drawing. It looks toward one compass direction, a little
 * above the horizon, and uses a stereographic projection: angles keep their shape, so constellations
 * look right, and the horizon comes out as a gentle curve.
 */

const DEG = Math.PI / 180
/** The faintest stars most people can see without help under a dark sky. */
export const NAKED_EYE_MAG = 6.5

export class HorizonView {
  readonly scale: number
  readonly centerX: number
  readonly centerY: number
  /** Where the horizon sits on screen, straight ahead. */
  readonly horizonY: number
  readonly width: number
  readonly height: number
  /** Compass direction faced, in degrees: 0 north, 90 east. */
  readonly azimuth: number
  private readonly right: [number, number, number]
  private readonly up: [number, number, number]
  private readonly forward: [number, number, number]

  /**
   * altitude: how far above the horizon the middle of the view points.
   * fieldOfView: degrees of sky across the longer side of the screen.
   * horizonAt: where on screen the horizon should sit straight ahead, in pixels from the top.
   */
  constructor(width: number, height: number, azimuth: number, altitude = width < height ? 30 : 22, fieldOfView = 112, horizonAt?: number) {
    this.width = width
    this.height = height
    this.azimuth = azimuth
    const [a, e] = [azimuth * DEG, altitude * DEG]
    this.forward = [Math.cos(e) * Math.sin(a), Math.cos(e) * Math.cos(a), Math.sin(e)]
    this.right = [Math.cos(a), -Math.sin(a), 0]
    this.up = [-Math.sin(e) * Math.sin(a), -Math.sin(e) * Math.cos(a), Math.cos(e)]
    this.scale = Math.max(width, height * 1.15) / 2 / (2 * Math.tan((fieldOfView * DEG) / 4))
    this.centerX = width / 2
    this.horizonY = horizonAt ?? height * (width < height ? 0.5 : 0.58)
    this.centerY = this.horizonY - 2 * Math.tan(e / 2) * this.scale
  }

  /** Screen position of a point in the sky, or null if it is behind the viewer. */
  project(alt: number, az: number): [number, number] | null {
    const [h, a] = [alt * DEG, az * DEG]
    const v = [Math.cos(h) * Math.sin(a), Math.cos(h) * Math.cos(a), Math.sin(h)]
    const dot = (b: [number, number, number]) => v[0] * b[0] + v[1] * b[1] + v[2] * b[2]
    const z = dot(this.forward)
    if (z < -0.35) return null
    const k = (2 * this.scale) / (1 + z)
    return [this.centerX + dot(this.right) * k, this.centerY - dot(this.up) * k]
  }

  /** The horizon as a line of screen points, left to right. */
  horizon(step = 3): [number, number][] {
    const points: [number, number][] = []
    for (let d = -105; d <= 105; d += step) {
      const p = this.project(0, this.azimuth + d)
      if (p) points.push(p)
    }
    return points
  }
}

/** Dot size on screen for a star of this magnitude. Brighter stars have smaller magnitudes. */
export const starRadius = (magnitude: number) => Math.max(0.45, 2.7 - 0.4 * magnitude)

/**
 * A screen colour for a star from its B−V colour index: about −0.3 for the hottest blue stars,
 * 0.65 for the Sun, 1.5 and more for cool red ones. Gentler than the true colours, as the eye sees them.
 */
export function starColor(bv: number): string {
  const t = Math.max(0, Math.min(1, (bv + 0.3) / 2.1))
  const mix = (a: number, b: number, k: number) => Math.round(a + (b - a) * k)
  const [cool, white, warm, red] = [[170, 196, 255], [255, 255, 255], [255, 232, 190], [255, 186, 130]]
  const [from, to, k] = t < 0.3 ? [cool, white, t / 0.3] : t < 0.55 ? [white, warm, (t - 0.3) / 0.25] : [warm, red, (t - 0.55) / 0.45]
  return `rgb(${mix(from[0], to[0], k)},${mix(from[1], to[1], k)},${mix(from[2], to[2], k)})`
}

/**
 * Which way to face first: toward the first thing given (the Moon, or the brightest planet that is up),
 * or else toward the side of the sky the Sun, Moon and planets cross, south from the northern hemisphere.
 */
export const facingAzimuth = (upAzimuths: number[], latitude: number) => (upAzimuths.length ? Math.round(upAzimuths[0]) : latitude >= 0 ? 180 : 0)
