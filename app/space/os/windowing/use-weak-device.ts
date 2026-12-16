/** A first guess, used only until the visitor picks an effects level. */
export function isWeakDevice(): boolean {
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory
  const cores = navigator.hardwareConcurrency
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    (memory !== undefined && memory <= 4) ||
    (cores > 0 && cores <= 4) ||
    /android|iphone|ipad|ipod/i.test(navigator.userAgent)
  )
}
