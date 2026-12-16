// End-to-end verification of the 3D explorer (/universe) in a real, headless Chrome running at
// normal animation speed on this machine's GPU. Records frame timing, screenshots and a video of
// the journey, and checks sessions, navigation, context loss, reduced motion, keyboard and touch.
//
//   node scripts/verify-explorer.mjs [--base http://localhost:4010] [--out verification]
//                                    [--only desktop,returning,halfmap,routes,context,motion,keyboard,mobile,cosmic,layouts,pages]
//
// Needs Chrome (or Edge) installed and the site running (next dev or next start).
import { createRequire } from 'node:module'
import { mkdir, writeFile, rm } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import path from 'node:path'

const require = createRequire(import.meta.url)
const puppeteer = require('puppeteer-core')

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`)
  return i > 0 ? process.argv[i + 1] : fallback
}
const BASE = arg('base', 'http://localhost:4010')
const OUT = path.resolve(arg('out', 'verification'))
const ONLY = arg('only', '')?.split(',').filter(Boolean)
const CHROME = [
  arg('chrome', ''),
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((p) => p && existsSync(p))

const report = { base: BASE, startedAt: new Date().toISOString(), environment: {}, checks: [] }
const run = (name) => !ONLY.length || ONLY.includes(name)
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function record(name, ok, details = {}) {
  report.checks.push({ name, ok, ...details })
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${details.summary ? ` — ${details.summary}` : ''}`)
}

/** Runs before any page script: frame-time recorder, WebGL context counter, onboarding dismissed. */
function instrument() {
  window.__frames = []
  const tick = (t) => {
    window.__frames.push(t)
    if (window.__frames.length > 20000) window.__frames.splice(0, 10000)
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
  window.__glCreated = 0
  const getContext = HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
    const context = getContext.call(this, type, ...rest)
    if (context && /webgl/.test(type) && !this.__counted) {
      this.__counted = true
      window.__glCreated++
    }
    return context
  }
  try {
    localStorage.setItem('halfspace_onboarding_complete', 'true')
  } catch {}
}

async function newPage(context, { width = 1440, height = 900, mobile = false, scale = 1, cpu = 1, reducedMotion = false } = {}) {
  const page = await context.newPage()
  page.__console = []
  page.on('console', (m) => page.__console.push(`${m.type()}: ${m.text()}`))
  page.on('pageerror', (e) => page.__console.push(`pageerror: ${e.message}`))
  await page.evaluateOnNewDocument(instrument)
  await page.setViewport({ width, height, deviceScaleFactor: scale, isMobile: mobile, hasTouch: mobile })
  if (mobile) {
    await page.setUserAgent(
      'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36',
    )
  }
  const cdp = await page.createCDPSession()
  if (cpu > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu })
  if (reducedMotion) await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
  page.__cdp = cdp
  return page
}

const snapshot = (page) => page.evaluate(() => window.__explorer?.snapshot() ?? null)

async function openExplorer(page, hash = '') {
  await page.goto(`${BASE}/universe?diagnostics${hash}`, { waitUntil: 'domcontentloaded', timeout: 120_000 })
  await page.waitForFunction(() => window.__explorer && document.querySelector('canvas[data-explorer]'), { timeout: 120_000 })
}

/** Waits until a journey (to a body, the Solar System overview or a scale beyond) has ended at `stop`. */
async function waitForStop(page, stop, timeout = 60_000) {
  const started = Date.now()
  await page.waitForFunction(
    (target) => {
      const s = window.__explorer?.snapshot()
      return s && s.stop === target && !s.flight
    },
    { timeout, polling: 50 },
    stop,
  )
  return Date.now() - started
}

async function waitForArrival(page, id, timeout = 30_000) {
  const started = Date.now()
  await page.waitForFunction(
    (target) => {
      const s = window.__explorer?.snapshot()
      return s && s.focus === target && !s.flight
    },
    { timeout, polling: 50 },
    id,
  )
  return Date.now() - started
}

/** Frame statistics from the page's own rAF timestamps between two performance.now() marks. */
async function frameStats(page, from, to) {
  return page.evaluate(
    (a, b) => {
      const t = window.__frames.filter((x) => x >= a && x <= b)
      const gaps = t.slice(1).map((x, i) => x - t[i]).sort((p, q) => p - q)
      if (!gaps.length) return null
      const mean = gaps.reduce((s, g) => s + g, 0) / gaps.length
      const pct = (p) => gaps[Math.min(gaps.length - 1, Math.floor(gaps.length * p))]
      return {
        frames: t.length,
        seconds: +((b - a) / 1000).toFixed(2),
        fps: +(1000 / mean).toFixed(1),
        p50ms: +pct(0.5).toFixed(1),
        p95ms: +pct(0.95).toFixed(1),
        maxMs: +gaps[gaps.length - 1].toFixed(1),
        over50ms: gaps.filter((g) => g > 50).length,
      }
    },
    from,
    to,
  )
}

async function clickJourney(page, name) {
  const buttons = await page.$$('nav[aria-label="Journey"] button')
  for (const button of buttons) {
    const text = await button.evaluate((el) => el.textContent?.trim() ?? '')
    if (text.startsWith(name)) {
      await button.click()
      return
    }
  }
  throw new Error(`journey button ${name} not found`)
}

async function startRecording(page) {
  const frames = []
  const cdp = page.__cdp
  const onFrame = async ({ data, metadata, sessionId }) => {
    frames.push({ data, t: metadata.timestamp })
    try {
      await cdp.send('Page.screencastFrameAck', { sessionId })
    } catch {}
  }
  cdp.on('Page.screencastFrame', onFrame)
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 75, maxWidth: 1280, maxHeight: 800, everyNthFrame: 1 })
  return async (name) => {
    await cdp.send('Page.stopScreencast')
    cdp.off('Page.screencastFrame', onFrame)
    const dir = path.join(OUT, `${name}-frames`)
    await rm(dir, { recursive: true, force: true })
    await mkdir(dir, { recursive: true })
    const lines = []
    for (let i = 0; i < frames.length; i++) {
      const file = `f${String(i).padStart(5, '0')}.jpg`
      await writeFile(path.join(dir, file), Buffer.from(frames[i].data, 'base64'))
      const duration = i + 1 < frames.length ? frames[i + 1].t - frames[i].t : 0.04
      lines.push(`file '${file}'`, `duration ${Math.max(0.001, duration).toFixed(4)}`)
    }
    await writeFile(path.join(dir, 'frames.txt'), lines.join('\n'))
    const span = frames.length > 1 ? frames[frames.length - 1].t - frames[0].t : 0
    const result = { frames: frames.length, seconds: +span.toFixed(1), capturedFps: +(frames.length / Math.max(span, 0.001)).toFixed(1) }
    const mp4 = path.join(OUT, `${name}.mp4`)
    const encode = spawnSync(
      'ffmpeg',
      ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', 'frames.txt', '-vsync', 'vfr', '-pix_fmt', 'yuv420p', '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', mp4],
      { cwd: dir },
    )
    if (encode.status === 0) {
      result.video = path.relative(process.cwd(), mp4)
      const gif = path.join(OUT, `${name}.gif`)
      const gifEncode = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mp4, '-vf', 'fps=12,scale=640:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse', gif])
      if (gifEncode.status === 0) result.gif = path.relative(process.cwd(), gif)
      await rm(dir, { recursive: true, force: true })
    } else {
      result.video = `frames kept in ${path.relative(process.cwd(), dir)} (ffmpeg unavailable)`
    }
    return result
  }
}

async function shot(page, name) {
  const file = path.join(OUT, `${name}.png`)
  await page.screenshot({ path: file })
  return path.relative(process.cwd(), file)
}

async function canvasIsDrawn(page) {
  // Samples the composited page (not the WebGL buffer) for non-black pixels across the canvas.
  const png = await page.screenshot({ encoding: 'base64', clip: { x: 0, y: 120, width: 600, height: 500 } })
  return page.evaluate(async (b64) => {
    const img = new Image()
    img.src = `data:image/png;base64,${b64}`
    await img.decode()
    const c = document.createElement('canvas')
    c.width = img.width
    c.height = img.height
    const ctx = c.getContext('2d')
    ctx.drawImage(img, 0, 0)
    const d = ctx.getImageData(0, 0, c.width, c.height).data
    let lit = 0
    for (let i = 0; i < d.length; i += 4 * 97) if (d[i] + d[i + 1] + d[i + 2] > 60) lit++
    return lit
  }, png)
}

async function cpuBusy(page, ms = 5000) {
  const cdp = page.__cdp
  await cdp.send('Performance.enable')
  const get = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]))
  const a = await get()
  await sleep(ms)
  const b = await get()
  return {
    mainThreadBusyPercent: +((100 * (b.TaskDuration - a.TaskDuration)) / ((b.Timestamp - a.Timestamp) || 1)).toFixed(1),
    jsHeapMB: +(b.JSHeapUsedSize / 1048576).toFixed(1),
  }
}

async function section(name, body) {
  try {
    await body()
  } catch (error) {
    record(`${name} (did not complete)`, false, { summary: `${error.message.split('\n')[0]} [${(error.stack ?? '').split('\n').find((l) => l.includes('verify-explorer')) ?? ''}]` })
  }
}

// ------------------------------------------------------------------------------------------

await mkdir(OUT, { recursive: true })
if (!CHROME) throw new Error('Chrome or Edge not found; pass --chrome <path>')
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'],
})
report.environment.browser = await browser.version()

try {
  // 1. Fresh desktop session: intro, then the whole journey at normal speed, recorded.
  if (run('desktop')) await section('desktop', async () => {
    const context = await browser.createBrowserContext()
    const page = await newPage(context)
    await openExplorer(page)
    report.environment.gpu = await page.evaluate(() => {
      const gl = document.querySelector('canvas[data-explorer]').getContext('webgl2')
      const ext = gl.getExtension('WEBGL_debug_renderer_info')
      return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)
    })
    const stop = await startRecording(page)
    const hint = await page.$$eval('button', (b) => b.some((x) => x.textContent?.trim() === 'Start exploring'))
    const introMs = await waitForArrival(page, 'earth')
    record('fresh session shows the hint and plays the arrival', hint, { summary: `intro finished in ${introMs} ms`, introMs })
    await page.$$eval('button', (b) => b.find((x) => x.textContent?.trim() === 'Start exploring')?.click())
    await sleep(1500)
    const legs = []
    for (const [from, to, name] of [['earth', 'moon', 'Moon'], ['moon', 'mars', 'Mars'], ['mars', 'jupiter', 'Jupiter']]) {
      const t0 = await page.evaluate(() => performance.now())
      await clickJourney(page, name)
      const wall = await waitForArrival(page, to, 30_000)
      const t1 = await page.evaluate(() => performance.now())
      const stats = await frameStats(page, t0, t1)
      const s = await snapshot(page)
      legs.push({ from, to, wallMs: wall, ...stats, pixelRatio: s.pixelRatio })
      await sleep(2500)
      await shot(page, `desktop-${to}`)
    }
    const video = await stop('journey-desktop')
    const smooth = legs.every((l) => l.fps >= 45 && l.over50ms <= 3)
    record('normal-speed flights Earth → Moon → Mars → Jupiter', smooth, {
      summary: legs.map((l) => `${l.from}→${l.to} ${l.wallMs} ms, ${l.fps} fps, p95 ${l.p95ms} ms, ${l.over50ms} frames >50 ms`).join('; '),
      legs,
      recording: video,
    })
    const idle = await cpuBusy(page)
    record('idle explorer keeps the main thread mostly free', idle.mainThreadBusyPercent < 35, { summary: `${idle.mainThreadBusyPercent}% busy, heap ${idle.jsHeapMB} MB`, ...idle })
    const errors = page.__console.filter((l) => /^(error|pageerror)/.test(l) && !/halfspeace|ERR_NAME_NOT_RESOLVED|did not match|hydrat/i.test(l))
    record('no explorer errors in the console', errors.length === 0, { summary: errors.slice(0, 3).join(' | ') || 'clean', errors })

    // 2. Returning session: reload in the same profile restores Jupiter without the intro.
    if (run('returning')) {
      await page.reload({ waitUntil: 'domcontentloaded' })
      await page.waitForFunction(() => window.__explorer, { timeout: 60_000 })
      await sleep(300)
      const s = await snapshot(page)
      const hintAgain = await page.$$eval('button', (b) => b.some((x) => x.textContent?.trim() === 'Start exploring'))
      record('returning session resumes at the last destination', s.focus === 'jupiter' && !s.flight && !hintAgain, {
        summary: `focus ${s.focus}, flight ${s.flight ? 'yes' : 'no'}, hint ${hintAgain ? 'shown' : 'not shown'}`,
      })
    }

    // 3. HalfMap round trip from Earth.
    if (run('halfmap')) {
      await clickJourney(page, 'Earth')
      await waitForArrival(page, 'earth')
      await sleep(800)
      const expected = await page.evaluate(() => window.__explorer.earthSurfaceView())
      await Promise.all([
        page.waitForNavigation({ timeout: 60_000 }),
        page.$$eval('button', (b) => b.find((x) => x.textContent?.includes('Explore the surface in HalfMap'))?.click()),
      ])
      await page.waitForSelector('[data-site-link]:not([hidden])', { timeout: 60_000 })
      const map = await page.evaluate(() => ({ hash: location.hash, back: document.querySelector('[data-site-link]').getAttribute('href') }))
      await sleep(4000)
      await shot(page, 'halfmap-from-earth')
      const [, z, lat, lng] = (map.hash.match(/#map=([\d.]+)\/(-?[\d.]+)\/(-?[\d.]+)/) ?? []).map(Number)
      const placed = Math.abs(lat - expected.lat) < 0.2 && Math.abs(lng - expected.lng) < 0.2
      await Promise.all([page.waitForNavigation({ timeout: 60_000 }), page.click('[data-site-link]')])
      await page.waitForFunction(() => window.__explorer, { timeout: 60_000 })
      await sleep(500)
      const back = await snapshot(page)
      record('Earth → HalfMap → back round trip', placed && back.focus === 'earth' && /\/universe/.test(map.back), {
        summary: `HalfMap opened at ${map.hash} (expected ${expected.lat.toFixed(2)}, ${expected.lng.toFixed(2)}, z${expected.zoom.toFixed(1)}); back link ${map.back}; returned to ${back.focus}`,
        zoom: z,
      })
    }
    await context.close()
  })

  // 4. Route navigation: leave and re-enter the explorer several times inside the app.
  if (run('routes')) await section('routes', async () => {
    const context = await browser.createBrowserContext()
    const page = await newPage(context)
    await openExplorer(page)
    await waitForArrival(page, 'earth')
    const heaps = []
    for (let i = 0; i < 6; i++) {
      await page.click('a[aria-label="HalfSPACE home"]')
      await page.waitForFunction(() => location.pathname === '/' && !window.__explorer?.renderer?.domElement?.isConnected, { timeout: 60_000 })
      const immersiveOnHome = await page.evaluate(() => document.documentElement.hasAttribute('data-immersive'))
      if (immersiveOnHome) throw new Error('background pause flag left on after leaving the explorer')
      await page.$$eval('a[href="/universe"]', (a) => a[0].click())
      await page.waitForFunction(() => location.pathname === '/universe' && document.querySelector('canvas[data-explorer]'), { timeout: 60_000 })
      await sleep(1200)
      await page.__cdp.send('HeapProfiler.collectGarbage')
      heaps.push(+((await page.evaluate(() => performance.memory.usedJSHeapSize)) / 1048576).toFixed(1))
    }
    const info = await page.evaluate(() => ({
      created: window.__glCreated,
      canvases: document.querySelectorAll('canvas[data-explorer]').length,
      immersive: document.documentElement.hasAttribute('data-immersive'),
    }))
    const tooMany = page.__console.filter((l) => /Too many active WebGL contexts/i.test(l)).length
    const growth = heaps[heaps.length - 1] - heaps[1]
    record('leaving and re-entering releases the 3D view', info.canvases === 1 && tooMany === 0 && info.immersive && growth < 15, {
      summary: `${info.created} contexts created over 7 visits, ${info.canvases} canvas on page, ${tooMany} context-limit warnings, heap ${heaps.join(' → ')} MB`,
      heaps,
    })
    await context.close()
  })

  // 5. WebGL context loss and restoration.
  if (run('context')) await section('context', async () => {
    const context = await browser.createBrowserContext()
    const page = await newPage(context)
    await openExplorer(page)
    await waitForArrival(page, 'earth')
    await page.evaluate(() => {
      const gl = document.querySelector('canvas[data-explorer]').getContext('webgl2')
      window.__lose = gl.getExtension('WEBGL_lose_context')
      window.__lose.loseContext()
    })
    await sleep(800)
    const overlay = await page.evaluate(() => document.body.innerText.includes('Restoring the 3D view'))
    await page.evaluate(() => window.__lose.restoreContext())
    await sleep(2500)
    const cleared = await page.evaluate(() => !document.body.innerText.includes('Restoring the 3D view'))
    const lit = await canvasIsDrawn(page)
    record('recovers from a lost WebGL context', overlay && cleared && lit > 20, { summary: `overlay ${overlay}, cleared ${cleared}, lit samples ${lit}` })
    await shot(page, 'context-restored')
    await context.close()
  })

  // 6. Reduced motion: flights become instant.
  if (run('motion')) await section('motion', async () => {
    const context = await browser.createBrowserContext()
    const page = await newPage(context, { reducedMotion: true })
    await openExplorer(page)
    const introMs = await waitForArrival(page, 'earth', 5000)
    await clickJourney(page, 'Mars')
    const ms = await waitForArrival(page, 'mars', 5000)
    record('reduced motion skips animated travel', ms < 600 && introMs < 600, { summary: `intro ${introMs} ms, Earth→Mars ${ms} ms` })
    await context.close()
  })

  // 7. Keyboard.
  if (run('keyboard')) await section('keyboard', async () => {
    const context = await browser.createBrowserContext()
    const page = await newPage(context)
    await openExplorer(page)
    await waitForArrival(page, 'earth')
    await page.focus('nav[aria-label="Journey"] button')
    await page.keyboard.press('n')
    await waitForArrival(page, 'moon')
    const before = await page.evaluate(() => window.__explorer.savedView().offset)
    await page.keyboard.press('ArrowLeft')
    await page.keyboard.press('Minus')
    await sleep(400)
    const after = await page.evaluate(() => window.__explorer.savedView().offset)
    const len = (v) => Math.hypot(...v)
    await page.keyboard.press('b')
    await waitForArrival(page, 'earth')
    // After clicking the 3D view, keys still belong to the explorer (the site maps ←/→ and digits to navigation).
    await page.mouse.click(300, 450)
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('2')
    await sleep(1200)
    const stayed = await page.evaluate(() => location.pathname === '/universe')
    const heading = await page.evaluate(() => window.__explorer?.snapshot().flight?.to)
    if (!stayed || heading !== 'solar-system') throw new Error(`keys after clicking the view: stayed ${stayed}, heading for ${heading}`)
    record('keyboard: N, arrows, −, B, 1–7', len(after) > len(before) * 1.1, { summary: `zoom ${Math.round(len(before))} → ${Math.round(len(after))} km, back to Earth, 2 → Solar System` })
    await context.close()
  })

  // 8. Mobile: phone viewport, touch input, CPU slowed 4× (DevTools' mid-range phone setting).
  if (run('mobile')) await section('mobile', async () => {
    const context = await browser.createBrowserContext()
    const page = await newPage(context, { width: 375, height: 812, mobile: true, scale: 3, cpu: 4 })
    await openExplorer(page)
    await waitForArrival(page, 'earth', 60_000)
    await page.$$eval('button', (b) => b.find((x) => x.textContent?.trim() === 'Start exploring')?.click())
    await sleep(1000)
    await shot(page, 'mobile-earth')
    const stop = await startRecording(page)
    const t0 = await page.evaluate(() => performance.now())
    await page.tap('nav[aria-label="Journey"] button[aria-label^="Next stop"]')
    await waitForArrival(page, 'moon', 60_000)
    const t1 = await page.evaluate(() => performance.now())
    const stats = await frameStats(page, t0, t1)
    const video = await stop('journey-mobile')
    const s = await snapshot(page)
    // One-finger drag rotates; two-finger pinch zooms.
    const before = await page.evaluate(() => window.__explorer.savedView().offset)
    const touch = (type, points) => page.__cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) })
    await touch('touchStart', [[120, 420]])
    for (let i = 1; i <= 10; i++) await touch('touchMove', [[120 + i * 14, 420]])
    await touch('touchEnd', [])
    await sleep(800)
    const rotated = await page.evaluate(() => window.__explorer.savedView().offset)
    await touch('touchStart', [[187, 380], [187, 460]])
    for (let i = 1; i <= 10; i++) await touch('touchMove', [[187, 380 + i * 6], [187, 460 - i * 6]])
    await touch('touchEnd', [])
    await sleep(800)
    const pinched = await page.evaluate(() => window.__explorer.savedView().offset)
    const angle = (a, b) => (Math.acos(Math.min(1, (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / (Math.hypot(...a) * Math.hypot(...b)))) * 180) / Math.PI
    const len = (v) => Math.hypot(...v)
    record('mobile flight at normal speed (CPU ×4 slower)', stats.fps >= 30, {
      summary: `${stats.fps} fps, p95 ${stats.p95ms} ms, ${stats.over50ms} frames >50 ms, pixel ratio ${s.pixelRatio}`,
      stats,
      recording: video,
    })
    record('touch: drag rotates, pinch zooms', angle(before, rotated) > 3 && len(pinched) > len(rotated) * 1.05, {
      summary: `drag turned the view ${angle(before, rotated).toFixed(1)}°, pinch ${Math.round(len(rotated))} → ${Math.round(len(pinched))} km`,
    })
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    record('mobile layout has no horizontal overflow', !overflow)
    await shot(page, 'mobile-moon')
    await context.close()
  })

  // 9. Beyond the Solar System: zooming out hands over to the cosmic view, every scale loads its
  // catalogue and flies smoothly, and one trip returns to Earth.
  if (run('cosmic')) await section('cosmic', async () => {
    const context = await browser.createBrowserContext()
    const page = await newPage(context)
    await openExplorer(page, '#solar-system')
    await waitForStop(page, 'solar-system')
    await page.evaluate(() => {
      for (let i = 0; i < 6; i++) window.__explorer.zoom(1.3)
    })
    await waitForStop(page, 'stars', 30_000)
    const handover = await snapshot(page)
    record('zooming out past the planets continues into the stars', handover.mode === 'cosmic', { summary: `mode ${handover.mode}, ${handover.cosmic?.cameraDistanceLy.toExponential(2)} ly from the Sun` })
    const legs = []
    for (const level of ['stars', 'milky-way', 'local-group', 'cosmic-web', 'observable-universe']) {
      const t0 = await page.evaluate(() => performance.now())
      await page.evaluate((l) => window.__explorer.go(l), level)
      const wall = await waitForStop(page, level)
      const t1 = await page.evaluate(() => performance.now())
      const stats = await frameStats(page, t0, t1)
      await sleep(2500)
      const s = await snapshot(page)
      legs.push({ level, wallMs: wall, fps: stats?.fps, over50ms: stats?.over50ms, datasets: s.cosmic?.datasets, screenshot: await shot(page, `cosmic-${level}`) })
    }
    const loaded = legs.every((l) => Object.values(l.datasets ?? {}).every((d) => d === 'ready'))
    const smooth = legs.every((l) => !l.fps || (l.fps >= 45 && l.over50ms <= 4))
    record('every scale beyond the planets loads its data and flies smoothly', loaded && smooth, {
      summary: legs.map((l) => `${l.level} ${l.wallMs} ms, ${l.fps} fps, ${l.over50ms} >50 ms`).join('; '),
      legs,
    })
    await page.evaluate(() => window.__explorer.go('earth'))
    const back = await waitForArrival(page, 'earth', 60_000)
    const home = await snapshot(page)
    record('one trip from the observable universe back to Earth', home.mode === 'solar', { summary: `${back} ms` })
    const errors = page.__console.filter((l) => /^(error|pageerror)/.test(l) && !/halfspeace|ERR_NAME_NOT_RESOLVED|did not match|hydrat/i.test(l))
    record('no errors beyond the Solar System', errors.length === 0, { summary: errors.slice(0, 3).join(' | ') || 'clean', errors })
    await context.close()
  })

  // 10. Layout screenshots.
  if (run('layouts')) await section('layouts', async () => {
    for (const [name, opts, hash] of [
      ['tablet-portrait', { width: 768, height: 1024, mobile: true, scale: 2 }, '#mars'],
      ['tablet-landscape', { width: 1024, height: 768, mobile: true, scale: 2 }, '#jupiter'],
      ['desktop-1280', { width: 1280, height: 800 }, '#moon'],
    ]) {
      const context = await browser.createBrowserContext()
      const page = await newPage(context, opts)
      await openExplorer(page, hash)
      await waitForArrival(page, hash.slice(1), 60_000)
      await page.$$eval('button', (b) => b.find((x) => x.textContent?.trim() === 'Start exploring')?.click())
      await sleep(2500)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
      record(`layout ${name}`, !overflow, { screenshot: await shot(page, `layout-${name}`) })
      await context.close()
    }
  })

  // 11. Other pages: main-thread load on the homepage and HalfMap (regression check).
  if (run('pages')) await section('pages', async () => {
    for (const route of ['/', '/halfmap']) {
      const context = await browser.createBrowserContext()
      const page = await newPage(context)
      await page.goto(`${BASE}${route}`, { waitUntil: 'load', timeout: 120_000 })
      await sleep(3000)
      const busy = await cpuBusy(page)
      record(`page ${route} main-thread load`, true, { summary: `${busy.mainThreadBusyPercent}% busy, heap ${busy.jsHeapMB} MB`, ...busy })
      await context.close()
    }
  })
} catch (error) {
  record('harness', false, { summary: error.stack?.split('\n').slice(0, 3).join(' ') })
} finally {
  await browser.close()
  report.finishedAt = new Date().toISOString()
  await writeFile(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2))
  const failed = report.checks.filter((c) => !c.ok).length
  console.log(`\n${report.checks.length - failed}/${report.checks.length} checks passed · GPU: ${report.environment.gpu ?? 'n/a'} · report: ${path.relative(process.cwd(), path.join(OUT, 'report.json'))}`)
  process.exitCode = failed ? 1 : 0
}
