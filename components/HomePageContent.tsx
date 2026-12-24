'use client'

import Link from 'next/link'
import FactOfDay from '@/components/FactOfDay'
import SpaceFlightExperience from '@/components/SpaceFlightExperience'
import Opening, { REPLAY_EVENT } from '@/components/home/Opening'
import JourneyPreview from '@/components/home/JourneyPreview'
import RightNow from '@/components/home/RightNow'
import ComingUp from '@/components/home/ComingUp'
import SkyWindow from '@/components/home/SkyWindow'
import TwoDates from '@/components/home/TwoDates'
import MysteryPreview from '@/components/home/MysteryPreview'
import RightNowInSpace from '@/components/home/RightNowInSpace'
import ProgressTracker from '@/components/platform/ProgressTracker'
import TodayStrip from '@/components/home/TodayStrip'
import DailyDiscovery from '@/components/discovery/DailyDiscovery'
import { arabicHref } from '@/lib/arabicHref'
import { pageHref } from '@/lib/locale'
import { getRandomJump } from '@/lib/jumpEngine'
import { getNavbarEntries, siteMap, type Locale } from '@/data/sitemap'
import summary from '@/public/data/cosmos/summary.json'

const n = new Intl.NumberFormat('en-US')

const COPY = {
  en: {
    eyebrow: 'HalfSPACE',
    title: 'You can only see half the sky. This is that half.',
    lead: `Earth hides half the universe from you at every moment. HalfSPACE shows the half above your city right now, how old the light is when it arrives, and then lets you fly from Earth past every planet, out among ${n.format(summary.stars)} real stars, to the edge of the observable universe.`,
    halfTitle: 'Your half of space',
    halfLead: 'The name is the idea: one sky, split by the horizon under your feet.',
    halfCards: [
      ['/half', 'Your half of the sky', 'Which planets and bright stars are above you now, and which are under your feet.'],
      ['/light-now', 'The light arriving now', 'The Moon as it was a second ago. The Sun as it was eight minutes ago. Andromeda as it was millions of years ago.'],
      ['/you-are-here', 'You are here', 'Your city, Earth, the Solar System, the Milky Way, and the observable universe, in one address.'],
    ] as [string, string, string][],
    start: 'Start exploring',
    topics: 'Browse topics',
    replay: 'Take a tour',
    surprise: 'Surprise me',
    moonAsk: 'When can I see the Moon here, and what will change tomorrow?',
    moonCta: 'See the Moon from my city',
    todayLink: 'Today in Space',
    sources: 'Planet positions: NASA JPL · Stars: SIMBAD and ESA Gaia · Exoplanets: NASA Exoplanet Archive · Galaxies: 2MASS Redshift Survey · Microwave sky: NASA WMAP',
    preview: 'Rendered live in your browser',
    dataTitle: 'Real data, not decoration',
    dataSub: 'What the explorer draws comes from catalogues and measurements. Where a model has to stand in, the view says so.',
    stats: [
      [n.format(summary.stars), 'stars and brown dwarfs, placed by measured parallax'],
      [n.format(summary.planets), `confirmed exoplanets around ${n.format(summary.planetHosts)} of them`],
      [n.format(summary.masers), 'star-forming regions tracing the Milky Way’s arms'],
      [n.format(summary.localGroupGalaxies), 'galaxies in and around the Local Group'],
      [n.format(summary.galaxies), 'galaxies mapped in 3D by the 2MASS survey'],
      ['10', 'worlds whose positions are computed for the moment you visit'],
    ] as [string, string][],
    todayTitle: 'Today',
    topicsTitle: 'Topics',
    topicsSub: 'Guides, facts and quizzes on every part of space.',
    allPages: 'All pages →',
    moreTitle: 'More ways to explore',
    more: [
      ['/journeys/earth-and-moon', 'Land on the Moon', 'A guided journey: fly the lander yourself, then design a better landing.'],
      ['/play/daily', 'Today’s challenge', 'Put five worlds, stars or discoveries in order. One new puzzle a day.'],
      ['/play/telescope', 'Telescope night', 'Find tonight’s Moon, planets and Orion from your city.'],
      ['/play/echo', 'Moon echo', 'Time a ping to the Moon and turn the delay into kilometres.'],
      ['/play', 'Space games', 'Sling a probe around planets, or ride a beam of light to Neptune.'],
      ['/passport', 'Space passport', 'Collect stamps from the experiences you finish. Kept on this device.'],
      ['/tools/birthday-moon', 'The Moon on your birthday', 'See it as it was the day you were born, and keep the picture.'],
      ['/half', 'Your half of the sky', 'What is above your horizon now, and what Earth is hiding.'],
      ['/light-now', 'The light arriving now', 'How old the light is from the Moon, the planets and the stars.'],
      ['/you-are-here', 'You are here', 'Your address in the universe, starting from your city.'],
      ['/tonight', 'Tonight’s sky', 'Which planets are up from your city, when, and where to look.'],
      ['/calendar', 'Astronomy calendar', 'Eclipses, meteor showers, full Moons and planets at their best.'],
      ['/tools', 'Astronomy tools', 'Orbit, redshift and time dilation calculators, with the science explained.'],
      ['/space/os', 'HalfSpace OS', 'Physics lab, graphs, notebook and more, side by side. Your projects are saved.'],
      ['/questions', 'Space questions, answered', 'How long to get to Mars? What is in a black hole? Short answers, with sources.'],
      ['/space-journey', 'Space Journey', 'A guided, story-led tour through the cosmos.'],
      ['/halfmap', 'HalfMap', 'Zoom from orbit down to the streets of any place on Earth.'],
    ] as [string, string, string][],
  },
  ar: {
    eyebrow: 'HalfSPACE',
    title: 'لا ترى إلا نصف السماء. وهذا هو ذلك النصف.',
    halfTitle: 'نصفك من الفضاء',
    halfLead: 'الاسم هو الفكرة: سماء واحدة يقسمها الأفق تحت قدميك.',
    halfCards: [
      ['/half', 'نصف سمائك', 'أي الكواكب والنجوم اللامعة فوقك الآن، وأيها تحت قدميك.'],
      ['/light-now', 'الضوء الذي يصل الآن', 'القمر كما كان قبل ثانية. والشمس كما كانت قبل ثماني دقائق. والمرأة المسلسلة كما كانت قبل ملايين السنين.'],
      ['/you-are-here', 'أنت هنا', 'مدينتك والأرض والنظام الشمسي ودرب التبانة والكون المرئي، في عنوان واحد.'],
    ] as [string, string, string][],
    lead: `تخفي الأرض عنك نصف الكون في كل لحظة. يعرض HalfSPACE النصف الذي فوق مدينتك الآن، وعمر الضوء حين يصل، ثم يدعك تحلّق من الأرض متجاوزًا كل الكواكب، بين ${n.format(summary.stars)} نجمًا حقيقيًا، حتى حافة الكون المرئي.`,
    start: 'ابدأ الاستكشاف',
    topics: 'تصفّح الموضوعات',
    replay: 'خذ جولة',
    surprise: 'فاجئني',
    moonAsk: 'متى أرى القمر هنا، وما الذي سيتغير غدًا؟',
    moonCta: 'أرني القمر من مدينتي',
    todayLink: 'اليوم في الفضاء',
    sources: 'مواقع الكواكب: مختبر الدفع النفاث (ناسا) · النجوم: SIMBAD ومهمة غايا · الكواكب الخارجية: أرشيف ناسا · المجرات: مسح 2MASS · سماء الموجات الدقيقة: WMAP (ناسا)',
    preview: 'يُرسم مباشرة في متصفحك',
    dataTitle: 'بيانات حقيقية، لا زخرفة',
    dataSub: 'ما يرسمه المستكشف مأخوذ من الفهارس والقياسات. وحيث يحلّ نموذج محلّها، يذكر العرض ذلك.',
    stats: [
      [n.format(summary.stars), 'نجمًا وقزمًا بنيًا في مواقعها المقيسة'],
      [n.format(summary.planets), `كوكبًا خارجيًا مؤكدًا حول ${n.format(summary.planetHosts)} منها`],
      [n.format(summary.masers), 'منطقة تكوّن نجمي ترسم أذرع درب التبانة'],
      [n.format(summary.localGroupGalaxies), 'مجرة في المجموعة المحلية وحولها'],
      [n.format(summary.galaxies), 'مجرة في خريطة ثلاثية الأبعاد من مسح 2MASS'],
      ['10', 'عوالم تُحسب مواقعها للحظة زيارتك'],
    ] as [string, string][],
    todayTitle: 'اليوم',
    topicsTitle: 'الموضوعات',
    topicsSub: 'أدلة وحقائق واختبارات عن كل جزء من الفضاء.',
    allPages: '← كل الصفحات',
    moreTitle: 'طرق أخرى للاستكشاف',
    more: [
      ['/journeys/earth-and-moon', 'اهبط على القمر', 'رحلة مرشدة: قُد المركبة بنفسك ثم صمّم هبوطًا أفضل.'],
      ['/play/daily', 'تحدي اليوم', 'رتّب خمسة عوالم أو نجوم أو اكتشافات. لغز جديد كل يوم.'],
      ['/play/telescope', 'ليلة التلسكوب', 'اعثر على قمر الليلة والكواكب والجبار من مدينتك.'],
      ['/play/echo', 'صدى القمر', 'احسب زمن الإشارة إلى القمر وحوّل التأخير إلى كيلومترات.'],
      ['/passport', 'جواز الفضاء', 'اجمع أختام التجارب التي تنهيها. تُحفظ على هذا الجهاز.'],
      ['/tools/birthday-moon', 'القمر يوم ولادتك', 'شاهده كما كان يوم ولدت، واحفظ صورته.'],
      ['/tools/age-on-other-planets', 'عمرك على الكواكب', 'كم عمرك على المريخ أو عطارد؟'],
      ['/questions', 'أسئلة الفضاء', 'كم يستغرق السفر إلى المريخ؟ وماذا في الثقب الأسود؟ إجابات قصيرة مع المصادر.'],
      ['/half', 'نصف سمائك', 'ما فوق أفقك الآن، وما تخفيه الأرض.'],
      ['/light-now', 'الضوء الذي يصل الآن', 'كم عمر ضوء القمر والكواكب والنجوم.'],
      ['/you-are-here', 'أنت هنا', 'عنوانك في الكون، بدءًا من مدينتك.'],
      ['/tonight', 'سماء الليلة', 'أي الكواكب تظهر من مدينتك، ومتى، وأين تنظر.'],
      ['/calendar', 'التقويم الفلكي', 'الكسوف والخسوف وزخات الشهب ومواعيد البدر.'],
      ['/space/os', 'HalfSpace OS', 'مختبر فيزياء ورسوم بيانية ودفتر ملاحظات جنبًا إلى جنب، مع حفظ مشاريعك (بالإنجليزية).'],
      ['/experiences', 'تجارب تفاعلية', 'محاكاة ومختبرات وألعاب مبنية على فيزياء حقيقية.'],
      ['/space-journey', 'رحلة الفضاء', 'جولة مُرشدة تحكي قصة الكون.'],
      ['/halfmap', 'HalfMap', 'اقترب من المدار حتى شوارع أي مكان على الأرض.'],
    ] as [string, string, string][],
  },
  es: {
    eyebrow: 'HalfSPACE',
    title: 'Solo puedes ver la mitad del cielo. Esta es esa mitad.',
    halfTitle: 'Tu mitad del espacio',
    halfLead: 'El nombre es la idea: un cielo, partido por el horizonte bajo tus pies.',
    halfCards: [
      ['/half', 'Tu mitad del cielo', 'Qué planetas y estrellas brillantes están sobre ti ahora, y cuáles bajo tus pies.'],
      ['/light-now', 'La luz que llega ahora', 'La Luna como era hace un segundo. El Sol como era hace ocho minutos. Andrómeda como era hace millones de años.'],
      ['/you-are-here', 'Estás aquí', 'Tu ciudad, la Tierra, el Sistema Solar, la Vía Láctea y el universo observable, en una dirección.'],
    ] as [string, string, string][],
    lead: `La Tierra te oculta la mitad del universo en cada momento. HalfSPACE muestra la mitad que está sobre tu ciudad ahora, qué edad tiene la luz cuando llega, y luego te deja volar desde la Tierra más allá de cada planeta, entre ${n.format(summary.stars)} estrellas reales, hasta el borde del universo observable.`,
    start: 'Empieza a explorar',
    topics: 'Ver temas',
    replay: 'Hacer un recorrido',
    surprise: 'Sorpréndeme',
    moonAsk: '¿Cuándo puedo ver la Luna aquí, y qué cambiará mañana?',
    moonCta: 'Ver la Luna desde mi ciudad',
    todayLink: 'Hoy en el espacio',
    sources: 'Posiciones de los planetas: NASA JPL · Estrellas: SIMBAD y ESA Gaia · Exoplanetas: archivo de la NASA · Galaxias: sondeo 2MASS · Cielo de microondas: NASA WMAP',
    preview: 'Dibujado en directo en tu navegador',
    dataTitle: 'Datos reales, no decoración',
    dataSub: 'Lo que dibuja el explorador sale de catálogos y mediciones. Donde hace falta un modelo, la vista lo dice.',
    stats: [
      [n.format(summary.stars), 'estrellas y enanas marrones, situadas por paralaje medida'],
      [n.format(summary.planets), `exoplanetas confirmados alrededor de ${n.format(summary.planetHosts)} de ellas`],
      [n.format(summary.masers), 'regiones de formación estelar que trazan los brazos de la Vía Láctea'],
      [n.format(summary.localGroupGalaxies), 'galaxias en el Grupo Local y a su alrededor'],
      [n.format(summary.galaxies), 'galaxias cartografiadas en 3D por el sondeo 2MASS'],
      ['10', 'mundos cuyas posiciones se calculan para el momento de tu visita'],
    ] as [string, string][],
    todayTitle: 'Hoy',
    topicsTitle: 'Temas',
    topicsSub: 'Guías, datos y preguntas sobre cada parte del espacio.',
    allPages: 'Todas las páginas →',
    moreTitle: 'Más formas de explorar',
    more: [
      ['/journeys/earth-and-moon', 'Aterriza en la Luna', 'Un viaje guiado: pilota el módulo y luego diseña un aterrizaje mejor.'],
      ['/play/daily', 'El reto de hoy', 'Ordena cinco mundos, estrellas o descubrimientos. Un puzzle nuevo cada día.'],
      ['/play/telescope', 'Noche de telescopio', 'Encuentra la Luna, los planetas y Orión de esta noche desde tu ciudad.'],
      ['/play/echo', 'Eco lunar', 'Cronometra un pulso a la Luna y convierte el retraso en kilómetros.'],
      ['/play', 'Juegos espaciales', 'Lanza una sonda alrededor de planetas, o viaja en un rayo de luz hasta Neptuno.'],
      ['/passport', 'Pasaporte espacial', 'Reúne sellos de las experiencias que termines. Se guardan en este dispositivo.'],
      ['/tools/birthday-moon', 'La Luna el día de tu nacimiento', 'Mírala como estaba el día en que naciste y guarda la imagen.'],
      ['/half', 'Tu mitad del cielo', 'Qué hay ahora sobre tu horizonte, y qué oculta la Tierra.'],
      ['/light-now', 'La luz que llega ahora', 'Qué edad tiene la luz de la Luna, los planetas y las estrellas.'],
      ['/you-are-here', 'Estás aquí', 'Tu dirección en el universo, empezando por tu ciudad.'],
      ['/tonight', 'El cielo de esta noche', 'Qué planetas se ven desde tu ciudad, cuándo y hacia dónde mirar.'],
      ['/calendar', 'Calendario astronómico', 'Eclipses, lluvias de meteoros, lunas llenas y planetas en su mejor momento.'],
      ['/tools', 'Herramientas de astronomía', 'Calculadoras de órbita, corrimiento al rojo y dilatación del tiempo. Por ahora en inglés.'],
      ['/space/os', 'HalfSpace OS', 'Laboratorio de física, gráficas y cuaderno. Por ahora en inglés.'],
      ['/questions', 'Preguntas del espacio, respondidas', '¿Cuánto se tarda en llegar a Marte? ¿Qué hay en un agujero negro? Respuestas cortas, con fuentes.'],
      ['/space-journey', 'Viaje espacial', 'Un recorrido guiado que cuenta la historia del cosmos.'],
      ['/halfmap', 'HalfMap', 'Acércate desde la órbita hasta las calles de cualquier lugar de la Tierra.'],
    ] as [string, string, string][],
  },
  zh: {
    eyebrow: 'HalfSPACE',
    title: '你只能看见半边天空。这里就是那一半。',
    halfTitle: '属于你的那一半太空',
    halfLead: '名字就是这个意思：同一片天空，被脚下的地平线分成两半。',
    halfCards: [
      ['/half', '你的半边天空', '此刻哪些行星和亮星在你上方，哪些在你脚下。'],
      ['/light-now', '此刻到达的光', '月亮是一秒前的样子。太阳是八分钟前的样子。仙女座星系是数百万年前的样子。'],
      ['/you-are-here', '你在这里', '你的城市、地球、太阳系、银河系和可观测宇宙，写成一个地址。'],
    ] as [string, string, string][],
    lead: `每一刻，地球都挡住宇宙的一半。HalfSPACE 显示此刻你城市上方的那一半、光到达时有多老，然后让你从地球飞过每一颗行星，穿过 ${n.format(summary.stars)} 颗真实恒星，直到可观测宇宙的边缘。`,
    start: '开始探索',
    topics: '浏览主题',
    replay: '观看导览',
    surprise: '随便看看',
    moonAsk: '在这里何时能看到月亮，明天又会有什么变化？',
    moonCta: '从我的城市看月亮',
    todayLink: '今日太空',
    sources: '行星位置：NASA JPL · 恒星：SIMBAD 与 ESA 盖亚 · 系外行星：NASA 系外行星档案 · 星系：2MASS 红移巡天 · 微波天空：NASA WMAP',
    preview: '在你的浏览器中实时绘制',
    dataTitle: '真实数据，不是装饰',
    dataSub: '探索器所画的内容来自星表和测量。凡是需要模型代替的地方，画面都会说明。',
    stats: [
      [n.format(summary.stars), '恒星与褐矮星，按测得的视差放置'],
      [n.format(summary.planets), `颗已确认的系外行星，分布在其中 ${n.format(summary.planetHosts)} 颗周围`],
      [n.format(summary.masers), '处勾勒银河旋臂的恒星形成区'],
      [n.format(summary.localGroupGalaxies), '座本星系群内外的星系'],
      [n.format(summary.galaxies), '座由 2MASS 巡天绘制的三维星系'],
      ['10', '个在你访问这一刻计算位置的世界'],
    ] as [string, string][],
    todayTitle: '今天',
    topicsTitle: '主题',
    topicsSub: '关于太空各个部分的指南、事实与问题。',
    allPages: '全部页面 →',
    moreTitle: '更多探索方式',
    more: [
      ['/journeys/earth-and-moon', '登陆月球', '一段有引导的旅程：亲自驾驶着陆器，再设计一次更好的着陆。目前为英文。'],
      ['/play/daily', '今日挑战', '把五个世界、恒星或发现排好顺序。目前为英文。'],
      ['/play/telescope', '望远镜之夜', '从你的城市找到今晚的月亮、行星和猎户座。目前为英文。'],
      ['/play/echo', '月球回声', '测量信号往返月球的时间，再把延迟换成公里。目前为英文。'],
      ['/play', '太空游戏', '让探测器绕行星飞行，或乘着一束光前往海王星。目前为英文。'],
      ['/passport', '太空护照', '收集你完成的体验印章。保存在这台设备上。'],
      ['/tools/birthday-moon', '你出生那天的月亮', '看看你出生那天月亮的样子。目前为英文。'],
      ['/half', '你的半边天空', '此刻地平线之上有什么，地球又挡住了什么。'],
      ['/light-now', '此刻到达的光', '月亮、行星和恒星的光有多老。'],
      ['/you-are-here', '你在这里', '你在宇宙中的地址，从你的城市开始。'],
      ['/tonight', '今夜星空', '从你的城市能看到哪些行星、何时看、朝哪里看。'],
      ['/calendar', '天文日历', '日食、月食、流星雨、满月，以及行星最适合观看的时候。'],
      ['/tools', '天文工具', '轨道、红移和时间膨胀计算器。目前为英文。'],
      ['/space/os', 'HalfSpace OS', '物理实验室、图表和笔记本。目前为英文。'],
      ['/questions', '太空问题与解答', '去火星要多久？黑洞里有什么？简短答案，并附来源。'],
      ['/space-journey', '太空之旅', '一段讲述宇宙故事的引导游览。目前为英文。'],
      ['/halfmap', 'HalfMap', '从轨道一直放大到地球上任何地方的街道。'],
    ] as [string, string, string][],
  },
}

export default function HomePageContent({ locale = 'en', basePath = '' }: { locale: Locale; basePath: string }) {
  const t = COPY[locale] ?? COPY.en
  const withBase = (href: string) => {
    if (!basePath || !href.startsWith('/')) return href
    if (locale === 'ar') return arabicHref(href)
    return pageHref(href, locale)
  }
  const topics = getNavbarEntries(locale).map((entry) => ({
    ...entry,
    summary: siteMap.find((page) => page.href === entry.href)?.summary,
  }))

  return (
    <div className="relative pb-12">
      <Opening locale={locale} />
      {/* Hero: what HalfSpace is, and the one thing to do first. */}
      <section className="relative overflow-hidden" aria-labelledby="home-title">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(88,28,135,0.35),transparent_60%),radial-gradient(ellipse_at_20%_80%,rgba(30,64,175,0.25),transparent_55%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-32 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:px-8 lg:pb-20 lg:pt-36">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-300">{t.eyebrow}</p>
            <h1 id="home-title" className="mt-4 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              {t.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-300">{t.lead}</p>
            <p className="mt-6 max-w-xl text-xl font-semibold text-white">{t.moonAsk}</p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <Link
                href={withBase('/moon-phases')}
                className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-7 py-4 text-lg font-semibold text-white shadow-lg shadow-purple-900/40 transition-colors hover:from-purple-500 hover:to-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
              >
                {t.moonCta} <span aria-hidden="true">{locale === 'ar' ? '←' : '→'}</span>
              </Link>
              <Link
                href={withBase('/today')}
                className="rounded-xl border border-white/15 px-6 py-4 text-base font-medium text-gray-200 transition-colors hover:border-purple-400/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
              >
                {t.todayLink}
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {/* The explorer is a separate client bundle without localized routes. */}
              <Link
                href="/universe"
                className="rounded-xl border border-white/15 px-6 py-4 text-base font-medium text-gray-200 transition-colors hover:border-purple-400/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
              >
                {t.start} <span aria-hidden="true">{locale === 'ar' ? '←' : '→'}</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  window.location.href = getRandomJump().url
                }}
                className="rounded-xl border border-white/15 px-6 py-4 text-base font-medium text-gray-200 transition-colors hover:border-purple-400/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
              >
                {t.surprise}
              </button>
              <a
                href="#topics"
                className="rounded-xl border border-white/15 px-6 py-4 text-base font-medium text-gray-200 transition-colors hover:border-purple-400/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
              >
                {t.topics}
              </a>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event(REPLAY_EVENT))}
                className="rounded-xl px-3 py-4 text-base font-medium text-gray-300 underline-offset-4 hover:text-white hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 motion-reduce:hidden"
              >
                {t.replay}
              </button>
            </div>
            <p className="mt-8 max-w-xl text-xs leading-relaxed text-gray-500">{t.sources}</p>
          </div>

          <Link
            href="/universe#earth"
            className="group relative block overflow-hidden rounded-3xl border border-white/10 bg-black shadow-2xl shadow-black/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            aria-label={t.start}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/explorer/earth.jpg"
              alt=""
              width={720}
              height={456}
              className="aspect-[16/10] w-full scale-[1.35] object-cover transition-transform duration-700 group-hover:scale-[1.42] motion-reduce:transition-none"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/85 to-transparent p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-purple-300">HalfSPACE Explorer</p>
                <p className="text-lg font-semibold text-white">{locale === 'ar' ? 'الأرض' : locale === 'es' ? 'La Tierra' : locale === 'zh' ? '地球' : 'Earth'} → {locale === 'ar' ? 'الكون المرئي' : locale === 'es' ? 'universo observable' : locale === 'zh' ? '可观测宇宙' : 'observable universe'}</p>
              </div>
              <span className="flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[11px] text-gray-200">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {t.preview}
              </span>
            </div>
          </Link>
        </div>
      </section>

      <section aria-labelledby="half-heading" className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 id="half-heading" className="text-2xl font-bold text-white sm:text-3xl">{t.halfTitle}</h2>
        <p className="mt-2 max-w-2xl text-gray-300">{t.halfLead}</p>
        <ul className="mt-6 grid gap-4 lg:grid-cols-3">
          {t.halfCards.map(([href, title, body]) => (
            <li key={href}>
              <Link
                href={withBase(href)}
                className="flex h-full flex-col rounded-3xl border border-purple-400/30 bg-gradient-to-br from-purple-950/50 to-blue-950/30 p-6 transition-colors hover:border-purple-300/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <span className="text-xl font-bold text-white">{title}</span>
                <span className="mt-2 text-sm leading-relaxed text-gray-300">{body}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <MysteryPreview locale={locale} />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="max-w-sm"><ProgressTracker /></div></div>
      <RightNowInSpace locale={locale} />

      <SkyWindow locale={locale} />

      <TwoDates locale={locale} />

      <ComingUp locale={locale} />

      <JourneyPreview locale={locale} />

      {/* The numbers behind the explorer, from public/data/cosmos/summary.json. */}
      <section aria-labelledby="data-heading" className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-purple-950/40 via-slate-950/40 to-blue-950/40 p-8 lg:p-10">
          <h2 id="data-heading" className="text-2xl font-bold text-white sm:text-3xl">
            {t.dataTitle}
          </h2>
          <p className="mt-2 max-w-2xl text-gray-300">{t.dataSub}</p>
          <dl className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.stats.map(([value, label]) => (
              <div key={label} className="border-s-2 border-purple-500/50 ps-4">
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span className="block font-mono text-3xl font-semibold text-white">{value}</span>
                  <span className="mt-1 block text-sm text-gray-400">{label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Today: the sky computed for now, and the fact of the day. */}
      <section aria-labelledby="today-heading" className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 id="today-heading" className="text-2xl font-bold text-white sm:text-3xl">
          {t.todayTitle}
        </h2>
        <TodayStrip locale={locale} />
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <RightNow locale={locale} />
          <FactOfDay locale={locale} />
        </div>
        <div className="mt-6">
          <DailyDiscovery compact showJump={false} locale={locale} />
        </div>
      </section>

      <section id="topics" aria-labelledby="topics-heading" className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="topics-heading" className="text-2xl font-bold text-white sm:text-3xl">
              {t.topicsTitle}
            </h2>
            <p className="mt-2 text-gray-300">{t.topicsSub}</p>
          </div>
          <Link href={withBase('/all-pages')} className="text-sm font-semibold text-purple-300 hover:text-purple-200">
            {t.allPages}
          </Link>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => (
            <li key={topic.href}>
              <Link
                href={withBase(topic.href)}
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-purple-400/50 hover:bg-white/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <span className="text-lg font-semibold text-white">
                  {topic.name} <span aria-hidden="true" className="text-purple-300 opacity-0 transition-opacity group-hover:opacity-100">{locale === 'ar' ? '←' : '→'}</span>
                </span>
                {topic.summary && locale === 'en' && <span className="mt-1 text-sm leading-relaxed text-gray-400">{topic.summary}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="more-heading" className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 id="more-heading" className="text-2xl font-bold text-white sm:text-3xl">
          {t.moreTitle}
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {t.more.map(([href, title, body]) => (
            <li key={href}>
              {/* HalfMap is a separate app (full page load); the others are site pages. */}
              <a
                href={withBase(href)}
                className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-purple-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <span className="text-lg font-semibold text-white">{title}</span>
                <span className="mt-1 text-sm text-gray-400">{body}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <SpaceFlightExperience locale={locale} />
        </div>
      </section>
    </div>
  )
}
