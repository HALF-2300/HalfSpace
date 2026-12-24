#!/usr/bin/env node
/** Check locale routes and legacy redirects. Usage: node scripts/verify-platform.mjs --base http://localhost:4010 */
const base = process.argv.includes('--base') ? process.argv[process.argv.indexOf('--base') + 1] : 'http://localhost:4010'
const locales = ['', '/ar', '/es', '/zh']
const paths = ['/', '/mysteries', '/mysteries/dark-matter', '/mysteries/fermi-question', '/missions', '/missions/juice', '/sky', '/atlas', '/labs', '/labs/scale', '/labs/exoplanets', '/labs/instinct', '/glossary', '/glossary/dark-matter', '/timeline']
const redirects = [
  ['/dark-matter', '/mysteries/dark-matter'],
  ['/dark-energy', '/mysteries/dark-energy'],
  ['/cosmic-oddities', '/mysteries'],
  ['/ar/dark-matter', '/ar/mysteries/dark-matter'],
  ['/ar/dark-energy', '/ar/mysteries/dark-energy'],
  ['/ar/cosmic-oddities', '/ar/mysteries'],
  ['/es/dark-matter', '/es/mysteries/dark-matter'],
  ['/es/dark-energy', '/es/mysteries/dark-energy'],
  ['/es/cosmic-oddities', '/es/mysteries'],
  ['/zh/dark-matter', '/zh/mysteries/dark-matter'],
  ['/zh/dark-energy', '/zh/mysteries/dark-energy'],
  ['/zh/cosmic-oddities', '/zh/mysteries'],
  ['/deep-space-phenomena', '/mysteries'],
  ['/ar/deep-space-phenomena', '/ar/mysteries'],
  ['/es/deep-space-phenomena', '/es/mysteries'],
  ['/zh/deep-space-phenomena', '/zh/mysteries'],
]

async function hit(path, follow = false) {
  const res = await fetch(base + path, { redirect: follow ? 'follow' : 'manual' })
  return { status: res.status, location: res.headers.get('location'), url: res.url }
}

let failed = 0
for (const locale of locales) {
  for (const path of paths) {
    const url = path === '/' ? (locale || '/') : `${locale}${path}`
    try {
      const res = await hit(url, true)
      const ok = res.status === 200
      if (!ok) failed++
      console.log(`${ok ? 'OK' : 'FAIL'} ${res.status} ${url}`)
    } catch (error) {
      failed++
      console.log(`FAIL ${url} ${error.message}`)
    }
  }
}

for (const [from, to] of redirects) {
  try {
    const first = await hit(from, false)
    const location = first.location ? new URL(first.location, base).pathname : ''
    const hopOk = (first.status === 307 || first.status === 308 || first.status === 301 || first.status === 302) && location === to
    const second = hopOk ? await hit(location, false) : { status: 0 }
    const noChain = second.status === 200
    const ok = hopOk && noChain
    if (!ok) failed++
    console.log(`${ok ? 'OK' : 'FAIL'} ${from} -> ${first.status} ${location} then ${second.status} (want ${to})`)
  } catch (error) {
    failed++
    console.log(`FAIL ${from} ${error.message}`)
  }
}

if (failed) {
  console.error(`\n${failed} checks failed`)
  process.exit(1)
}
console.log('\nAll platform route checks passed')
