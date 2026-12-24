'use client'

import Link from 'next/link'
import FactOfDay from '@/components/FactOfDay'
import SpaceFlightExperience from '@/components/SpaceFlightExperience'
import Opening, { REPLAY_EVENT } from '@/components/home/Opening'
import HorizonHero from '@/components/home/HorizonHero'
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
      ['/play/spectrum', 'Starlight detective', 'Read the dark lines in starlight to find what a star is made of.'],
      ['/play', 'Space games', 'Sling a probe around planets, or ride a beam of light to Neptune.'],
      ['/passport', 'Space passport', 'Collect stamps from the experiences you finish. Kept on this device.'],
      ['/tools/birthday-moon', 'The Moon on your birthday', 'See it as it was the day you were born, and keep the picture.'],
      ['/half', 'Your half of the sky', 'What is above your horizon now, and what Earth is hiding.'],
      ['/light-now', 'The light arriving now', 'How old the light is from the Moon, the planets and the stars.'],
      ['/day-on-another-world', 'A day on another world', 'Watch the Sun cross the sky of Mars, Titan or Pluto, and see what you would weigh.'],
      ['/what-if', 'What if?', 'Move Earth, move the Moon, or squeeze the Sun into a black hole. The physics is worked out live.'],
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
      ['/play/spectrum', 'محقق ضوء النجوم', 'اقرأ الخطوط الداكنة في ضوء النجم لتعرف ممّ يتكون.'],
      ['/passport', 'جواز الفضاء', 'اجمع أختام التجارب التي تنهيها. تُحفظ على هذا الجهاز.'],
      ['/tools/birthday-moon', 'القمر يوم ولادتك', 'شاهده كما كان يوم ولدت، واحفظ صورته.'],
      ['/tools/age-on-other-planets', 'عمرك على الكواكب', 'كم عمرك على المريخ أو عطارد؟'],
      ['/questions', 'أسئلة الفضاء', 'كم يستغرق السفر إلى المريخ؟ وماذا في الثقب الأسود؟ إجابات قصيرة مع المصادر.'],
      ['/half', 'نصف سمائك', 'ما فوق أفقك الآن، وما تخفيه الأرض.'],
      ['/light-now', 'الضوء الذي يصل الآن', 'كم عمر ضوء القمر والكواكب والنجوم.'],
      ['/day-on-another-world', 'يوم على عالم آخر', 'شاهد الشمس تعبر سماء المريخ أو تيتان أو بلوتو، واعرف كم تزن هناك.'],
      ['/what-if', 'ماذا لو؟', 'حرّك الأرض أو القمر، أو اضغط الشمس حتى تصير ثقبًا أسود. الفيزياء تُحسب أمامك.'],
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
      ['/play/spectrum', 'Detective de la luz estelar', 'Lee las líneas oscuras de la luz de una estrella para saber de qué está hecha. Por ahora en inglés.'],
      ['/play', 'Juegos espaciales', 'Lanza una sonda alrededor de planetas, o viaja en un rayo de luz hasta Neptuno.'],
      ['/passport', 'Pasaporte espacial', 'Reúne sellos de las experiencias que termines. Se guardan en este dispositivo.'],
      ['/tools/birthday-moon', 'La Luna el día de tu nacimiento', 'Mírala como estaba el día en que naciste y guarda la imagen.'],
      ['/half', 'Tu mitad del cielo', 'Qué hay ahora sobre tu horizonte, y qué oculta la Tierra.'],
      ['/light-now', 'La luz que llega ahora', 'Qué edad tiene la luz de la Luna, los planetas y las estrellas.'],
      ['/day-on-another-world', 'Un día en otro mundo', 'Mira el Sol cruzar el cielo de Marte, Titán o Plutón, y descubre cuánto pesarías.'],
      ['/what-if', '¿Y si…?', 'Mueve la Tierra, mueve la Luna o comprime el Sol hasta hacerlo un agujero negro. La física se calcula en directo.'],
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
      ['/play/spectrum', '星光侦探', '读出星光中的暗线，判断恒星由什么构成。目前为英文。'],
      ['/play', '太空游戏', '让探测器绕行星飞行，或乘着一束光前往海王星。目前为英文。'],
      ['/passport', '太空护照', '收集你完成的体验印章。保存在这台设备上。'],
      ['/tools/birthday-moon', '你出生那天的月亮', '看看你出生那天月亮的样子。目前为英文。'],
      ['/half', '你的半边天空', '此刻地平线之上有什么，地球又挡住了什么。'],
      ['/light-now', '此刻到达的光', '月亮、行星和恒星的光有多老。'],
      ['/day-on-another-world', '在另一个世界的一天', '看太阳划过火星、土卫六或冥王星的天空，看看你在那里有多重。'],
      ['/what-if', '如果……会怎样？', '移动地球、移动月球，或把太阳压成黑洞。物理结果当场算出。'],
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

  const arrow = locale === 'ar' ? '←' : '→'
  const pad = (i: number) => String(i + 1).padStart(2, '0')

  return (
    <div className="relative pb-12 [&_h2]:font-display [&_h2]:font-medium [&_h2]:tracking-[-0.01em]">
      <Opening locale={locale} />
      {/* First screen: the real sky over the visitor, and one thing to do. */}
      <HorizonHero locale={locale} title={t.title} withBase={withBase} onTour={() => window.dispatchEvent(new Event(REPLAY_EVENT))} />

      <section aria-labelledby="half-heading" className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <h2 id="half-heading" className="max-w-3xl text-3xl text-white sm:text-5xl">{t.halfTitle}</h2>
        <p className="mt-4 max-w-2xl text-lg text-slate-300">{t.halfLead}</p>
        <ul className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-3">
          {t.halfCards.map(([href, title, body], i) => (
            <li key={href}>
              <Link href={withBase(href)} className="group block border-t border-starlight/30 pt-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-starlight">
                <span className="font-mono text-xs tracking-[0.2em] text-starlight/70">{pad(i)}</span>
                <span className="mt-3 block font-display text-2xl text-white transition-colors group-hover:text-starlight">
                  {title} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1 motion-reduce:transition-none">{arrow}</span>
                </span>
                <span className="mt-3 block leading-relaxed text-slate-300">{body}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <SkyWindow locale={locale} />

      <JourneyPreview locale={locale} />

      {/* The numbers behind the explorer, from public/data/cosmos/summary.json. */}
      <section aria-labelledby="data-heading" className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="border-t border-white/10 pt-10">
          <h2 id="data-heading" className="max-w-3xl text-3xl text-white sm:text-5xl">{t.dataTitle}</h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">{t.dataSub}</p>
          <dl className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {t.stats.map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span dir="ltr" className="block font-display text-5xl text-starlight sm:text-6xl">{value}</span>
                  <span className="mt-2 block text-slate-400">{label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <MysteryPreview locale={locale} />

      <RightNowInSpace locale={locale} />

      <ComingUp locale={locale} />

      <TwoDates locale={locale} />

      {/* Today: the sky computed for now, and the fact of the day. */}
      <section aria-labelledby="today-heading" className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <h2 id="today-heading" className="text-3xl text-white sm:text-5xl">{t.todayTitle}</h2>
        <TodayStrip locale={locale} />
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <RightNow locale={locale} />
          <FactOfDay locale={locale} />
        </div>
        <div className="mt-6">
          <DailyDiscovery compact showJump={false} locale={locale} />
        </div>
      </section>

      <section id="topics" aria-labelledby="topics-heading" className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-10">
          <div>
            <h2 id="topics-heading" className="text-3xl text-white sm:text-5xl">{t.topicsTitle}</h2>
            <p className="mt-4 text-lg text-slate-300">{t.topicsSub}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button type="button" onClick={() => { window.location.href = getRandomJump().url }} className="text-starlight underline decoration-starlight/40 underline-offset-4 hover:decoration-starlight focus:outline-none focus-visible:ring-2 focus-visible:ring-starlight">
              {t.surprise}
            </button>
            <Link href={withBase('/all-pages')} className="text-starlight underline decoration-starlight/40 underline-offset-4 hover:decoration-starlight">
              {t.allPages}
            </Link>
          </div>
        </div>
        <ul className="mt-8 columns-2 gap-x-12 md:columns-3 lg:columns-4">
          {topics.map((topic) => (
            <li key={topic.href} className="break-inside-avoid border-b border-white/10">
              <Link href={withBase(topic.href)} className="group flex items-baseline justify-between gap-3 py-3 text-lg text-slate-100 transition-colors hover:text-starlight focus:outline-none focus-visible:ring-2 focus-visible:ring-starlight" title={locale === 'en' ? topic.summary : undefined}>
                {topic.name}
                <span aria-hidden="true" className="text-starlight opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{arrow}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="more-heading" className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <h2 id="more-heading" className="border-t border-white/10 pt-10 text-3xl text-white sm:text-5xl">{t.moreTitle}</h2>
        <ul className="mt-8 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {t.more.map(([href, title, body]) => (
            <li key={href} className="border-b border-white/10">
              {/* HalfMap is a separate app (full page load); the others are site pages. */}
              <a href={withBase(href)} className="group block py-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-starlight">
                <span className="block text-lg font-semibold text-white transition-colors group-hover:text-starlight">{title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-slate-400">{body}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <SpaceFlightExperience locale={locale} />
        </div>
        <div className="mt-8 max-w-sm"><ProgressTracker /></div>
      </section>
    </div>
  )
}
