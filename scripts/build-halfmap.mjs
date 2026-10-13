// Builds HalfMap (HalfMap/HalfMap, its own Vite app with its own tooling) into public/halfmap,
// so the HalfSpace server serves it at /halfmap (see the rewrite in next.config.js).
// Run after changing HalfMap: npm run build:halfmap
import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const halfmap = path.join(root, 'HalfMap', 'HalfMap')
const outDir = path.join(root, 'public', 'halfmap')
const viteEntry = path.join(halfmap, 'node_modules', 'vite', 'dist', 'node', 'index.js')

if (!existsSync(viteEntry)) {
  console.error('HalfMap dependencies are missing. Run `npm install` in HalfMap/HalfMap first.')
  process.exit(1)
}

const typecheck = spawnSync('npm', ['run', 'typecheck'], {
  cwd: halfmap,
  stdio: 'inherit',
  shell: process.platform === 'win32',
})
if (typecheck.status !== 0) process.exit(typecheck.status ?? 1)

const { build } = await import(pathToFileURL(viteEntry).href)
await build({
  root: halfmap,
  base: '/halfmap/',
  build: { outDir, emptyOutDir: true },
  // An inline (empty) PostCSS config stops Vite from picking up HalfSpace's Tailwind setup
  // from the parent folder; HalfMap has no PostCSS config of its own.
  css: { postcss: {} },
})
