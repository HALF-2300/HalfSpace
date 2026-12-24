// Makes the site search index, one file per language, from the pages' own titles and entries:
//
//   node scripts/build-search-index.mjs
//
// Runs before every build. Pages kept out of search engines are kept out of this too.
import { readFileSync, writeFileSync } from 'node:fs'
import { JOURNEYS } from '../data/journeys/index.ts'
import { HIDDEN_FROM_SEARCH, PAGE_META } from '../data/pageMeta.ts'
import { QUESTIONS } from '../data/questions.ts'
import { MYSTERIES } from '../data/mysteries.ts'
import { REFERENCES } from '../data/reference/index.ts'

const read = (file) => JSON.parse(readFileSync(file, 'utf8'))
const GLOSSARY = read('data/content/glossary.json').terms
const MISSIONS = read('data/content/missions.json').missions
const TIMELINE = read('data/content/timeline.json').entries
const arabic = read('data/arabicMeta.json')
const hidden = (path) => HIDDEN_FROM_SEARCH.some((h) => path === h || path === `/ar${h}`)
const reference = new Map(REFERENCES.map((entry) => [entry.slug, entry]))
const kind = (path) => (/^\/(play|tools|universe|tonight|calendar|half|light-now|you-are-here)(\/|$)/.test(path) ? 'do' : 'page')

/** Arabic plurals often share no beginning with their singulars, so the singular is given. */
const SINGULAR = { 'black-holes': 'ثقب أسود', stars: 'نجم نجمة', galaxies: 'مجرة', exoplanets: 'كوكب خارجي', 'neutron-stars': 'نجم نيوتروني', planets: 'كوكب', asteroids: 'كويكب', comets: 'مذنب', nebulae: 'سديم', pulsars: 'نجم نابض', telescopes: 'تلسكوب' }

const entriesFor = (lang) => {
  if (lang === 'es' || lang === 'zh') {
    const home = lang === 'es'
      ? { href: '/es', title: 'HalfSPACE', about: 'Explora el universo, los planetas, las estrellas y las galaxias.', kind: 'page' }
      : { href: '/zh', title: 'HalfSPACE', about: '探索宇宙、行星、恒星与星系。', kind: 'page' }
    const hubs = [
      ['/missions', lang === 'es' ? 'Misiones espaciales' : '太空任务', lang === 'es' ? 'Misiones actuales y previstas, con fuentes oficiales.' : '正在进行和计划中的任务，附官方来源。'],
      ['/sky', lang === 'es' ? 'Eventos del cielo' : '天象', lang === 'es' ? 'Eclipses y lluvias de meteoros.' : '日食、月食和流星雨。'],
      ['/atlas', lang === 'es' ? 'Atlas' : '图谱', lang === 'es' ? 'Lugares y objetos revisados.' : '已核对的地点与天体。'],
      ['/labs', lang === 'es' ? 'Laboratorios' : '实验室', lang === 'es' ? 'Herramientas de escala, exoplanetas e intuición.' : '尺度、系外行星与直觉测验。'],
      ['/glossary', lang === 'es' ? 'Glosario' : '术语表', lang === 'es' ? 'Definiciones cortas de astronomía.' : '天文学简短释义。'],
      ['/timeline', lang === 'es' ? 'Línea de tiempo' : '时间线', lang === 'es' ? 'Descubrimientos fechados con fuente.' : '带日期并附来源的发现。'],
      ['/planets', lang === 'es' ? 'Los planetas' : '行星', lang === 'es' ? 'Los ocho planetas, en orden desde el Sol.' : '八颗行星，按离太阳由近到远。'],
      ['/solar-system-moons', lang === 'es' ? 'Lunas del Sistema Solar' : '太阳系的卫星', lang === 'es' ? 'Lunas con página propia y cuántas tiene cada mundo.' : '有自己页面的卫星，以及每个世界有多少颗。'],
      ['/dwarf-planets', lang === 'es' ? 'Planetas enanos' : '矮行星', lang === 'es' ? 'Ceres, Plutón, Haumea, Makemake y Eris.' : '谷神星、冥王星、妊神星、鸟神星和阋神星。'],
      ['/planet-comparison', lang === 'es' ? 'Compara los planetas' : '比较行星', lang === 'es' ? 'Mide los ocho planetas unos junto a otros.' : '把八颗行星放在一起测量。'],
      ['/questions', lang === 'es' ? 'Preguntas del espacio' : '太空问题', lang === 'es' ? 'Respuestas cortas a las preguntas más comunes sobre el espacio.' : '人们最常问的太空问题，附简短答案。'],
      ['/tonight', lang === 'es' ? 'El cielo de esta noche' : '今夜星空', lang === 'es' ? 'Qué planetas se ven esta noche desde tu ciudad.' : '今晚从你的城市能看到哪些行星。'],
      ['/half', lang === 'es' ? 'Tu mitad del cielo' : '你的半边天空', lang === 'es' ? 'Qué hay ahora sobre tu horizonte, y qué mitad oculta la Tierra.' : '此刻地平线之上有什么，地球又挡住了哪一半。'],
      ['/light-now', lang === 'es' ? 'La luz que llega ahora' : '此刻到达的光', lang === 'es' ? 'Qué edad tiene la luz de la Luna, el Sol, los planetas y las estrellas.' : '月亮、太阳、行星和恒星的光有多老。'],
      ['/you-are-here', lang === 'es' ? 'Estás aquí' : '你在这里', lang === 'es' ? 'Tu dirección en el universo, desde tu ciudad hasta el borde de lo visible.' : '你在宇宙中的地址，从你的城市到可见宇宙的边缘。'],
      ['/calendar', lang === 'es' ? 'Calendario astronómico' : '天文日历', lang === 'es' ? 'Eclipses, lluvias de meteoros, lunas llenas y planetas.' : '日食、月食、流星雨、满月和行星。'],
    ].map(([path, title, about]) => ({ href: `/${lang}${path}`, title, about, kind: ['/tonight', '/calendar', '/half', '/light-now', '/you-are-here'].includes(path) ? 'do' : 'topic' }))
    const topics = REFERENCES.filter((entry) => entry[lang]).map((entry) => ({
      href: `/${lang}/${entry.slug}`,
      title: entry[lang].title,
      about: entry[lang].summary,
      kind: 'topic',
      words: [entry[lang].kind, ...entry[lang].sections.map((section) => section.title), ...entry.facts.map((fact) => fact.label[lang])].join(' '),
    }))
    const questions = QUESTIONS.map((question) => ({ href: `/${lang}/questions/${question.slug}`, title: question[lang].q, about: question[lang].short, kind: 'question', words: question[lang].body.join(' ') }))
    const mysteries = [
      { href: `/${lang}/mysteries`, title: lang === 'es' ? 'Misterios del espacio' : '太空之谜', about: lang === 'es' ? 'Lo que aún no podemos explicar, con imágenes y fuentes.' : '我们仍无法解释的事，附图片和来源。', kind: 'topic' },
      ...MYSTERIES.map((mystery) => ({ href: `/${lang}/mysteries/${mystery.slug}`, title: mystery.text[lang].title, about: mystery.text[lang].answer, kind: 'topic' })),
    ]
    const wings = [
      ...MISSIONS.map((mission) => ({ href: `/${lang}/missions/${mission.slug}`, title: mission.name[lang], about: mission.summary[lang], kind: 'topic' })),
      ...GLOSSARY.map((term) => ({ href: `/${lang}/glossary/${term.slug}`, title: term.term[lang], about: term.definition[lang], kind: 'topic' })),
    ]
    return [home, ...hubs, ...topics, ...questions, ...mysteries, ...wings]
  }
  const base = lang === 'ar' ? '/ar' : ''
  const meta = lang === 'ar' ? arabic : PAGE_META
  const pages = Object.entries(meta).filter(([path]) => !hidden(path) && !/all-pages$/.test(path)).map(([path, [title, about]]) => {
    const slug = path.slice(base.length + 1)
    const entry = reference.get(slug)
    const aka = lang === 'ar' ? SINGULAR[slug] : undefined
    if (!entry) return { href: path, title: title.replace(/: HalfSPACE.*| \| HalfSPACE/, ''), about, kind: kind(path.slice(base.length) || '/'), aka }
    const text = entry[lang]
    return { href: path, title: text.title, about: text.summary, kind: 'topic', aka, words: [title, text.kind, ...text.sections.map((section) => section.title), ...entry.facts.map((fact) => fact.label[lang])].join(' ') }
  })
  return [
    ...pages,
    ...JOURNEYS.map((journey) => ({ href: `${base}/journeys/${journey.slug}`, title: `${journey[lang].title}: ${journey[lang].question}`, about: journey[lang].summary, kind: 'do', words: journey.steps.map((step) => step[lang].title).join(' ') })),
    ...QUESTIONS.map((question) => ({ href: `${base}/questions/${question.slug}`, title: question[lang].q, about: question[lang].short, kind: 'question', words: question[lang].body.join(' ') })),
    ...MYSTERIES.map((mystery) => ({ href: `${base}/mysteries/${mystery.slug}`, title: mystery.text[lang].title, about: mystery.text[lang].answer, kind: 'topic' })),
    ...MISSIONS.map((mission) => ({ href: `${base}/missions/${mission.slug}`, title: mission.name[lang], about: mission.summary[lang], kind: 'topic' })),
    ...GLOSSARY.map((term) => ({ href: `${base}/glossary/${term.slug}`, title: term.term[lang], about: term.definition[lang], kind: 'topic' })),
    ...TIMELINE.map((entry) => ({ href: `${base}${entry.href || '/timeline'}`, title: entry.title[lang], about: entry.summary[lang], kind: 'page' })),
  ]
}

for (const lang of ['en', 'ar', 'es', 'zh']) {
  const seen = new Set()
  const entries = entriesFor(lang).filter((entry) => (seen.has(entry.href) ? false : (seen.add(entry.href), true)))
  writeFileSync(`public/data/search-${lang}.json`, JSON.stringify(entries))
  console.log(`search-${lang}.json: ${entries.length} entries`)
}
