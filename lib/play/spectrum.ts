/**
 * Reading starlight. Each element absorbs light at fixed wavelengths, so the dark lines in a spectrum
 * show what a star's outer layers contain. If the whole pattern is shifted toward red, the source is
 * moving away. Wavelengths are laboratory values in air, in nanometres.
 */

export const C_KM_S = 299_792.458
/** A round value between the two measured rates (about 67 and 73 km/s per megaparsec). */
export const H0 = 70
export const LY_PER_PARSEC = 3.2616
export const VISIBLE: [number, number] = [380, 700]

export type ElementId = 'H' | 'He' | 'Na' | 'Ca' | 'Mg' | 'Fe'

export const ELEMENTS: { id: ElementId; en: string; ar: string; lines: number[]; color: string }[] = [
  { id: 'H', en: 'Hydrogen', ar: 'الهيدروجين', lines: [410.2, 434.0, 486.1, 656.3], color: '#f87171' },
  { id: 'He', en: 'Helium', ar: 'الهيليوم', lines: [447.1, 501.6, 587.6, 667.8], color: '#facc15' },
  { id: 'Na', en: 'Sodium', ar: 'الصوديوم', lines: [589.0, 589.6], color: '#fb923c' },
  { id: 'Ca', en: 'Calcium', ar: 'الكالسيوم', lines: [393.4, 396.8, 422.7], color: '#c084fc' },
  { id: 'Mg', en: 'Magnesium', ar: 'المغنيسيوم', lines: [516.7, 517.3, 518.4], color: '#4ade80' },
  { id: 'Fe', en: 'Iron', ar: 'الحديد', lines: [438.4, 495.8, 527.0], color: '#38bdf8' },
]

export type Level = { id: string; elements: ElementId[]; z: number }

/** Simplified: real spectra hold thousands of lines. These keep the strongest ones for each kind of source. */
export const LEVELS: Level[] = [
  { id: 'vega', elements: ['H'], z: 0 },
  { id: 'blue', elements: ['H', 'He'], z: 0 },
  { id: 'sun', elements: ['H', 'Na', 'Ca', 'Mg', 'Fe'], z: 0 },
  { id: 'coma', elements: ['H', 'Na', 'Ca', 'Mg'], z: 0.023 },
  { id: 'far', elements: ['H', 'Na', 'Ca', 'Mg'], z: 0.05 },
]

export const Z_MIN = -0.01
export const Z_MAX = 0.08
export const Z_STEP = 0.001

export const linesOf = (id: ElementId) => ELEMENTS.find((element) => element.id === id)!.lines
export const shifted = (nm: number, z: number) => nm * (1 + z)

/** The dark lines an observer sees, in nanometres, sorted. */
export function observed(level: Level): number[] {
  return level.elements.flatMap((id) => linesOf(id).map((nm) => shifted(nm, level.z))).sort((a, b) => a - b)
}

/** Good for small shifts only. Far galaxies need the full relativistic and cosmological treatment. */
export const velocityKmS = (z: number) => C_KM_S * z
export const distanceMpc = (z: number) => velocityKmS(z) / H0
export const distanceMly = (z: number) => distanceMpc(z) * LY_PER_PARSEC

export type Verdict = { missing: ElementId[]; extra: ElementId[]; zError: number; shiftRight: boolean; stars: 0 | 1 | 2 | 3 }

export function judge(level: Level, chosen: ElementId[], z: number): Verdict {
  const missing = level.elements.filter((id) => !chosen.includes(id))
  const extra = chosen.filter((id) => !level.elements.includes(id))
  const zError = Math.abs(z - level.z)
  const shiftRight = zError <= 0.0015
  const wrong = missing.length + extra.length
  // With nothing right there is nothing to reward, however close the shift is.
  const found = missing.length < level.elements.length
  const stars = !found ? 0 : shiftRight && !wrong ? 3 : (shiftRight && wrong === 1) || (!wrong && zError <= 0.004) ? 2 : wrong <= 1 && zError <= 0.008 ? 1 : 0
  return { missing, extra, zError, shiftRight, stars }
}

/** Where a wavelength sits on a strip that spans the visible range, from 0 to 1. */
export const position = (nm: number) => (nm - VISIBLE[0]) / (VISIBLE[1] - VISIBLE[0])

/** An approximate screen colour for a wavelength. Screens cannot show pure spectral colours. */
export function colorOf(nm: number): string {
  let r = 0
  let g = 0
  let b = 0
  if (nm < 440) [r, g, b] = [(440 - nm) / 60, 0, 1]
  else if (nm < 490) [r, g, b] = [0, (nm - 440) / 50, 1]
  else if (nm < 510) [r, g, b] = [0, 1, (510 - nm) / 20]
  else if (nm < 580) [r, g, b] = [(nm - 510) / 70, 1, 0]
  else if (nm < 645) [r, g, b] = [1, (645 - nm) / 65, 0]
  else [r, g, b] = [1, 0, 0]
  const fade = nm < 420 ? 0.35 + (0.65 * (nm - 380)) / 40 : nm > 660 ? 0.35 + (0.65 * (700 - nm)) / 40 : 1
  const part = (value: number) => Math.round(255 * Math.max(0, Math.min(1, value * fade)))
  return `rgb(${part(r)},${part(g)},${part(b)})`
}

export function gradient(steps = 32): string {
  const stops = Array.from({ length: steps + 1 }, (_, i) => colorOf(VISIBLE[0] + ((VISIBLE[1] - VISIBLE[0]) * i) / steps))
  return `linear-gradient(to right, ${stops.join(', ')})`
}
