// Which English pages exist in Arabic, Spanish and Chinese, and which do not:
//
//   node scripts/audit-translations.mjs            prints a summary
//   node scripts/audit-translations.mjs --list     also lists every missing page
//   node scripts/audit-translations.mjs --json     prints the full result as JSON
//
// It reads the app folder only, so it is quick and needs no build. A page counts as present when
// app/<lang>/<route>/page.tsx exists. It cannot tell whether the text inside is fully translated.
import { existsSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const LANGS = ['ar', 'es', 'zh']
/** Not content: sign-in, internal demos, and folders that are not public pages. */
const SKIP = [/^\/api(\/|$)/, /^\/sign-(in|up)/, /^\/test-entry/, /^\/_/, /^\/all-pages/, /^\/space\/(demo|r3f-demo|analytics|health)/]

function routes(dir, base = '') {
  const found = []
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (!statSync(full).isDirectory()) {
      if (name === 'page.tsx') found.push(base || '/')
      continue
    }
    if (!base && LANGS.includes(name)) continue
    found.push(...routes(full, `${base}/${name}`))
  }
  return found
}

const english = routes('app').filter((route) => !SKIP.some((skip) => skip.test(route))).sort()
const result = { english: english.length, languages: {} }
for (const lang of LANGS) {
  const missing = english.filter((route) => !existsSync(join('app', lang, route === '/' ? '' : route, 'page.tsx')))
  const extra = existsSync(join('app', lang)) ? routes(join('app', lang)).filter((route) => !english.includes(route)) : []
  result.languages[lang] = { present: english.length - missing.length, percent: Math.round((1000 * (english.length - missing.length)) / english.length) / 10, missing, extra }
}

if (process.argv.includes('--json')) {
  console.log(JSON.stringify(result, null, 2))
} else {
  console.log(`English pages: ${english.length}`)
  for (const lang of LANGS) {
    const r = result.languages[lang]
    console.log(`${lang}: ${r.present} of ${english.length} (${r.percent}%), ${r.missing.length} missing, ${r.extra.length} with no English page`)
    if (process.argv.includes('--list')) {
      for (const route of r.missing) console.log(`  missing  ${route}`)
      for (const route of r.extra) console.log(`  extra    ${route}`)
    }
  }
}
