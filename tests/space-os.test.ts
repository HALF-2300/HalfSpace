import assert from 'node:assert/strict'
import test from 'node:test'
import { AU_KM, CENTRAL_BODIES, computeOrbit } from '../lib/space/os/orbit.ts'
import { cosmology, timeDilation } from '../lib/space/os/cosmology.ts'
import * as os from '../app/space/os/engine/model.ts'

const near = (value: number, expected: number, relative: number) =>
  assert.ok(Math.abs(value - expected) <= Math.abs(expected) * relative, `${value} is not within ${relative * 100}% of ${expected}`)
const known = (id: string) => ['a', 'b', 'c'].includes(id)
const view = { width: 1280, height: 800 }
const size = { w: 700, h: 500 }
const good = { title: 'T', columns: [{ name: 'x', unit: 'km' }, { name: 'y' }], rows: [[1, 2], [3, 4]] }

test('orbits: Earth takes a year, the ISS about 92 minutes, a geostationary satellite one sidereal day', () => {
  near(computeOrbit('sun', AU_KM, 29.7847).periodS! / 86400, 365.26, 0.001)
  const iss = 6378.137 + 415
  near(computeOrbit('earth', iss, Math.sqrt(398600.4418 / iss)).periodS! / 60, 92.8, 0.005)
  near(computeOrbit('earth', 42164.17, 3.07466).periodS!, 86164.1, 0.001)
})

test("orbits: Halley's comet from its perihelion speed", () => {
  const halley = computeOrbit('sun', 0.5859 * AU_KM, 54.58)
  near(halley.eccentricity, 0.967, 0.003)
  assert.equal(halley.shape, 'elliptical')
  near(halley.periodS! / 31557600, 75.3, 0.06)
})

test('orbits: every sampled point conserves angular momentum and closed orbits close', () => {
  for (const [body, r, v] of [['sun', AU_KM, 20], ['sun', AU_KM, 35], ['sun', AU_KM, 60], ['earth', 10000, 7]] as const) {
    const orbit = computeOrbit(body, r, v)
    const { points } = orbit
    for (let i = 1; i < points.length; i++) {
      assert.ok(points[i].t > points[i - 1].t, 'time moves forward')
      near(Math.hypot(points[i].x, points[i].y), points[i].r, 1e-6)
    }
    const i = 40
    const [p, a, b] = [points[i], points[i - 1], points[i + 1]]
    near(Math.hypot(b.x - a.x, b.y - a.y) / (b.t - a.t), p.v, 0.01)
    if (orbit.periodS) near(points[points.length - 1].t, orbit.periodS, 1e-9)
  }
})

test('orbits: escape, impact and invalid input', () => {
  const r = 7000
  const escape = Math.sqrt((2 * CENTRAL_BODIES.earth.mu) / r)
  assert.equal(computeOrbit('earth', r, escape * 1.01).shape, 'hyperbolic')
  assert.equal(computeOrbit('earth', r, escape * 0.99).shape, 'elliptical')
  assert.equal(computeOrbit('earth', r, escape).shape, 'parabolic')
  const fall = computeOrbit('earth', r, 3)
  assert.ok(fall.impact)
  near(fall.points[fall.points.length - 1].r, 6378.137, 1e-6)
  for (const bad of [0, 6378, -1, NaN, Infinity]) assert.throws(() => computeOrbit('earth', bad, 7), RangeError)
  for (const bad of [0, -1, NaN, 3e5]) assert.throws(() => computeOrbit('earth', r, bad), RangeError)
})

test('cosmology matches reference values (flat, H0 = 70, matter 0.3)', () => {
  near(cosmology(0.1, 70, 0.3).comovingMpc, 418.45, 0.001)
  near(cosmology(1, 70, 0.3).comovingMpc, 3303.8, 0.001)
  near(cosmology(1, 70, 0.3).luminosityMpc, 6607.7, 0.001)
  near(cosmology(1, 70, 0.3).lookbackGyr, 7.715, 0.002)
  near(cosmology(0, 70, 0.3).ageNowGyr, 13.467, 0.001)
  assert.equal(cosmology(0, 70, 0.3).comovingMpc, 0)
  near(cosmology(0.001, 70, 0.3).linearMpc, cosmology(0.001, 70, 0.3).comovingMpc, 0.001)
  assert.ok(cosmology(10, 70, 0.3).linearMpc > 4 * cosmology(10, 70, 0.3).comovingMpc, 'the old shortcut is far off')
  for (const z of [-1, 21, NaN]) assert.throws(() => cosmology(z, 70, 0.3), RangeError)
  near(timeDilation(0.8, 3).years, 5, 1e-12)
  assert.throws(() => timeDilation(1, 1), RangeError)
})

test('shared data: only clean number tables pass', () => {
  assert.deepEqual(os.parseDataset(good), good)
  for (const bad of [
    null, 'x', [], {}, { ...good, title: '' }, { ...good, columns: [] }, { ...good, rows: [] },
    { ...good, rows: [[1]] }, { ...good, rows: [[1, NaN]] }, { ...good, rows: [[1, '2']] }, { ...good, columns: [{ name: 5 }, { name: 'y' }] },
    { ...good, rows: Array.from({ length: os.LIMITS.rows + 1 }, () => [1, 2]) },
  ]) assert.equal(os.parseDataset(bad), null)
  const extra = os.parseDataset({ ...good, html: '<script>', from: 'fake' })
  assert.deepEqual(Object.keys(extra!).sort(), ['columns', 'rows', 'title'])
  assert.equal(os.datasetToCsv({ ...good, columns: [{ name: '=cmd' }, { name: 'a"b' }] }).split('\r\n')[0], `"'=cmd","a""b"`)
})

test('windows: one per app, focus, minimise, close', () => {
  let p = os.newProject('P')
  p = os.openApp(p, 'a', size, view)
  p = os.openApp(p, 'b', size, view)
  const [a, b] = p.windows
  assert.equal(p.activeWindowId, b.id)
  p = os.openApp(p, 'a', size, view)
  assert.equal(p.windows.length, 2)
  assert.equal(p.activeWindowId, a.id)
  assert.deepEqual(p.windows.map((w) => w.id), [a.id, b.id], 'order is stable, so embedded apps are not reloaded')
  p = os.minimizeWindow(p, a.id)
  assert.equal(p.activeWindowId, b.id)
  p = os.focusWindow(p, a.id)
  assert.equal(p.windows[0].minimized, false)
  p = os.closeWindow(p, a.id)
  assert.equal(p.activeWindowId, b.id)
  const rect = os.clampRect({ x: 9999, y: -500, w: 5000, h: 5000 }, view)
  assert.ok(rect.x < view.width && rect.y >= 0 && rect.w <= view.width && rect.h <= view.height)
})

test('projects: saving, restoring and damaged storage', () => {
  let store = os.defaultStore(false)
  store = os.updateProject(store, (p) => os.openApp(p, 'a', size, view))
  store = os.setAppState(store, store.currentId, 'a', { n: 1 })
  assert.deepEqual(os.parseStore(JSON.stringify(store), known), store)
  assert.equal(os.setAppState(store, store.currentId, 'a', 'x'.repeat(os.LIMITS.appStateBytes + 1)), store)
  store = os.addProject(store, os.newProject('Second'))
  assert.equal(os.currentProject(store).name, 'Second')
  store = os.deleteProject(store, store.currentId)
  assert.deepEqual(os.currentProject(store).appState, { a: { n: 1 } })
  assert.equal(os.deleteProject(store, store.currentId).projects.length, 1, 'there is always a project')
  for (const raw of [null, '', 'bad', '{}', '[]', '{"version":2,"projects":[]}', '{"version":2,"projects":[null]}']) assert.equal(os.parseStore(raw, known), null)
  const odd = os.parseProject({ windows: [{ id: '1', appId: 'removed', rect: { x: 0, y: 0, w: 1, h: 1 } }, 5], appState: { removed: 1, a: 2 } }, known)!
  assert.deepEqual([odd.windows, odd.appState], [[], { a: 2 }])
})

test('projects: windows from the first version are kept', () => {
  const old = { uiMode: 'tabs', perfMode: 'low', windows: [{ id: '1', appId: 'a', title: 'A', icon: 'i', rect: { x: 1, y: 60, w: 600, h: 400 }, z: 3 }] }
  const store = os.migrateOldSession(JSON.stringify(old), known)!
  assert.equal(store.uiMode, 'tabs')
  assert.equal(os.currentProject(store).windows[0].appId, 'a')
})
