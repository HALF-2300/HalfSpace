// Gives every page its own search metadata, through utils/pageMetadata.ts. Safe to run again:
//
//   node scripts/apply-page-metadata.mjs
//
// - Server pages get `export const metadata = pageMetadata('/path')`.
// - Client pages ('use client') can't export it, so they get a small layout.tsx that does.
// - Arabic titles and descriptions are read from the pages into data/arabicMeta.json.
// - data/arabicRoutes.json lists the Arabic pages that exist, so links never point to missing ones.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { findReference } from '../data/reference/index.ts'

const read = (file) => readFileSync(file, 'utf8')
const skip = new Set(['/[chapterId]', '/[slug]', '/[id]'])
const routes = []
const walk = (dir) => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!entry.name.startsWith('_') && !(dir === 'app' && ['es', 'zh', 'api'].includes(entry.name))) walk(path.posix.join(dir, entry.name))
    } else if (entry.name === 'page.tsx') routes.push(dir)
  }
}
walk('app')

const IMPORT = `import { pageMetadata } from '@/utils/pageMetadata'\n`
const changed = { page: 0, layout: 0, kept: 0 }
const arabic = {}
const arabicRoutes = []
const untranslated = []

const ARABIC_FALLBACK = {
  '/ar/tools/age-on-other-planets': ['كم عمرك على الكواكب الأخرى؟ احسبه الآن', 'كم عمرك على المريخ أو عطارد؟ أدخل تاريخ ميلادك لترى عمرك على كل كوكب وموعد عيد ميلادك القادم هناك.'],
  '/ar/tools/weight-on-other-planets': ['كم وزنك على الكواكب الأخرى؟ احسبه الآن', 'كم سيكون وزنك على القمر أو المريخ أو المشتري؟ أدخل وزنك واعرف أيضًا إلى أي ارتفاع تستطيع القفز.'],
  '/ar/tools/birthday-moon': ['كيف كان شكل القمر يوم ولادتك؟', 'شاهد القمر كما كان يوم ولدت، واحفظ صورته، واعرف متى يوافق عيد ميلادك بدرًا. لأي تاريخ منذ عام 1900.'],
  '/ar/journeys': ['رحلات فضائية تفاعلية: تعلّم بالتجربة', 'دروس فضائية تفاعلية تبدأ بسؤال وتدعك تجرّب بنفسك: اهبط على القمر، واشعر بجاذبيته، وصمّم هبوطًا أفضل.'],
  '/ar/questions': ['أسئلة الفضاء وإجاباتها', 'كم يستغرق السفر إلى المريخ؟ وماذا يوجد داخل الثقب الأسود؟ إجابات قصيرة وواضحة عن أكثر أسئلة الفضاء شيوعًا، مع المصادر.'],
  '/ar/play/daily': ['ترتيب الكون: تحدٍّ فضائي يومي', 'لغز فضائي جديد كل يوم: رتّب خمسة كواكب أو نجوم أو اكتشافات، وحافظ على سلسلتك وشارك نتيجتك.'],
  '/ar/half': ['نصف سمائك الآن', 'اعرف أي الكواكب والنجوم اللامعة فوق أفقك الآن، وأي نصف من الكون تخفيه الأرض عنك.'],
  '/ar/light-now': ['الضوء الذي يصل الآن', 'كم عمر ضوء القمر والشمس والكواكب والنجوم حين يصل إليك؟ المسافات الحية للكواكب، وقيم فهرسية للنجوم.'],
  '/ar/you-are-here': ['أنت هنا: عنوانك في الكون', 'من مدينتك إلى الأرض والنظام الشمسي ودرب التبانة حتى الكون المرئي، مع جانب النهار أو الليل لمدينتك الآن.'],
  '/ar/nebulae': ['السدم: أنواعها وأشهرها', 'سحب تولد فيها النجوم أو تموت: أنواع السدم، وكيف تضيء، وأشهرها مثل سديم الجبار.'],
  '/ar': ['HalfSPACE: استكشف الكون بالأبعاد الثلاثية', 'سافر من الأرض إلى حافة الكون المرئي، وتعرّف على الكواكب والنجوم والمجرات ببيانات حقيقية من ناسا ووكالة الفضاء الأوروبية.'],
  '/ar/solar-system': ['النظام الشمسي: الكواكب والأقمار', 'جولة في النظام الشمسي: الشمس والكواكب الثمانية والأقمار والكويكبات والمذنبات.'],
  '/ar/planets': ['الكواكب بالترتيب وحقائق عن كل منها', 'الكواكب الثمانية من عطارد إلى نبتون: أحجامها وأبعادها وحرارتها وأقمارها، وما يميز كلًا منها.'],
  '/ar/solar-system-moons': ['أقمار النظام الشمسي: أسماؤها وما نعرفه', 'قمر الأرض وفوبوس وآيو ويوروبا وتيتان وإنسيلادوس وترايتون وشارون: ما كل عالم منها، وكيف عرفنا ذلك.'],
  '/ar/dwarf-planets': ['الكواكب القزمة: العوالم الخمسة المعترف بها', 'سيريس وبلوتو وهاوميا وماكيماكي وإيريس: ما الكوكب القزم، وما الذي يميز كلًا من الخمسة.'],
  '/ar/planet-comparison': ['قارن بين الكواكب: الحجم والجاذبية والبعد', 'قارن الكواكب الثمانية في الحجم والجاذبية والحرارة واليوم والسنة، وضع أي عالمين جنبًا إلى جنب بحجميهما الحقيقيين.'],
  '/ar/missions': ['مهمات الفضاء', 'أهم مهمات استكشاف الفضاء في الماضي والحاضر.'],
  '/ar/telescopes': ['التلسكوبات: كيف تعمل وأشهرها', 'كيف تجمع التلسكوبات الضوء، وما الذي كشفه هابل وجيمس ويب وغيرهما.'],
  '/ar/glossary': ['قاموس المصطلحات الفلكية', 'شرح مبسّط لأهم مصطلحات الفلك والفضاء.'],
  '/ar/exoplanets': ['الكواكب الخارجية: عوالم حول نجوم أخرى', 'كيف نكتشف الكواكب حول النجوم الأخرى، وأيها قد يصلح للحياة.'],
  '/ar/astrobiology': ['علم الأحياء الفلكي: البحث عن الحياة', 'كيف يبحث العلماء عن الحياة خارج الأرض، وأين.'],
  '/ar/distant-stars': ['أبعد النجوم التي نراها', 'إلى أي مدى يمكننا رؤية النجوم، وكيف تُقاس مسافاتها.'],
  '/ar/explore': ['استكشف الفضاء: كل الموضوعات', 'الكواكب والنجوم والمجرات والمهمات والبحث عن الحياة وغيرها.'],
  '/ar/today': ['الفضاء اليوم', 'اكتشاف يومي وأحداث من تاريخ الفضاء.'],
  '/ar/myths-vs-facts': ['خرافات الفضاء وحقائقه', 'خرافات شائعة عن الفضاء، وما يقوله العلم.'],
  '/ar/universe-map': ['خريطة الكون التفاعلية', 'تنقّل في الكون من الأرض إلى أكبر البنى المعروفة.'],
  '/ar/galaxy-map': ['خريطة المجرة', 'تعرّف على مجرتنا وجيرانها.'],
  '/ar/space-journey': ['رحلة الفضاء: جولة مرشدة', 'جولة قصصية من الأرض إلى أعماق الكون.'],
  '/ar/about': ['عن HalfSPACE', 'ما هو HalfSPACE ولماذا أُنشئ.'],
  '/ar/space': ['قطاع الفضاء', 'مدخل إلى مختبرات HalfSPACE وتجاربها.'],
  '/ar/quizzes': ['اختبارات الفضاء', 'اختبر معلوماتك عن الفضاء.'],
  '/ar/historic-images': ['أشهر صور الفضاء وقصصها', 'عشر صور غيّرت نظرة الناس إلى الكون، من شروق الأرض إلى جيمس ويب، والقصص التي وراءها.'],
  '/ar/all-pages': ['كل الصفحات', 'كل صفحات HalfSPACE بالعربية.'],
}

const short = (text) => {
  if (text.length <= 155) return text
  const sentence = text.slice(0, 155).match(/^.*[.؟!](?=\s)/s)?.[0]
  return sentence && sentence.length > 60 ? sentence : `${text.slice(0, 150).replace(/\s+\S*$/, '')}…`
}

for (const dir of routes) {
  const route = dir === 'app' ? '/' : dir.slice(3)
  if (/\/(questions|journeys)\/\[slug\]$/.test(route)) continue
  if ([...skip].some((s) => route.endsWith(s)) || route === '/calendar/[slug]' || /\/(sign-in|sign-up|test-entry)$/.test(route) && route.startsWith('/ar')) continue
  const file = `${dir}/page.tsx`
  const source = read(file)

  if (route === '/ar' || route.startsWith('/ar/')) {
    // Some pages under /ar were never translated. They stay reachable, but nothing links to them as
    // Arabic and they are kept out of search (utils/pageMetadata.ts) until they are.
    const letters = (pattern) => (source.match(pattern) ?? []).length
    if (/content: "/.test(source) && letters(/[\u0600-\u06ff]/g) < letters(/[a-z]/gi) * 0.3) {
      untranslated.push(route)
    } else arabicRoutes.push(route)
    const title = source.match(/^\s+title="([^"]+)"/m)?.[1]
    const subtitle = source.match(/^\s+subtitle="([^"]+)"/m)?.[1]
    const content = source.match(/content: "((?:[^"\\]|\\.)+)"/)?.[1]?.replace(/\\"/g, '"')
    const reference = findReference(route.slice(4))
    if (reference) arabic[route] = [reference.ar.title.length < 14 ? `${reference.ar.title}: ${reference.ar.kind}` : reference.ar.title, short(reference.ar.summary)]
    else if (untranslated.includes(route)) {
      // No Arabic title for an English page.
    } else if (ARABIC_FALLBACK[route]) arabic[route] = ARABIC_FALLBACK[route]
    else if (title && content) arabic[route] = [subtitle && `${title}: ${subtitle}`.length < 55 ? `${title}: ${subtitle}` : title, short(content)]
  }

  const own = /export (const metadata|(async )?function generateMetadata)/
  if (/^import \{ redirect \}/m.test(source)) continue
  // The directive may come after comments.
  if (/^(\s|\/\*[\s\S]*?\*\/|\/\/[^\n]*\n)*['"]use client['"]/.test(source)) {
    const layout = `${dir}/layout.tsx`
    if (existsSync(layout) && !read(layout).includes('pageMetadata(')) {
      console.log(`Has its own layout, left alone: ${route}`)
      changed.kept++
      continue
    }
    writeFileSync(layout, `${IMPORT}\nexport const metadata = pageMetadata('${route}')\n\nexport default function Layout({ children }: { children: React.ReactNode }) {\n  return children\n}\n`)
    changed.layout++
  } else if (!source.includes('pageMetadata(')) {
    // An older hand-written title is replaced, so that every page follows the same pattern.
    // Line endings first: with \r\n the pattern once ran past the end of the metadata and took code with it.
    let next = source.replace(/\r\n/g, '\n').replace(/export const metadata(: Metadata)? = (\{[\s\S]*?\n\}|generateMetadata\(\{[\s\S]*?\n\}\))\s*;?\n/, '')
    if (own.test(next)) {
      console.log(`Builds its own metadata, left alone: ${route}`)
      changed.kept++
      continue
    }
    const eol = source.includes('\r\n') ? '\r\n' : '\n'
    if (!/export default/.test(next)) throw new Error(`Refusing to save ${file}: its code would be lost`)
    const imports = [...next.matchAll(/^import[\s\S]*?from ['"][^'"]+['"];?\n|^import ['"][^'"]+['"];?\n/gm)]
    const at = imports.length ? imports[imports.length - 1].index + imports[imports.length - 1][0].length : 0
    next = `${next.slice(0, at)}${IMPORT}\nexport const metadata = pageMetadata('${route}')\n${next.slice(at).replace(/^\n*/, '\n')}`
    writeFileSync(file, next.replace(/\n/g, eol))
    changed.page++
  } else changed.kept++
}

writeFileSync('data/arabicMeta.json', `${JSON.stringify(arabic, null, 2)}\n`)
writeFileSync('data/arabicRoutes.json', `${JSON.stringify(arabicRoutes.sort(), null, 2)}\n`)
console.log(changed, `${Object.keys(arabic).length} Arabic titles for ${arabicRoutes.length} pages`)
console.log('Not translated yet:', untranslated.join(' ') || 'none')
console.log('Arabic without a title:', arabicRoutes.filter((r) => !arabic[r]).join(' '))

const meta = read('data/pageMeta.ts')
const listed = new Set([...meta.matchAll(/^  '([^']+)': \[/gm)].map((m) => m[1]))
const hidden = new Set([...meta.slice(meta.indexOf('HIDDEN_FROM_SEARCH')).matchAll(/'(\/[^']+)'/g)].map((m) => m[1]))
const english = routes.map((d) => (d === 'app' ? '/' : d.slice(3))).filter((r) => !r.startsWith('/ar') && !r.includes('['))
console.log('English pages with neither a title nor hidden:', english.filter((r) => !listed.has(r) && !hidden.has(r) && !/^\/(space\/halfspace|journey)\//.test(r)).join(' ') || 'none')
console.log('Titles for pages that don’t exist yet:', [...listed].filter((r) => !english.includes(r)).join(' ') || 'none')
for (const [, route, title, description] of meta.matchAll(/^  '([^']+)': \['((?:[^'\\]|\\.)*)', '((?:[^'\\]|\\.)*)'\]/gm)) {
  if (title.length > 52 || description.length > 160) console.log(`Long: ${route} (${title.length}/${description.length})`)
}
