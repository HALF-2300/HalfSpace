import * as THREE from 'three'

/**
 * Loads the planetary imagery in public/textures (fetched from NASA by
 * scripts/fetch-planet-textures.mjs) into equirectangular textures. Mercury, the Moon and Mars
 * come as NASA Trek tiles and are stitched here. If imagery cannot be loaded, a plain-coloured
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
  mercury: { kind: 'tiles', template: '/textures/mercury/tiles/{row}-{col}.jpg', cols: 8, rows: 4, tileSize: 256 },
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

/**
 * Simplified renderings for planets without a usable global map: in visible light Venus is
 * wrapped in nearly featureless cloud, and no true-colour cylindrical maps of Saturn, Uranus or
 * Neptune exist. Each is drawn as latitude bands in its typical colours with faint streaks; the
 * interface labels these as simplified renderings, not imagery.
 */
export const BAND_SPECS: Record<'venus' | 'saturn' | 'uranus' | 'neptune', { stops: [number, string][]; streaks: number }> = {
  venus: {
    stops: [[90, '#eadcb4'], [60, '#e4d3a4'], [30, '#dfc994'], [0, '#e3cb96'], [-30, '#ddc58e'], [-60, '#e3d2a2'], [-90, '#e9dbb4']],
    streaks: 0.025,
  },
  saturn: {
    stops: [
      [90, '#9c9c8e'], [78, '#a9a48c'], [62, '#c6b28a'], [48, '#d6bf94'], [37, '#c8a877'], [27, '#dfc898'], [16, '#d2ae7a'],
      [6, '#e9d6a8'], [-4, '#e7d3a3'], [-14, '#d1ad77'], [-24, '#dcc392'], [-35, '#c7a775'], [-50, '#d3bb8d'], [-68, '#b9a785'], [-90, '#a59b87'],
    ],
    streaks: 0.05,
  },
  uranus: {
    stops: [[90, '#b6e3e7'], [60, '#a8dce2'], [30, '#9fd6dd'], [0, '#99d1d9'], [-30, '#9bd3db'], [-60, '#a3d9df'], [-90, '#ade0e4']],
    streaks: 0.012,
  },
  neptune: {
    stops: [
      [90, '#5b7fd6'], [62, '#6d90e0'], [46, '#4f70cf'], [26, '#3f60c3'], [10, '#4b6ed1'], [0, '#5577d7'], [-10, '#4b6dd1'],
      [-25, '#3d5dbf'], [-44, '#5c80d8'], [-58, '#7d9be3'], [-74, '#6a89dc'], [-90, '#5b7dd4'],
    ],
    streaks: 0.06,
  },
}

export type BandedBody = keyof typeof BAND_SPECS

export function bandedTexture(id: BandedBody, anisotropy: number): THREE.Texture {
  const { stops, streaks } = BAND_SPECS[id]
  const width = 1024
  const height = 512
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!
  const colours = stops.map(([lat, hex]) => [lat, new THREE.Color(hex)] as const)
  const image = ctx.createImageData(width, height)
  // Deterministic value noise, stretched along longitude like zonal winds.
  let seed = id.length * 9973
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const gridW = 64
  const gridH = 256
  const grid = Float32Array.from({ length: gridW * gridH }, rand)
  const sample = (x: number, y: number) => {
    const gx = (x / width) * gridW
    const gy = (y / height) * gridH
    const x0 = Math.floor(gx)
    const y0 = Math.floor(gy)
    const fx = gx - x0
    const fy = gy - y0
    const at = (i: number, j: number) => grid[(((j % gridH) + gridH) % gridH) * gridW + (((i % gridW) + gridW) % gridW)]
    const top = at(x0, y0) * (1 - fx) + at(x0 + 1, y0) * fx
    const bottom = at(x0, y0 + 1) * (1 - fx) + at(x0 + 1, y0 + 1) * fx
    return top * (1 - fy) + bottom * fy
  }
  const c = new THREE.Color()
  for (let y = 0; y < height; y++) {
    const lat = 90 - (180 * (y + 0.5)) / height
    let k = 1
    while (k < colours.length - 1 && colours[k][0] > lat) k++
    const [lat0, c0] = colours[k - 1]
    const [lat1, c1] = colours[k]
    const f = lat0 === lat1 ? 0 : (lat0 - lat) / (lat0 - lat1)
    c.copy(c0).lerp(c1, f * f * (3 - 2 * f))
    for (let x = 0; x < width; x++) {
      const n = (sample(x, y) - 0.5) * 2 * streaks + (sample(x * 3.1 + 77, y * 0.5) - 0.5) * streaks
      const i = (y * width + x) * 4
      image.data[i] = Math.min(255, Math.max(0, (c.r + n) * 255))
      image.data[i + 1] = Math.min(255, Math.max(0, (c.g + n) * 255))
      image.data[i + 2] = Math.min(255, Math.max(0, (c.b + n) * 255))
      image.data[i + 3] = 255
    }
  }
  ctx.putImageData(image, 0, 0)
  return canvasTexture(canvas, anisotropy)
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
