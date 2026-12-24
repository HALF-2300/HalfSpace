import type { Locale } from '@/data/sitemap'

/**
 * The explorer's journey as a row of stops, each opening the 3D view there. Images are renders
 * of the explorer itself (scripts/capture-explorer-previews.mjs).
 */

interface Stop {
  id: string
  scale: string
  title: string
  body: string
}

const STOPS: Record<'en' | 'ar' | 'es' | 'zh', Stop[]> = {
  en: [
    { id: 'earth', scale: '12,756 km across', title: 'Earth', body: 'Lit for this moment, with city lights on the night side. Dive to the surface in HalfMap.' },
    { id: 'saturn', scale: '10 worlds', title: 'The planets', body: 'Every planet where it is today, from JPL orbital elements, with NASA imagery and fact sheets.' },
    { id: 'solar-system', scale: '9 billion km', title: 'Solar System', body: 'All eight orbits at true scale, and a live table of distances and light times.' },
    { id: 'stars', scale: '200 light-years', title: 'Nearby stars', body: '20,000 real stars placed by parallax. Fly to Proxima Centauri and see its planets.' },
    { id: 'milky-way', scale: '100,000 light-years', title: 'Milky Way', body: 'Spiral arms traced by 199 measured star-forming regions, with the model clearly labelled.' },
    { id: 'local-group', scale: '10 million light-years', title: 'Local Group', body: 'Andromeda, Triangulum, the Magellanic Clouds and dozens of dwarf galaxies.' },
    { id: 'cosmic-web', scale: '2 billion light-years', title: 'Cosmic web', body: '43,000 galaxies from the 2MASS Redshift Survey: clusters, filaments and voids.' },
    { id: 'observable-universe', scale: '93 billion light-years', title: 'Observable universe', body: 'The edge of what can be seen, painted with NASA’s WMAP map of the oldest light.' },
  ],
  ar: [
    { id: 'earth', scale: '12,756 كم', title: 'الأرض', body: 'مضاءة كما هي في هذه اللحظة، مع أضواء المدن على الجانب الليلي. انزل إلى السطح في HalfMap.' },
    { id: 'saturn', scale: '10 عوالم', title: 'الكواكب', body: 'كل كوكب في موقعه اليوم، محسوبًا من العناصر المدارية، مع صور ناسا وبياناتها.' },
    { id: 'solar-system', scale: '9 مليارات كم', title: 'النظام الشمسي', body: 'المدارات الثمانية بمقياسها الحقيقي، وجدول حيّ بالمسافات وزمن وصول الضوء.' },
    { id: 'stars', scale: '200 سنة ضوئية', title: 'النجوم القريبة', body: '20,000 نجم حقيقي في مواقعها المقيسة. سافر إلى بروكسيما سنتوري وشاهد كواكبها.' },
    { id: 'milky-way', scale: '100,000 سنة ضوئية', title: 'درب التبانة', body: 'أذرع حلزونية ترسمها 199 منطقة تكوّن نجمي مقيسة، مع توضيح ما هو نموذج.' },
    { id: 'local-group', scale: '10 ملايين سنة ضوئية', title: 'المجموعة المحلية', body: 'أندروميدا والمثلث وسحابتا ماجلان وعشرات المجرات القزمة.' },
    { id: 'cosmic-web', scale: '2 مليار سنة ضوئية', title: 'الشبكة الكونية', body: '43,000 مجرة من مسح 2MASS للانزياح الأحمر: عناقيد وخيوط وفراغات.' },
    { id: 'observable-universe', scale: '93 مليار سنة ضوئية', title: 'الكون المرئي', body: 'حافة ما يمكن رؤيته، مرسومة بخريطة WMAP من ناسا لأقدم ضوء.' },
  ],
  es: [
    { id: 'earth', scale: '12,756 km de ancho', title: 'La Tierra', body: 'Iluminada para este momento, con luces de ciudad en el lado nocturno. Baja a la superficie en HalfMap.' },
    { id: 'saturn', scale: '10 mundos', title: 'Los planetas', body: 'Cada planeta donde está hoy, a partir de elementos orbitales del JPL, con imágenes y fichas de la NASA.' },
    { id: 'solar-system', scale: '9 mil millones de km', title: 'Sistema Solar', body: 'Las ocho órbitas a escala real, y una tabla en directo de distancias y tiempos de la luz.' },
    { id: 'stars', scale: '200 años luz', title: 'Estrellas cercanas', body: '20,000 estrellas reales situadas por paralaje. Vuela a Próxima Centauri y mira sus planetas.' },
    { id: 'milky-way', scale: '100,000 años luz', title: 'Vía Láctea', body: 'Brazos espirales trazados por 199 regiones de formación estelar medidas, con el modelo claramente marcado.' },
    { id: 'local-group', scale: '10 millones de años luz', title: 'Grupo Local', body: 'Andrómeda, el Triángulo, las Nubes de Magallanes y docenas de galaxias enanas.' },
    { id: 'cosmic-web', scale: '2 mil millones de años luz', title: 'Red cósmica', body: '43,000 galaxias del sondeo 2MASS: cúmulos, filamentos y vacíos.' },
    { id: 'observable-universe', scale: '93 mil millones de años luz', title: 'Universo observable', body: 'El borde de lo que se puede ver, pintado con el mapa WMAP de la NASA de la luz más antigua.' },
  ],
  zh: [
    { id: 'earth', scale: '宽 12,756 千米', title: '地球', body: '按此刻照亮，夜面有城市灯光。可在 HalfMap 中降到地表。' },
    { id: 'saturn', scale: '10 个世界', title: '行星', body: '每颗行星今天所在的位置，来自 JPL 轨道根数，并配有 NASA 图像和资料。' },
    { id: 'solar-system', scale: '90 亿千米', title: '太阳系', body: '八条轨道按真实比例，并有距离和光行时间的实时表格。' },
    { id: 'stars', scale: '200 光年', title: '附近恒星', body: '20,000 颗按视差放置的真实恒星。飞到比邻星，看看它的行星。' },
    { id: 'milky-way', scale: '100,000 光年', title: '银河系', body: '由 199 处测得的恒星形成区勾出的旋臂，模型部分有明确标注。' },
    { id: 'local-group', scale: '1000 万光年', title: '本星系群', body: '仙女座、三角座、麦哲伦云和数十个矮星系。' },
    { id: 'cosmic-web', scale: '20 亿光年', title: '宇宙网', body: '来自 2MASS 红移巡天的 43,000 座星系：星系团、纤维和空洞。' },
    { id: 'observable-universe', scale: '930 亿光年', title: '可观测宇宙', body: '可见范围的边缘，用 NASA 的 WMAP 最古老光线图绘制。' },
  ],
}

const HEAD = {
  en: { title: 'From your planet to the edge of what can be seen', sub: 'Each stop zooms out by thousands to millions of times. Start anywhere: the 3D view opens there.', cta: 'Open' },
  ar: { title: 'من كوكبك إلى حافة ما يمكن رؤيته', sub: 'كل محطة تبتعد آلاف إلى ملايين المرات. ابدأ من أي محطة: يُفتح العرض ثلاثي الأبعاد عندها.', cta: 'افتح' },
  es: { title: 'De tu planeta al borde de lo que se puede ver', sub: 'Cada parada se aleja miles o millones de veces. Empieza donde quieras: la vista 3D se abre allí.', cta: 'Abrir' },
  zh: { title: '从你的行星到可见范围的边缘', sub: '每一站都会缩小数千到数百万倍。从任何一站开始：三维视图会在那里打开。', cta: '打开' },
}

export default function JourneyPreview({ locale }: { locale: Locale }) {
  const key = locale === 'ar' || locale === 'es' || locale === 'zh' ? locale : 'en'
  const stops = STOPS[key]
  const head = HEAD[key]
  return (
    <section aria-labelledby="journey-heading" className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 id="journey-heading" className="text-3xl font-bold text-white sm:text-4xl">
        {head.title}
      </h2>
      <p className="mt-3 max-w-2xl text-lg text-gray-300">{head.sub}</p>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stops.map((stop, i) => (
          <li key={stop.id}>
            {/* The explorer is a separate client bundle: a plain link keeps its #stop on arrival. */}
            <a
              href={`/universe#${stop.id}`}
              className="group block h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-purple-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/explorer/${stop.id}.jpg`}
                  alt=""
                  loading="lazy"
                  width={720}
                  height={456}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2 py-0.5 font-mono text-[11px] text-gray-200">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-purple-300">{stop.scale}</p>
                <h3 className="mt-1 text-lg font-semibold text-white">{stop.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-400">{stop.body}</p>
              </div>
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}
