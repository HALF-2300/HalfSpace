import { mkdirSync, writeFileSync } from 'node:fs'

const langs = [
  ['', 'en'],
  ['ar/', 'ar'],
  ['es/', 'es'],
  ['zh/', 'zh'],
]

for (const [prefix, lang] of langs) {
  const dir = `app/${prefix}mysteries`
  mkdirSync(`${dir}/[slug]`, { recursive: true })
  const meta = lang === 'en'
    ? `export const metadata = pageMetadata('/mysteries')`
    : `export const metadata = pageMetadata('/${lang}/mysteries', { title: ${JSON.stringify({ ar: 'ألغاز الفضاء', es: 'Misterios del espacio', zh: '太空之谜' }[lang])}, description: ${JSON.stringify({ ar: 'ألغاز حقيقية من القياسات: ما هو معروف، وما زال مفتوحًا، مع صورة ومصدر.', es: 'Enigmas reales sacados de mediciones: qué se sabe, qué sigue abierto, con imagen y fuente.', zh: '来自测量的真实谜题：已知什么、仍未解决什么，并附图片和来源。' }[lang])} })`
  writeFileSync(`${dir}/page.tsx`, `import { MysteryIndex } from '@/components/mysteries/MysteryPages'\nimport { pageMetadata } from '@/utils/pageMetadata'\n\n${meta}\n\nexport default function Page() {\n  return <MysteryIndex lang="${lang}" />\n}\n`)
  writeFileSync(`${dir}/[slug]/page.tsx`, `import { notFound } from 'next/navigation'\nimport { MysteryArticle } from '@/components/mysteries/MysteryPages'\nimport { findMystery, MYSTERY_SLUGS } from '@/data/mysteries'\nimport { pageMetadata } from '@/utils/pageMetadata'\n\ntype Props = { params: { slug: string } }\n\nexport const dynamicParams = false\nexport const generateStaticParams = () => MYSTERY_SLUGS.map((slug) => ({ slug }))\nexport function generateMetadata({ params }: Props) {\n  const mystery = findMystery(params.slug)\n  if (!mystery) return {}\n  const text = mystery.text['${lang}']\n  return pageMetadata('${lang === 'en' ? '' : `/${lang}`}/mysteries/' + params.slug, { title: text.title, description: text.answer })\n}\n\nexport default function Page({ params }: Props) {\n  if (!findMystery(params.slug)) notFound()\n  return <MysteryArticle slug={params.slug} lang="${lang}" />\n}\n`)
}
