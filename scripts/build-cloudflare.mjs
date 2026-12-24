// Builds the static site for Cloudflare Pages into dist-cloudflare/.
import { spawnSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { TRANSLATED } from '../lib/locale.ts'

if ((process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ?? '').trim()) {
  console.error('Accounts (Clerk) need a server build; unset NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY for the static one.')
  process.exit(1)
}
const index = spawnSync(process.execPath, ['--disable-warning=MODULE_TYPELESS_PACKAGE_JSON', 'scripts/build-search-index.mjs'], { stdio: 'inherit', windowsHide: true })
if (index.status !== 0) process.exit(index.status ?? 1)
const { status } = spawnSync(process.execPath, ['node_modules/next/dist/bin/next', 'build'], {
  stdio: 'inherit',
  windowsHide: true,
  env: { ...process.env, STATIC_EXPORT: '1' },
})
if (status !== 0) process.exit(status ?? 1)
for (const file of ['index.html', 'universe.html', 'sitemap.xml', '404.html', 'halfmap/index.html']) {
  if (!existsSync(`dist-cloudflare/${file}`)) {
    console.error(`Missing from the build: ${file}`)
    process.exit(1)
  }
}
// Arabic pages say so in the HTML itself, not only once scripts have run.
const arabic = ['ar.html', ...readdirSync('dist-cloudflare/ar', { recursive: true }).filter((f) => String(f).endsWith('.html')).map((f) => `ar/${f}`)]
for (const file of arabic) {
  const at = `dist-cloudflare/${file}`
  writeFileSync(at, readFileSync(at, 'utf8').replace('<html lang="en"', '<html lang="ar" dir="rtl"'))
}
// Same redirects as middleware.ts, which does not run on a static host.
// Translated /es and /zh pages stay; unfinished copies go to the English page.
const localeRedirects = []
for (const lang of ['es', 'zh']) {
  const root = `app/${lang}`
  if (!existsSync(root)) continue
  const walk = (dir, prefix) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) walk(`${dir}/${entry.name}`, `${prefix}/${entry.name}`)
      else if (entry.name === 'page.tsx') {
        const bare = prefix || '/'
        const keep = TRANSLATED.has(bare) || bare === '/' || (bare.startsWith('/questions/') && TRANSLATED.has('/questions')) || (bare.startsWith('/mysteries/') && TRANSLATED.has('/mysteries')) || ['/missions/', '/sky/', '/atlas/', '/labs/', '/glossary/'].some((prefix) => bare.startsWith(prefix))
        if (!keep && !bare.includes('[')) localeRedirects.push(`/${lang}${bare === '/' ? '' : bare} ${bare} 302`)
      }
    }
  }
  walk(root, '')
}
writeFileSync('dist-cloudflare/_redirects', [...localeRedirects,
  '/space-exploration-history /space-history 301', '/deep-space-phenomena /mysteries 301', '/interstellar-space /interstellar-medium 301',
  '/dark-matter /mysteries/dark-matter 301', '/dark-energy /mysteries/dark-energy 301', '/cosmic-oddities /mysteries 301',
  '/ar/dark-matter /ar/mysteries/dark-matter 301', '/ar/dark-energy /ar/mysteries/dark-energy 301', '/ar/cosmic-oddities /ar/mysteries 301',
  '/es/dark-matter /es/mysteries/dark-matter 301', '/es/dark-energy /es/mysteries/dark-energy 301', '/es/cosmic-oddities /es/mysteries 301',
  '/zh/dark-matter /zh/mysteries/dark-matter 301', '/zh/dark-energy /zh/mysteries/dark-energy 301', '/zh/cosmic-oddities /zh/mysteries 301',
  ''].join('\n'))
// The pages.dev copies show the same site; only halfspeace.space belongs in search results.
writeFileSync(
  'dist-cloudflare/_headers',
  ['https://:project.pages.dev/*', '  X-Robots-Tag: noindex', 'https://:version.:project.pages.dev/*', '  X-Robots-Tag: noindex', '/*', '  Cache-Control: public, max-age=0, s-maxage=300, stale-while-revalidate=86400', '/_next/static/*', '  Cache-Control: public, max-age=31536000, immutable', '/data/*', '  Cache-Control: public, max-age=86400', '/images/*', '  Cache-Control: public, max-age=86400', ''].join('\n'),
)
console.log('Ready: dist-cloudflare/')
