// Moves the text of untranslated Arabic pages out for translation and back in.
//   node scripts/arabic-pages.mjs extract <folder>   writes <folder>/<page>.en.json (a list of strings)
//   node scripts/arabic-pages.mjs apply <folder>     reads <folder>/<page>.ar.json (same length and order)
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'

const [, , mode, folder] = process.argv
const STRING = /"((?:[^"\\\n]|\\.)*)"/g
const translatable = (text) => /[a-z]{2}/i.test(text) && !/^(https?:|\/|@)/.test(text)
/** Each string of text in a page, skipping imports, addresses and icons. */
const visit = (source, change) =>
  source.split('\n').map((line) => (/^\s*(import|export const|export default)|['"]use client['"]|className|heroImage=/.test(line) ? line : line.replace(STRING, (all, text) => (translatable(text) ? `"${change(text)}"` : all)))).join('\n')

if (mode === 'extract') {
  mkdirSync(folder, { recursive: true })
  for (const page of readdirSync('app/ar')) {
    const file = `app/ar/${page}/page.tsx`
    if (!existsSync(file)) continue
    const source = readFileSync(file, 'utf8')
    const count = (pattern) => (source.match(pattern) ?? []).length
    if (!/content: "/.test(source) || count(/[\u0600-\u06ff]/g) > count(/[a-z]/gi) * 0.3) continue
    const strings = []
    visit(source, (text) => (strings.push(JSON.parse(`"${text.replace(/\\'/g, "'")}"`)), text))
    writeFileSync(`${folder}/${page}.en.json`, JSON.stringify(strings, null, 1))
    console.log(page, strings.length)
  }
} else {
  let bad = 0
  for (const name of readdirSync(folder).filter((f) => f.endsWith('.ar.json'))) {
    const page = name.slice(0, -8)
    const from = JSON.parse(readFileSync(`${folder}/${page}.en.json`, 'utf8'))
    const to = JSON.parse(readFileSync(`${folder}/${name}`, 'utf8'))
    const numbers = (t) => (t.match(/\d[\d,.]*\d|\d/g) ?? []).map((n) => n.replace(/[,.]/g, '')).sort().join(' ')
    const problems = []
    if (!Array.isArray(to) || to.length !== from.length) problems.push(`length ${to.length}, expected ${from.length}`)
    else from.forEach((text, i) => {
      if (typeof to[i] !== 'string' || !/[\u0600-\u06ff]/.test(to[i])) problems.push(`${i}: not Arabic: ${text.slice(0, 40)}`)
      else if (numbers(text) !== numbers(to[i])) console.log(`  check numbers, ${page} ${i}: [${numbers(text)}] and [${numbers(to[i])}]`)
    })
    if (problems.length) {
      bad++
      console.log(page, problems.slice(0, 4))
      continue
    }
    const file = `app/ar/${page}/page.tsx`
    let i = 0
    const next = visit(readFileSync(file, 'utf8'), () => JSON.stringify(to[i++]).slice(1, -1))
    if (i !== to.length) {
      bad++
      console.log(page, 'changed since it was extracted')
    } else writeFileSync(file, next)
  }
  console.log(bad ? `${bad} pages not applied` : 'All applied')
}
