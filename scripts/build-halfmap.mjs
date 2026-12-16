// Builds HalfMap (its own Vite app and git repository) into public/halfmap, so the HalfSpace
// server serves it at /halfmap (see the rewrite in next.config.js).
//
//   npm run build:halfmap                 # from ../HalfMap (next to this project) if present,
//                                         # else from HalfMap/HalfMap inside it
//   HALFMAP_SRC=path/to/HalfMap npm run build:halfmap
//
// It builds HalfMap's latest commit from a clean export, so neither unfinished work in the
// HalfMap repository nor this build touches it, and adds the "Back to HalfSPACE" link from
// scripts/halfmap-integration.patch. HalfMap's own node_modules are used (run `npm install` there).
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, symlinkSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const candidates = [process.env.HALFMAP_SRC, path.resolve(root, '..', 'HalfMap'), path.join(root, 'HalfMap', 'HalfMap')].filter(Boolean)
const source = candidates.find((dir) => existsSync(path.join(dir, 'package.json')) && existsSync(path.join(dir, '.git')))
if (!source) {
  console.error(`HalfMap repository not found (looked in ${candidates.join(', ')}). Set HALFMAP_SRC.`)
  process.exit(1)
}
const viteEntry = path.join(source, 'node_modules', 'vite', 'dist', 'node', 'index.js')
if (!existsSync(viteEntry)) {
  console.error(`HalfMap dependencies are missing. Run \`npm install\` in ${source} first.`)
  process.exit(1)
}

const run = (command, args, cwd) => {
  const result = spawnSync(command, args, { cwd, stdio: 'inherit', shell: process.platform === 'win32', windowsHide: true })
  if (result.status !== 0) process.exit(result.status ?? 1)
}
const read = (command, args, cwd) => spawnSync(command, args, { cwd, encoding: 'utf8', windowsHide: true }).stdout.trim()

const commit = read('git', ['log', '-1', '--format=%h %s'], source)
console.log(`Building HalfMap ${commit}\n  from ${source}`)

const work = mkdtempSync(path.join(os.tmpdir(), 'halfmap-build-'))
try {
  const app = path.join(work, 'app')
  run('git', ['archive', '--format=tar', `--prefix=app/`, '-o', path.join(work, 'halfmap.tar'), 'HEAD'], source)
  run('tar', ['-xf', 'halfmap.tar'], work)
  // HalfMap's installed packages, without copying them.
  symlinkSync(path.join(source, 'node_modules'), path.join(app, 'node_modules'), 'junction')
  run('git', ['apply', '--whitespace=nowarn', path.join(root, 'scripts', 'halfmap-integration.patch')], app)
  run('npm', ['run', 'typecheck'], app)

  const { build } = await import(pathToFileURL(viteEntry).href)
  await build({
    root: app,
    base: '/halfmap/',
    build: { outDir: path.join(root, 'public', 'halfmap'), emptyOutDir: true },
    // An inline (empty) PostCSS config stops Vite from picking up HalfSpace's Tailwind setup;
    // HalfMap has no PostCSS config of its own.
    css: { postcss: {} },
  })
  console.log(`HalfMap ${commit} built into public/halfmap`)
} finally {
  // The junction goes first, so removing the export never reaches HalfMap's node_modules.
  rmSync(path.join(work, 'app', 'node_modules'), { force: true })
  rmSync(work, { recursive: true, force: true })
}
