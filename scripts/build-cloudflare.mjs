// Builds the static site for Cloudflare Pages into dist-cloudflare/.
import { spawnSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'

if ((process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ?? '').trim()) {
  console.error('Accounts (Clerk) need a server build; unset NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY for the static one.')
  process.exit(1)
}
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
writeFileSync('dist-cloudflare/_redirects', ['/es / 301', '/es/* /:splat 301', '/zh / 301', '/zh/* /:splat 301',
  '/space-exploration-history /space-history 301', '/deep-space-phenomena /cosmic-oddities 301', '/interstellar-space /interstellar-medium 301', ''].join('\n'))
// The pages.dev copies show the same site; only halfspeace.space belongs in search results.
writeFileSync(
  'dist-cloudflare/_headers',
  ['https://:project.pages.dev/*', '  X-Robots-Tag: noindex', 'https://:version.:project.pages.dev/*', '  X-Robots-Tag: noindex', '/_next/static/*', '  Cache-Control: public, max-age=31536000, immutable', '/data/*', '  Cache-Control: public, max-age=86400', '/images/*', '  Cache-Control: public, max-age=86400', ''].join('\n'),
)
console.log('Ready: dist-cloudflare/')
