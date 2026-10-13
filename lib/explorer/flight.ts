/**
 * Camera paths between destinations that differ in distance by many orders of magnitude.
 *
 * Uses the optimal zoom-and-pan path of van Wijk & Nuij, "Smooth and efficient zooming and
 * panning" (IEEE InfoVis 2003): the camera pulls back while it travels and closes in on
 * arrival, so the motion feels uniform whether it covers 400,000 km or 900 million km.
 * `u` is progress along the straight line between the two focus points and `w` is the
 * camera's distance from its focus. The formulas are rewritten (asinh, sinh/cosh ratios) to
 * stay accurate for the huge distance ratios of the Solar System.
 *
 * This module has no imports so it can be unit-tested directly with Node.
 */

export interface ZoomPath {
  /** Path length in the path's own units; the flight duration is derived from it. */
  length: number
  /** Camera state at path parameter s in [0, length]. */
  at(s: number): { u: number; w: number }
}

export function zoomPath(u1: number, w0: number, w1: number, rho = Math.SQRT2): ZoomPath {
  const rho2 = rho * rho
  // Nearly no lateral travel: a pure exponential zoom.
  if (u1 < 1e-9 * Math.max(w0, w1)) {
    const length = Math.abs(Math.log(w1 / w0)) / rho
    return {
      length,
      at: (s) => {
        const t = length > 0 ? s / length : 1
        return { u: u1 * t, w: w0 * Math.pow(w1 / w0, t) }
      },
    }
  }
  const b0 = (w1 * w1 - w0 * w0 + rho2 * rho2 * u1 * u1) / (2 * w0 * rho2 * u1)
  const b1 = (w1 * w1 - w0 * w0 - rho2 * rho2 * u1 * u1) / (2 * w1 * rho2 * u1)
  // ln(-b + sqrt(b² + 1)) = -asinh(b), without the cancellation for large b.
  const r0 = -Math.asinh(b0)
  const r1 = -Math.asinh(b1)
  const length = (r1 - r0) / rho
  const coshR0 = Math.cosh(r0)
  return {
    length,
    at: (s) => {
      const x = rho * s + r0
      // (w0/ρ²)(cosh r0 · tanh x − sinh r0) == (w0/ρ²) sinh(ρs) / cosh x
      return { u: (w0 / rho2) * (Math.sinh(rho * s) / Math.cosh(x)), w: (w0 * coshR0) / Math.cosh(x) }
    },
  }
}

/** Flight duration in seconds for a path: long trips take longer, within comfortable limits. */
export function flightDuration(path: ZoomPath, reducedMotion = false): number {
  if (reducedMotion) return 0
  return Math.min(8, Math.max(1.6, path.length * 0.75))
}

/** Ease in and out (smootherstep), so departures and arrivals are gentle. */
export function easeInOut(t: number): number {
  const x = Math.min(1, Math.max(0, t))
  return x * x * x * (x * (x * 6 - 15) + 10)
}
