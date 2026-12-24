import { mkdirSync, writeFileSync } from 'node:fs'

const langs = [
  ['', 'en'],
  ['ar/', 'ar'],
  ['es/', 'es'],
  ['zh/', 'zh'],
]

const hubs = [
  ['missions', 'MissionsIndex', '/missions'],
  ['sky', 'SkyIndex', '/sky'],
  ['atlas', 'AtlasIndex', '/atlas'],
  ['labs', 'LabsIndex', '/labs'],
  ['glossary', 'GlossaryIndex', '/glossary'],
  ['timeline', 'TimelineIndex', '/timeline'],
]

const details = [
  ['missions', 'MissionDetail', 'MISSIONS', 'slug'],
  ['sky', 'SkyDetail', 'skyEntries()', 'slug'],
  ['atlas', 'AtlasDetail', 'atlasEntries()', 'slug'],
  ['glossary', 'GlossaryDetail', 'GLOSSARY', 'slug'],
]

const labs = [
  ['labs/scale', 'LabScale'],
  ['labs/exoplanets', 'LabExoplanets'],
  ['labs/instinct', 'LabInstinct'],
]

const meta = (lang, path) => {
  const full = lang === 'en' ? path : `/${lang}${path}`
  return `export const metadata = pageMetadata('${full}')`
}

for (const [prefix, lang] of langs) {
  for (const [route, component, path] of hubs) {
    const dir = `app/${prefix}${route}`
    mkdirSync(dir, { recursive: true })
    writeFileSync(`${dir}/page.tsx`, `import { ${component} } from '@/components/wings/WingPages'\nimport { pageMetadata } from '@/utils/pageMetadata'\n\n${meta(lang, path)}\n\nexport default function Page() {\n  return <${component} lang="${lang}" />\n}\n`)
  }
  for (const [route, component] of labs) {
    const dir = `app/${prefix}${route}`
    mkdirSync(dir, { recursive: true })
    writeFileSync(`${dir}/page.tsx`, `import { ${component} } from '@/components/wings/WingPages'\nimport { pageMetadata } from '@/utils/pageMetadata'\n\n${meta(lang, `/${route}`)}\n\nexport default function Page() {\n  return <${component} lang="${lang}" />\n}\n`)
  }
  for (const [route, component, list, key] of details) {
    const dir = `app/${prefix}${route}/[slug]`
    mkdirSync(dir, { recursive: true })
    const importList = list.includes('(') ? list.replace('()', '') : list
    writeFileSync(`${dir}/page.tsx`, `import { notFound } from 'next/navigation'\nimport { ${component} } from '@/components/wings/WingPages'\nimport { ${importList} } from '@/lib/content'\nimport { pageMetadata } from '@/utils/pageMetadata'\n\ntype Props = { params: { slug: string } }\n\nexport const dynamicParams = false\nexport const generateStaticParams = () => ${list}.map((item) => ({ slug: item.${key} }))\nexport function generateMetadata({ params }: Props) {\n  return pageMetadata('${lang === 'en' ? '' : `/${lang}`}/${route}/' + params.slug)\n}\n\nexport default function Page({ params }: Props) {\n  const found = ${list}.find((item) => item.${key} === params.slug)\n  if (!found) notFound()\n  return <${component} lang="${lang}" slug={params.slug} />\n}\n`)
  }
}

const redirects = {
  'dark-matter': '/mysteries/dark-matter',
  'dark-energy': '/mysteries/dark-energy',
  'cosmic-oddities': '/mysteries',
}
for (const [prefix, lang] of langs) {
  for (const [from, to] of Object.entries(redirects)) {
    const dest = lang === 'en' ? to : `/${lang}${to}`
    mkdirSync(`app/${prefix}${from}`, { recursive: true })
    writeFileSync(`app/${prefix}${from}/page.tsx`, `import { redirect } from 'next/navigation'\n\nexport default function Page() {\n  redirect('${dest}')\n}\n`)
  }
}

console.log('Wrote wing pages and legacy redirects.')
