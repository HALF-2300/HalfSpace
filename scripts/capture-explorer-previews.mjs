// Renders preview images of the explorer's stops for the homepage (public/images/explorer).
// Needs Chrome and the site running:  node scripts/capture-explorer-previews.mjs [--base http://localhost:4010]
import { createRequire } from 'node:module'
import { existsSync } from 'node:fs'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const require = createRequire(import.meta.url)
const puppeteer = require('puppeteer-core')
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'public', 'images', 'explorer')
const i = process.argv.indexOf('--base')
const BASE = i > 0 ? process.argv[i + 1] : 'http://localhost:4010'
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => existsSync(p))

// [stop, keep labels]
const STOPS = [
  ['earth', false],
  ['saturn', false],
  ['solar-system', true],
  ['stars', true],
  ['milky-way', false],
  ['local-group', true],
  ['cosmic-web', false],
  ['observable-universe', false],
]

await mkdir(outDir, { recursive: true })
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'],
})
const page = await browser.newPage()
await page.evaluateOnNewDocument(() => {
  try {
    localStorage.setItem('halfspace_onboarding_complete', 'true')
    localStorage.setItem('halfspace.universe.hint.v2', '1')
  } catch {}
})
// Narrower than 1024 px, so the details panel starts closed and the view is centred.
await page.setViewport({ width: 1000, height: 634, deviceScaleFactor: 1.2 })
await page.goto(`${BASE}/universe?diagnostics#earth`, { waitUntil: 'domcontentloaded', timeout: 180_000 })
await page.waitForFunction(() => window.__explorer && document.querySelector('canvas[data-explorer]'), { timeout: 180_000 })
// Let the site's page-transition effect finish before the first picture.
await new Promise((r) => setTimeout(r, 6000))
// Only the 3D view (and, where useful, its labels): no panels, controls or site chrome.
await page.addStyleTag({
  content: `nav, header, footer, [data-ux-obstacle], [data-ux-panel], [data-site-widgets], [data-site-hint] { display: none !important; }`,
})

for (const [stop, labels] of STOPS) {
  await page.evaluate((s) => window.__explorer.go(s), stop)
  await page.waitForFunction((s) => {
    const snap = window.__explorer.snapshot()
    return !snap.flight && snap.stop === s
  }, { timeout: 60_000, polling: 100 }, stop)
  await page.evaluate((show) => document.querySelector('.ux-labels')?.setAttribute('style', show ? '' : 'display:none'), labels)
  await new Promise((r) => setTimeout(r, 3000))
  const png = await page.screenshot({ type: 'png' })
  const file = path.join(outDir, `${stop}.jpg`)
  await sharp(png).resize(720, 456, { fit: 'cover' }).jpeg({ quality: 78, mozjpeg: true }).toFile(file)
  console.log('wrote', path.relative(root, file))
}
await browser.close()
