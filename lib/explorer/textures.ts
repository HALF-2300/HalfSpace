import * as THREE from 'three'

/**
 * Loads the planetary imagery in public/textures (fetched from NASA by
 * scripts/fetch-planet-textures.mjs) into equirectangular textures. Moon and Mars come as
 * NASA Trek tiles and are stitched here. If imagery cannot be loaded, a plain-coloured
 * texture stands in and the interface says so.
 */

export type ImageryStatus = 'loading' | 'ready' | 'fallback'

export type TextureSpec =
  | { kind: 'image'; urls: string[]; fillPoles?: boolean }
  | { kind: 'tiles'; template: string; cols: number; rows: number; tileSize: number }

export const TEXTURES = {
  earthDay: { kind: 'image', urls: ['/textures/earth/day-2k.jpg', '/textures/earth/day-4k.jpg'] },
  earthNight: { kind: 'image', urls: ['/textures/earth/night-2k.jpg', '/textures/earth/night-4k.jpg'] },
  moon: { kind: 'tiles', template: '/textures/moon/tiles/{row}-{col}.jpg', cols: 8, rows: 4, tileSize: 256 },
  mars: { kind: 'tiles', template: '/textures/mars/tiles/{row}-{col}.jpg', cols: 8, rows: 4, tileSize: 256 },
  jupiter: { kind: 'image', urls: ['/textures/jupiter/cassini-pia07782.jpg'], fillPoles: true },
} satisfies Record<string, TextureSpec>

async function loadImage(url: string, signal: AbortSignal): Promise<ImageBitmap> {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`)
  return createImageBitmap(await response.blob())
}

function canvasTexture(canvas: HTMLCanvasElement, anisotropy: number): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = anisotropy
  texture.wrapS = THREE.RepeatWrapping
  texture.needsUpdate = true
  return texture
}

/**
 * Some global maps pad the poles with flat fill where no data exists. Replace those rows by
 * stretching the nearest row with data, so the poles blend in instead of showing a grey cap.
 */
function fillFlatPoleRows(ctx: CanvasRenderingContext2D, width: number, height: number) {
  const isFlat = (y: number) => {
    const row = ctx.getImageData(0, y, width, 1).data
    let min = 255, max = 0
    for (let x = 0; x < width; x += Math.max(1, Math.floor(width / 128))) {
      const v = row[x * 4] * 0.3 + row[x * 4 + 1] * 0.59 + row[x * 4 + 2] * 0.11
      if (v < min) min = v
      if (v > max) max = v
    }
    return max - min < 6
  }
  const limit = Math.floor(height * 0.15)
  let top = 0
  while (top < limit && isFlat(top)) top++
  let bottom = height - 1
  while (height - 1 - bottom < limit && isFlat(bottom)) bottom--
  const canvas = ctx.canvas
  if (top > 0) ctx.drawImage(canvas, 0, top + 2, width, 1, 0, 0, width, top + 2)
  if (bottom < height - 1) ctx.drawImage(canvas, 0, bottom - 2, width, 1, 0, bottom - 2, width, height - bottom + 2)
}

/** Loads the largest image in `spec.urls` allowed by `maxWidth`, starting with the smallest. */
export async function loadTexture(
  spec: TextureSpec,
  options: { maxWidth: number; anisotropy: number; signal: AbortSignal; onUpgrade?: (texture: THREE.Texture) => void },
): Promise<THREE.Texture> {
  if (spec.kind === 'tiles') {
    const canvas = document.createElement('canvas')
    canvas.width = spec.cols * spec.tileSize
    canvas.height = spec.rows * spec.tileSize
    const ctx = canvas.getContext('2d')!
    const jobs: Promise<void>[] = []
    for (let row = 0; row < spec.rows; row++) {
      for (let col = 0; col < spec.cols; col++) {
        const url = spec.template.replace('{row}', String(row)).replace('{col}', String(col))
        jobs.push(
          loadImage(url, options.signal).then((bitmap) => {
            ctx.drawImage(bitmap, col * spec.tileSize, row * spec.tileSize, spec.tileSize, spec.tileSize)
            bitmap.close()
          }),
        )
      }
    }
    await Promise.all(jobs)
    return canvasTexture(canvas, options.anisotropy)
  }

  const toTexture = (bitmap: ImageBitmap) => {
    const canvas = document.createElement('canvas')
    canvas.width = bitmap.width
    canvas.height = bitmap.height
    const ctx = canvas.getContext('2d', { willReadFrequently: spec.fillPoles })!
    ctx.drawImage(bitmap, 0, 0)
    bitmap.close()
    if (spec.fillPoles) fillFlatPoleRows(ctx, canvas.width, canvas.height)
    return canvasTexture(canvas, options.anisotropy)
  }

  // Assumes urls are ordered small to large and named by width (…-2k, …-4k).
  const sized = spec.urls.filter((url) => !/-4k\./.test(url) || options.maxWidth >= 4096)
  const first = toTexture(await loadImage(sized[0], options.signal))
  const best = sized[sized.length - 1]
  if (best !== sized[0] && options.onUpgrade) {
    loadImage(best, options.signal)
      .then((bitmap) => options.onUpgrade?.(toTexture(bitmap)))
      .catch(() => {
        // Keep the smaller texture.
      })
  }
  return first
}

/** A plain stand-in when imagery is unavailable: the body's colour with soft latitude shading. */
export function fallbackTexture(color: string, banded = false): THREE.Texture {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 128
  const ctx = canvas.getContext('2d')!
  const base = new THREE.Color(color)
  for (let y = 0; y < canvas.height; y++) {
    const lat = (y / canvas.height - 0.5) * Math.PI
    const shade = 0.75 + 0.25 * Math.cos(lat) + (banded ? 0.12 * Math.sin(y * 0.45) : 0)
    ctx.fillStyle = `#${base.clone().multiplyScalar(shade).getHexString()}`
    ctx.fillRect(0, y, canvas.width, 1)
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}
