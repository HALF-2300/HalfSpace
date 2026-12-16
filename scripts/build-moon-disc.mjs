// Draws the Moon's near side, as seen from Earth with north up, from the explorer's map of the Moon
// (NASA Lunar Reconnaissance Orbiter). Output: public/images/moon-near-side.jpg
//   node scripts/build-moon-disc.mjs
import sharp from 'sharp'

const [COLS, ROWS, TILE, SIZE] = [8, 4, 256, 640]
const tiles = []
for (let row = 0; row < ROWS; row++) for (let col = 0; col < COLS; col++) tiles.push({ input: `public/textures/moon/tiles/${row}-${col}.jpg`, left: col * TILE, top: row * TILE })
const [W, H] = [COLS * TILE, ROWS * TILE]
const { data } = await sharp({ create: { width: W, height: H, channels: 3, background: '#000' } }).composite(tiles).removeAlpha().raw().toBuffer({ resolveWithObject: true })

const out = Buffer.alloc(SIZE * SIZE * 3)
const at = (x, y, c) => data[(Math.min(H - 1, y) * W + ((x + W) % W)) * 3 + c]
for (let j = 0; j < SIZE; j++) {
  for (let i = 0; i < SIZE; i++) {
    const [x, y] = [((i + 0.5) / SIZE) * 2 - 1, 1 - ((j + 0.5) / SIZE) * 2]
    const r2 = x * x + y * y
    if (r2 >= 1) continue
    const u = (0.5 + Math.atan2(x, Math.sqrt(1 - r2)) / (2 * Math.PI)) * W - 0.5
    const v = (0.5 - Math.asin(y) / Math.PI) * H - 0.5
    const [x0, y0] = [Math.floor(u), Math.max(0, Math.floor(v))]
    const [fx, fy] = [u - x0, Math.max(0, v - y0)]
    for (let c = 0; c < 3; c++) {
      out[(j * SIZE + i) * 3 + c] = (at(x0, y0, c) * (1 - fx) + at(x0 + 1, y0, c) * fx) * (1 - fy) + (at(x0, y0 + 1, c) * (1 - fx) + at(x0 + 1, y0 + 1, c) * fx) * fy
    }
  }
}
await sharp(out, { raw: { width: SIZE, height: SIZE, channels: 3 } }).jpeg({ quality: 82, mozjpeg: true }).toFile('public/images/moon-near-side.jpg')
