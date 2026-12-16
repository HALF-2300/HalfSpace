import type { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

/**
 * OrbitControls.dispose() removes its key listeners from the canvas's root node. React tears the
 * explorer down after detaching it from the page, when that root node is no longer the document,
 * so the document would keep the listeners, and through them the whole engine, alive. Remove
 * them from the document as well.
 */
export function disposeOrbitControls(controls: OrbitControls) {
  controls.dispose()
  const { _interceptControlDown: down, _interceptControlUp: up } = controls as unknown as Record<string, EventListener | undefined>
  if (down) document.removeEventListener('keydown', down, { capture: true })
  if (up) document.removeEventListener('keyup', up, { capture: true })
}
