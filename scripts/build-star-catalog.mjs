// Converts the Yale Bright Star Catalogue (5th revised ed., Hoffleit & Warren 1991; CDS VizieR V/50)
// into the compact JSON the 3D explorer draws its sky from: public/data/stars/bsc5.json.
//
//   1. Download https://cdsarc.cds.unistra.fr/ftp/V/50/catalog.gz into an empty folder.
//   2. node scripts/build-star-catalog.mjs <path to catalog.gz>
//
// Output: { source, columns, stars: [[raDeg, decDeg, vmag, bv], ...] } (J2000, epoch 2000.0).
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { gunzipSync } from 'node:zlib'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const input = process.argv[2]
if (!input) {
  console.error('Usage: node scripts/build-star-catalog.mjs <catalog.gz>')
  process.exit(1)
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const output = path.join(root, 'public', 'data', 'stars', 'bsc5.json')

let raw = await readFile(input)
if (raw[0] === 0x1f && raw[1] === 0x8b) raw = gunzipSync(raw)
const lines = raw.toString('latin1').split('\n')

// Byte positions from the catalogue ReadMe (1-based, inclusive).
const field = (line, from, to) => line.slice(from - 1, to).trim()
const stars = []
for (const line of lines) {
  const raH = field(line, 76, 77)
  const vmag = field(line, 103, 107)
  // Entries without J2000 positions are novae or non-stellar objects removed from the catalogue.
  if (!raH || !vmag) continue
  const ra = (Number(raH) + Number(field(line, 78, 79)) / 60 + Number(field(line, 80, 83)) / 3600) * 15
  const sign = field(line, 84, 84) === '-' ? -1 : 1
  const dec = sign * (Number(field(line, 85, 86)) + Number(field(line, 87, 88)) / 60 + Number(field(line, 89, 90)) / 3600)
  const bvText = field(line, 110, 114)
  const bv = bvText ? Number(bvText) : 0.6
  if (![ra, dec, Number(vmag), bv].every(Number.isFinite)) continue
  stars.push([+ra.toFixed(3), +dec.toFixed(3), +Number(vmag).toFixed(2), +bv.toFixed(2)])
}

await mkdir(path.dirname(output), { recursive: true })
await writeFile(
  output,
  JSON.stringify({
    source: 'Yale Bright Star Catalogue, 5th revised edition (Hoffleit & Warren 1991), CDS VizieR V/50',
    columns: ['raDeg', 'decDeg', 'vmag', 'bv'],
    stars,
  }),
)
console.log(`${stars.length} stars -> ${path.relative(root, output)}`)
