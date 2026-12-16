// Downloads the planetary imagery used by the 3D explorer (/universe) into public/textures.
// Every source is public-domain NASA imagery; see public/textures/README.md for credits.
// Re-run to refresh: npm run fetch:textures   (add --force to overwrite existing files)
import { mkdir, writeFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outRoot = path.join(root, 'public', 'textures')
const force = process.argv.includes('--force')

const gibs = (layer, width) =>
  'https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.1.1' +
  `&LAYERS=${layer}&STYLES=&SRS=EPSG:4326&BBOX=-180,-90,180,90&WIDTH=${width}&HEIGHT=${width / 2}&FORMAT=image/jpeg`

// NASA Trek WMTS, equirectangular tile matrix: level 2 is 8 x 4 tiles of 256 px (2048 x 1024).
const trek = (body, layer) => ({ body, layer, level: 2, cols: 8, rows: 4 })

const images = [
  ['earth/day-2k.jpg', gibs('BlueMarble_NextGeneration', 2048)],
  ['earth/day-4k.jpg', gibs('BlueMarble_NextGeneration', 4096)],
  ['earth/night-2k.jpg', gibs('VIIRS_Black_Marble', 2048)],
  ['earth/night-4k.jpg', gibs('VIIRS_Black_Marble', 4096)],
  ['jupiter/cassini-pia07782.jpg', 'https://images-assets.nasa.gov/image/PIA07782/PIA07782~orig.jpg'],
]

const tileSets = [
  ['moon', trek('Moon', 'LRO_WAC_Mosaic_Global_303ppd_v02')],
  ['mars', trek('Mars', 'Mars_Viking_MDIM21_ClrMosaic_global_232m')],
  // MESSENGER MDIS monochrome basemap: Mercury's true appearance is grey; the colour mosaics are enhanced.
  ['mercury', trek('Mercury', 'Mercury_MESSENGER_MDIS_Basemap_BDR_Mosaic_Global_166m')],
]

async function exists(file) {
  try {
    return (await stat(file)).size > 0
  } catch {
    return false
  }
}

async function download(url, file) {
  if (!force && (await exists(file))) return 'kept'
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(90_000) })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const type = response.headers.get('content-type') ?? ''
      if (!type.startsWith('image/')) throw new Error(`unexpected content type "${type}"`)
      await mkdir(path.dirname(file), { recursive: true })
      await writeFile(file, Buffer.from(await response.arrayBuffer()))
      return 'downloaded'
    } catch (error) {
      if (attempt >= 3) throw new Error(`${url}: ${error.message}`)
      await new Promise((resolve) => setTimeout(resolve, 1500 * attempt))
    }
  }
}

for (const [name, url] of images) {
  const result = await download(url, path.join(outRoot, name))
  console.log(`${result.padEnd(10)} ${name}`)
}

for (const [dir, { body, layer, level, cols, rows }] of tileSets) {
  const jobs = []
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const url = `https://trek.nasa.gov/tiles/${body}/EQ/${layer}/1.0.0/default/default028mm/${level}/${row}/${col}.jpg`
      jobs.push(() => download(url, path.join(outRoot, dir, 'tiles', `${row}-${col}.jpg`)))
    }
  }
  // A few at a time, to be polite to the Trek servers.
  const results = []
  for (let i = 0; i < jobs.length; i += 6) results.push(...(await Promise.all(jobs.slice(i, i + 6).map((job) => job()))))
  console.log(`${dir}: ${results.filter((r) => r === 'downloaded').length} downloaded, ${results.filter((r) => r === 'kept').length} kept`)
}
