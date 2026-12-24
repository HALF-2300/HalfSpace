import type { Locale } from '@/lib/locale'
import type { SkyBody } from './astro.ts'

type Copy = {
  loading: string
  city: string
  here: string
  useLocation: string
  share: string
  time: string
  now: string
  noGeo: string
  finding: string
  noPlace: string
  copied: string
  guessed: (city: string) => string
  tonightHere: string
  tonightFrom: (city: string) => string
  nightOf: (day: string, sunset: string, sunrise: string, dark: string) => string
  dark: (from: string, to: string) => string
  notDark: string
  noSunset: string
  noSunrise: string
  moon: (phase: string, lit: number) => string
  rises: (time: string) => string
  sets: (time: string) => string
  hidesStars: string
  faintStars: string
  show: string
  visible: (from: string, to: string, best: string, where: string, height: string) => string
  hidden: string
  coming: string
  calendar: string
  shareTitle: string
  shareHere: string
  shareCity: (city: string, what: string) => string
  map: string
  zoomIn: string
  zoomOut: string
  figures: string
  names: string
  height: (alt: number) => string
}

export const SKY_COPY: Record<Locale, Copy> = {
  en: {
    loading: 'Working out your sky…',
    city: 'City',
    here: 'Your location',
    useLocation: 'Use my location',
    share: 'Share',
    time: 'Time of night',
    now: 'Now',
    noGeo: 'This browser can’t share a location. Please choose a city.',
    finding: 'Finding your location…',
    noPlace: 'Your location isn’t available. Please choose a city instead.',
    copied: 'Link copied.',
    guessed: (city) => `Showing ${city}, guessed from your time zone. Choose your city for exact times.`,
    tonightHere: 'What you can see tonight',
    tonightFrom: (city) => `What you can see from ${city} tonight`,
    nightOf: (day, sunset, sunrise, dark) => `Night of ${day}. Sunset ${sunset}, sunrise ${sunrise}. ${dark} Times are local.`,
    dark: (from, to) => `Fully dark from ${from} to ${to}.`,
    notDark: 'It does not get fully dark.',
    noSunset: 'The Sun does not set here today.',
    noSunrise: 'The Sun does not rise here today.',
    moon: (phase, lit) => `Moon: ${phase}, ${lit}% lit`,
    rises: (time) => `Rises ${time}. `,
    sets: (time) => `Sets ${time}. `,
    hidesStars: 'Its light hides faint stars.',
    faintStars: 'Good for seeing faint stars.',
    show: 'Show in the sky',
    visible: (from, to, best, where, height) => `Visible ${from} to ${to}. Best at ${best}: look ${where}, ${height}.`,
    hidden: 'Not visible tonight (too close to the Sun, too low, or below the horizon while it is dark): ',
    coming: 'Coming up',
    calendar: 'Full calendar →',
    shareTitle: 'Tonight’s sky',
    shareHere: 'See what’s in your night sky tonight',
    shareCity: (city, what) => `Tonight over ${city}: ${what}`,
    map: 'Map of the night sky. Use the arrow keys to look around. The list on this page describes what is visible.',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    figures: 'Constellations',
    names: 'Names',
    height: (alt) => (alt < 15 ? 'very low' : alt < 35 ? 'low' : alt < 60 ? 'halfway up' : 'high up'),
  },
  ar: {
    loading: 'جارٍ حساب سمائك…',
    city: 'المدينة',
    here: 'موقعك',
    useLocation: 'استخدم موقعي',
    share: 'شارك',
    time: 'وقت الليل',
    now: 'الآن',
    noGeo: 'هذا المتصفح لا يشارك الموقع. اختر مدينة.',
    finding: 'جارٍ تحديد موقعك…',
    noPlace: 'موقعك غير متاح. اختر مدينة بدلًا منه.',
    copied: 'نُسخ الرابط.',
    guessed: (city) => `تُعرض ${city}، تخمينًا من منطقتك الزمنية. اختر مدينتك للمواعيد الدقيقة.`,
    tonightHere: 'ما يمكنك رؤيته الليلة',
    tonightFrom: (city) => `ما يمكنك رؤيته من ${city} الليلة`,
    nightOf: (day, sunset, sunrise, dark) => `ليلة ${day}. الغروب ${sunset}، والشروق ${sunrise}. ${dark} المواعيد بالتوقيت المحلي.`,
    dark: (from, to) => `الظلام التام من ${from} إلى ${to}.`,
    notDark: 'لا يحل الظلام التام هنا.',
    noSunset: 'الشمس لا تغرب هنا اليوم.',
    noSunrise: 'الشمس لا تشرق هنا اليوم.',
    moon: (phase, lit) => `القمر: ${phase}، مضاء بنسبة ${lit}٪`,
    rises: (time) => `يشرق ${time}. `,
    sets: (time) => `يغرب ${time}. `,
    hidesStars: 'ضوؤه يخفي النجوم الخافتة.',
    faintStars: 'مناسب لرؤية النجوم الخافتة.',
    show: 'أظهره في السماء',
    visible: (from, to, best, where, height) => `ظاهر من ${from} إلى ${to}. أفضل وقت ${best}: انظر ${where}، ${height}.`,
    hidden: 'غير ظاهر الليلة (قريب جدًا من الشمس، أو منخفض، أو تحت الأفق وقت الظلام): ',
    coming: 'القادم',
    calendar: 'التقويم كاملًا ←',
    shareTitle: 'سماء الليلة',
    shareHere: 'شاهد ما في سمائك الليلة',
    shareCity: (city, what) => `الليلة فوق ${city}: ${what}`,
    map: 'خريطة سماء الليل. استخدم الأسهم للنظر حولك. القائمة في هذه الصفحة تصف ما هو ظاهر.',
    zoomIn: 'قرّب',
    zoomOut: 'بعّد',
    figures: 'الكوكبات',
    names: 'الأسماء',
    height: (alt) => (alt < 15 ? 'منخفض جدًا' : alt < 35 ? 'منخفض' : alt < 60 ? 'في منتصف السماء' : 'عالٍ'),
  },
  es: {
    loading: 'Calculando tu cielo…',
    city: 'Ciudad',
    here: 'Tu ubicación',
    useLocation: 'Usar mi ubicación',
    share: 'Compartir',
    time: 'Hora de la noche',
    now: 'Ahora',
    noGeo: 'Este navegador no puede compartir la ubicación. Elige una ciudad.',
    finding: 'Buscando tu ubicación…',
    noPlace: 'Tu ubicación no está disponible. Elige una ciudad.',
    copied: 'Enlace copiado.',
    guessed: (city) => `Se muestra ${city}, deducida de tu zona horaria. Elige tu ciudad para horas exactas.`,
    tonightHere: 'Lo que puedes ver esta noche',
    tonightFrom: (city) => `Lo que puedes ver desde ${city} esta noche`,
    nightOf: (day, sunset, sunrise, dark) => `Noche del ${day}. Puesta de Sol ${sunset}, salida ${sunrise}. ${dark} Las horas son locales.`,
    dark: (from, to) => `Oscuridad total de ${from} a ${to}.`,
    notDark: 'Aquí no llega a oscurecer del todo.',
    noSunset: 'El Sol no se pone aquí hoy.',
    noSunrise: 'El Sol no sale aquí hoy.',
    moon: (phase, lit) => `Luna: ${phase}, ${lit}% iluminada`,
    rises: (time) => `Sale ${time}. `,
    sets: (time) => `Se pone ${time}. `,
    hidesStars: 'Su luz oculta las estrellas débiles.',
    faintStars: 'Buena para ver estrellas débiles.',
    show: 'Mostrar en el cielo',
    visible: (from, to, best, where, height) => `Visible de ${from} a ${to}. Mejor a las ${best}: mira al ${where}, ${height}.`,
    hidden: 'No visibles esta noche (demasiado cerca del Sol, demasiado bajas o bajo el horizonte mientras está oscuro): ',
    coming: 'Próximamente',
    calendar: 'Calendario completo →',
    shareTitle: 'El cielo de esta noche',
    shareHere: 'Mira qué hay en tu cielo esta noche',
    shareCity: (city, what) => `Esta noche sobre ${city}: ${what}`,
    map: 'Mapa del cielo nocturno. Usa las flechas para mirar alrededor. La lista de esta página describe lo visible.',
    zoomIn: 'Acercar',
    zoomOut: 'Alejar',
    figures: 'Constelaciones',
    names: 'Nombres',
    height: (alt) => (alt < 15 ? 'muy bajo' : alt < 35 ? 'bajo' : alt < 60 ? 'a media altura' : 'alto'),
  },
  zh: {
    loading: '正在计算你的天空…',
    city: '城市',
    here: '你的位置',
    useLocation: '使用我的位置',
    share: '分享',
    time: '夜间时刻',
    now: '现在',
    noGeo: '此浏览器无法分享位置。请选择城市。',
    finding: '正在查找你的位置…',
    noPlace: '无法获得你的位置。请改选城市。',
    copied: '链接已复制。',
    guessed: (city) => `正在显示 ${city}，这是根据时区推测的。选择你的城市可得到准确时间。`,
    tonightHere: '今晚你能看到什么',
    tonightFrom: (city) => `今晚从${city}能看到什么`,
    nightOf: (day, sunset, sunrise, dark) => `${day}的夜晚。日落 ${sunset}，日出 ${sunrise}。${dark} 时间为当地时间。`,
    dark: (from, to) => `完全黑暗从 ${from} 到 ${to}。`,
    notDark: '这里不会完全变黑。',
    noSunset: '今天这里太阳不落。',
    noSunrise: '今天这里太阳不升。',
    moon: (phase, lit) => `月球：${phase}，照亮 ${lit}%`,
    rises: (time) => `${time} 升起。`,
    sets: (time) => `${time} 落下。`,
    hidesStars: '月光会遮住暗星。',
    faintStars: '适合观看暗星。',
    show: '在天空中显示',
    visible: (from, to, best, where, height) => `${from} 到 ${to} 可见。最佳时刻 ${best}：朝${where}看，${height}。`,
    hidden: '今晚看不见（离太阳太近、太低，或在天黑时位于地平线下）：',
    coming: '即将发生',
    calendar: '完整日历 →',
    shareTitle: '今夜星空',
    shareHere: '看看今晚你的夜空里有什么',
    shareCity: (city, what) => `今晚${city}上空：${what}`,
    map: '夜空地图。用方向键环顾。本页列表说明可见的天体。',
    zoomIn: '放大',
    zoomOut: '缩小',
    figures: '星座',
    names: '名称',
    height: (alt) => (alt < 15 ? '很低' : alt < 35 ? '偏低' : alt < 60 ? '半空' : '很高'),
  },
}

const PLANETS: Record<Locale, Record<string, string>> = {
  en: { mercury: 'Mercury', venus: 'Venus', mars: 'Mars', jupiter: 'Jupiter', saturn: 'Saturn', uranus: 'Uranus', neptune: 'Neptune', moon: 'Moon', sun: 'Sun' },
  ar: { mercury: 'عطارد', venus: 'الزهرة', mars: 'المريخ', jupiter: 'المشتري', saturn: 'زحل', uranus: 'أورانوس', neptune: 'نبتون', moon: 'القمر', sun: 'الشمس' },
  es: { mercury: 'Mercurio', venus: 'Venus', mars: 'Marte', jupiter: 'Júpiter', saturn: 'Saturno', uranus: 'Urano', neptune: 'Neptuno', moon: 'Luna', sun: 'Sol' },
  zh: { mercury: '水星', venus: '金星', mars: '火星', jupiter: '木星', saturn: '土星', uranus: '天王星', neptune: '海王星', moon: '月球', sun: '太阳' },
}

const HOW: Record<Locale, Partial<Record<SkyBody, string>>> = {
  en: { mercury: 'Low in twilight. Clear horizon needed.', venus: 'The brightest of all. Hard to miss.', mars: 'Look for a steady orange point.', jupiter: 'Very bright. Binoculars show its moons.', saturn: 'Steady and yellowish. A small telescope shows the rings.', uranus: 'Binoculars and a star chart needed.', neptune: 'Telescope needed.' },
  ar: { mercury: 'منخفض في الشفق. يلزم أفق مكشوف.', venus: 'ألمعها كلها. يصعب تفويته.', mars: 'ابحث عن نقطة برتقالية ثابتة.', jupiter: 'ساطع جدًا. المنظار يُظهر أقماره.', saturn: 'ثابت ومائل إلى الصفرة. تلسكوب صغير يُظهر الحلقات.', uranus: 'يلزم منظار وخريطة نجوم.', neptune: 'يلزم تلسكوب.' },
  es: { mercury: 'Bajo en el crepúsculo. Hace falta un horizonte despejado.', venus: 'El más brillante de todos. Difícil de pasar por alto.', mars: 'Busca un punto naranja fijo.', jupiter: 'Muy brillante. Unos prismáticos muestran sus lunas.', saturn: 'Fijo y amarillento. Un telescopio pequeño muestra los anillos.', uranus: 'Hacen falta prismáticos y una carta del cielo.', neptune: 'Hace falta un telescopio.' },
  zh: { mercury: '黄昏时很低，需要开阔的地平线。', venus: '所有行星中最亮，很难错过。', mars: '寻找一个稳定的橙色光点。', jupiter: '非常亮。双筒望远镜能看到它的卫星。', saturn: '稳定、偏黄。小型望远镜能看到光环。', uranus: '需要双筒望远镜和星图。', neptune: '需要望远镜。' },
}

const PHASES: Record<Locale, string[]> = {
  en: ['new Moon', 'waxing crescent', 'first quarter', 'waxing gibbous', 'full Moon', 'waning gibbous', 'last quarter', 'waning crescent'],
  ar: ['محاق', 'هلال متزايد', 'تربيع أول', 'أحدب متزايد', 'بدر', 'أحدب متناقص', 'تربيع أخير', 'هلال متناقص'],
  es: ['luna nueva', 'creciente', 'cuarto creciente', 'gibosa creciente', 'luna llena', 'gibosa menguante', 'cuarto menguante', 'menguante'],
  zh: ['新月', '娥眉月', '上弦月', '盈凸月', '满月', '亏凸月', '下弦月', '残月'],
}

const COMPASS: Record<Locale, string[]> = {
  en: ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'],
  ar: ['الشمال', 'الشمال الشرقي', 'الشرق', 'الجنوب الشرقي', 'الجنوب', 'الجنوب الغربي', 'الغرب', 'الشمال الغربي'],
  es: ['norte', 'noreste', 'este', 'sureste', 'sur', 'suroeste', 'oeste', 'noroeste'],
  zh: ['北方', '东北方', '东方', '东南方', '南方', '西南方', '西方', '西北方'],
}

export const SHOWER_NAME: Record<Locale, Record<string, string>> = {
  en: {},
  ar: { Quadrantids: 'الرباعيات', Lyrids: 'القيثاريات', 'Eta Aquariids': 'إيتا الدلويات', 'Southern Delta Aquariids': 'دلتا الدلويات الجنوبية', Perseids: 'البرشاويات', Orionids: 'الجباريات', Leonids: 'الأسديات', Geminids: 'التوأميات', Ursids: 'الدبيات' },
  es: { Quadrantids: 'Cuadrántidas', Lyrids: 'Líridas', 'Eta Aquariids': 'Eta Acuáridas', 'Southern Delta Aquariids': 'Delta Acuáridas del sur', Perseids: 'Perseidas', Orionids: 'Oriónidas', Leonids: 'Leónidas', Geminids: 'Gemínidas', Ursids: 'Úrsidas' },
  zh: { Quadrantids: '象限仪座流星雨', Lyrids: '天琴座流星雨', 'Eta Aquariids': '宝瓶座η流星雨', 'Southern Delta Aquariids': '宝瓶座δ南流星雨', Perseids: '英仙座流星雨', Orionids: '猎户座流星雨', Leonids: '狮子座流星雨', Geminids: '双子座流星雨', Ursids: '小熊座流星雨' },
}

const MOON_NAMES: Record<Locale, string[]> = {
  en: ['Wolf', 'Snow', 'Worm', 'Pink', 'Flower', 'Strawberry', 'Buck', 'Sturgeon', 'Harvest or Corn', 'Hunter’s', 'Beaver', 'Cold'],
  ar: ['الذئب', 'الثلج', 'الدودة', 'الوردي', 'الزهور', 'الفراولة', 'الوعل', 'الحفش', 'الحصاد', 'الصياد', 'القندس', 'البرد'],
  es: ['del Lobo', 'de la Nieve', 'del Gusano', 'Rosa', 'de las Flores', 'de la Fresa', 'del Ciervo', 'del Esturión', 'de la Cosecha', 'del Cazador', 'del Castor', 'Fría'],
  zh: ['狼月', '雪月', '虫月', '粉红月', '花月', '草莓月', '雄鹿月', '鲟鱼月', '收获月', '猎人月', '河狸月', '冷月'],
}

const EVENT: Record<Locale, { newMoon: string; newDetail: string; first: string; firstDetail: string; full: (name: string) => string; fullDetail: (km: string, close: boolean) => string; last: string; lastDetail: string; opposition: (planet: string) => string; oppositionDetail: (planet: string, extra: string) => string; farthest: (planet: string) => string; farthestDetail: (deg: string, evening: boolean) => string; pair: (a: string, b: string) => string; pairDetail: (deg: string, evening: boolean) => string; shower: (name: string) => string; showerDetail: (zhr: string, moon: string, note: string) => string; eclipse: (type: string, body: string) => string; binoculars: string; telescope: string; goodMoon: string; brightMoon: string }> = {
  en: { newMoon: 'New Moon', newDetail: 'No moonlight: the darkest nights of the month for faint stars and the Milky Way.', first: 'First quarter Moon', firstDetail: 'Half lit and high at sunset. Shadows along the middle show the craters well.', full: (name) => `Full Moon (${name})`, fullDetail: (km, close) => `${km} km away${close ? ': a supermoon, closer to Earth than usual' : ''}.`, last: 'Last quarter Moon', lastDetail: 'Rises around midnight, so evenings are dark.', opposition: (planet) => `${planet} at opposition`, oppositionDetail: (planet, extra) => `${planet} is opposite the Sun: up all night and at its brightest for the year${extra}.`, farthest: (planet) => `${planet} at its farthest from the Sun`, farthestDetail: (deg, evening) => `${deg}° from the Sun. Look ${evening ? 'west after sunset' : 'east before sunrise'}.`, pair: (a, b) => `${a} and ${b} close together`, pairDetail: (deg, evening) => `${deg}° apart. Look ${evening ? 'west after sunset' : 'east before sunrise'}.`, shower: (name) => `${name} meteor shower peaks`, showerDetail: (zhr, moon, note) => `Up to ${zhr} an hour in perfect conditions. Moon ${moon}% lit${note}.`, eclipse: (type, body) => `${type} ${body} eclipse`, binoculars: ' (binoculars needed)', telescope: ' (telescope needed)', goodMoon: ': good, dark skies', brightMoon: ': bright moonlight will hide many' },
  ar: { newMoon: 'محاق', newDetail: 'لا ضوء للقمر: أظلم ليالي الشهر للنجوم الخافتة ودرب التبانة.', first: 'تربيع أول', firstDetail: 'نصفه مضاء ومرتفع عند الغروب. الظلال في الوسط تُظهر الفوهات جيدًا.', full: (name) => `بدر (${name})`, fullDetail: (km, close) => `على بعد ${km} كم${close ? ': قمر عملاق، أقرب إلى الأرض من المعتاد' : ''}.`, last: 'تربيع أخير', lastDetail: 'يشرق نحو منتصف الليل، فتكون الأمسيات مظلمة.', opposition: (planet) => `${planet} في المقابلة`, oppositionDetail: (planet, extra) => `${planet} مقابل الشمس: ظاهر طوال الليل وفي أشد لمعانه هذا العام${extra}.`, farthest: (planet) => `${planet} في أبعد نقطة عن الشمس`, farthestDetail: (deg, evening) => `${deg}° عن الشمس. انظر ${evening ? 'غربًا بعد الغروب' : 'شرقًا قبل الشروق'}.`, pair: (a, b) => `${a} و${b} متقاربان`, pairDetail: (deg, evening) => `يبعدان ${deg}°. انظر ${evening ? 'غربًا بعد الغروب' : 'شرقًا قبل الشروق'}.`, shower: (name) => `ذروة زخة ${name}`, showerDetail: (zhr, moon, note) => `حتى ${zhr} في الساعة في ظروف مثالية. القمر مضاء بنسبة ${moon}٪${note}.`, eclipse: (type, body) => `${body} ${type}`, binoculars: ' (يلزم منظار)', telescope: ' (يلزم تلسكوب)', goodMoon: ': سماء مظلمة مناسبة', brightMoon: ': ضوء القمر الساطع سيخفي كثيرًا منها' },
  es: { newMoon: 'Luna nueva', newDetail: 'Sin luz de Luna: las noches más oscuras del mes para estrellas débiles y la Vía Láctea.', first: 'Luna en cuarto creciente', firstDetail: 'Media iluminada y alta al ponerse el Sol. Las sombras del centro muestran bien los cráteres.', full: (name) => `Luna llena (${name})`, fullDetail: (km, close) => `A ${km} km${close ? ': una superluna, más cerca de la Tierra de lo habitual' : ''}.`, last: 'Luna en cuarto menguante', lastDetail: 'Sale hacia medianoche, así que las tardes están oscuras.', opposition: (planet) => `${planet} en oposición`, oppositionDetail: (planet, extra) => `${planet} está opuesto al Sol: visible toda la noche y en su máximo brillo del año${extra}.`, farthest: (planet) => `${planet} en su máxima distancia al Sol`, farthestDetail: (deg, evening) => `A ${deg}° del Sol. Mira al ${evening ? 'oeste después de la puesta' : 'este antes del amanecer'}.`, pair: (a, b) => `${a} y ${b} muy juntos`, pairDetail: (deg, evening) => `Separados ${deg}°. Mira al ${evening ? 'oeste después de la puesta' : 'este antes del amanecer'}.`, shower: (name) => `Máximo de la lluvia de ${name}`, showerDetail: (zhr, moon, note) => `Hasta ${zhr} por hora en condiciones perfectas. Luna iluminada al ${moon}%${note}.`, eclipse: (type, body) => `Eclipse ${body} ${type}`, binoculars: ' (hacen falta prismáticos)', telescope: ' (hace falta un telescopio)', goodMoon: ': buen cielo oscuro', brightMoon: ': la luz brillante de la Luna ocultará muchos' },
  zh: { newMoon: '新月', newDetail: '没有月光：本月最暗的夜晚，适合看暗星和银河。', first: '上弦月', firstDetail: '一半被照亮，日落时较高。中间的阴影能清楚显示环形山。', full: (name) => `满月（${name}）`, fullDetail: (km, close) => `距离 ${km} 千米${close ? '：超级月亮，比平时更靠近地球' : ''}。`, last: '下弦月', lastDetail: '约在午夜升起，所以傍晚是暗的。', opposition: (planet) => `${planet}冲日`, oppositionDetail: (planet, extra) => `${planet}与太阳相对：整夜可见，也是一年中最亮的时候${extra}。`, farthest: (planet) => `${planet}离太阳最远`, farthestDetail: (deg, evening) => `距太阳 ${deg}°。${evening ? '日落后向西看' : '日出前向东看'}。`, pair: (a, b) => `${a}与${b}靠近`, pairDetail: (deg, evening) => `相距 ${deg}°。${evening ? '日落后向西看' : '日出前向东看'}。`, shower: (name) => `${name}极大`, showerDetail: (zhr, moon, note) => `理想条件下每小时最多 ${zhr} 颗。月球照亮 ${moon}%${note}。`, eclipse: (type, body) => `${body.replace('食', '')}${type}食`, binoculars: '（需要双筒望远镜）', telescope: '（需要望远镜）', goodMoon: '：夜空较暗，适合观测', brightMoon: '：明亮月光会遮住许多流星' },
}

const SEASON: Record<Locale, Record<string, [string, string]>> = {
  en: {},
  ar: { 'March equinox': ['الاعتدال الربيعي', 'الليل والنهار متساويان تقريبًا في كل مكان. يبدأ الربيع في الشمال والخريف في الجنوب.'], 'June solstice': ['الانقلاب الصيفي', 'أطول نهار في السنة في الشمال وأقصره في الجنوب.'], 'September equinox': ['الاعتدال الخريفي', 'الليل والنهار متساويان تقريبًا في كل مكان. يبدأ الخريف في الشمال والربيع في الجنوب.'], 'December solstice': ['الانقلاب الشتوي', 'أقصر نهار في السنة في الشمال وأطوله في الجنوب.'] },
  es: { 'March equinox': ['Equinoccio de marzo', 'El día y la noche duran casi lo mismo en todas partes. Empieza la primavera en el norte y el otoño en el sur.'], 'June solstice': ['Solsticio de junio', 'El día más largo del año en el norte y el más corto en el sur.'], 'September equinox': ['Equinoccio de septiembre', 'El día y la noche duran casi lo mismo en todas partes. Empieza el otoño en el norte y la primavera en el sur.'], 'December solstice': ['Solsticio de diciembre', 'El día más corto del año en el norte y el más largo en el sur.'] },
  zh: { 'March equinox': ['三月春分', '各地昼夜几乎等长。北半球进入春季，南半球进入秋季。'], 'June solstice': ['六月夏至', '北半球一年中白昼最长，南半球最短。'], 'September equinox': ['九月秋分', '各地昼夜几乎等长。北半球进入秋季，南半球进入春季。'], 'December solstice': ['十二月冬至', '北半球一年中白昼最短，南半球最长。'] },
}

const ECLIPSE_WHERE: Record<Locale, Record<string, string>> = {
  en: {},
  ar: {
    'The ring is seen along a path over southern Chile and Argentina, the Atlantic, and the coast of West Africa from Ivory Coast to Nigeria. A partial eclipse is seen from much of South America and the western and southern parts of Africa.': 'تُرى الحلقة على مسار فوق جنوب تشيلي والأرجنتين والمحيط الأطلسي وساحل غرب أفريقيا من ساحل العاج إلى نيجيريا. ويُرى كسوف جزئي من معظم أمريكا الجنوبية ومن غرب أفريقيا وجنوبها.',
    'Visible where the Moon is up: the Americas, Europe, Africa and much of Asia.': 'يُرى حيث يكون القمر فوق الأفق: الأمريكتان وأوروبا وأفريقيا ومعظم آسيا.',
    'Totality crosses the south of Spain, the north of Morocco, Algeria and Tunisia, Libya, Egypt, north-eastern Sudan, western Saudi Arabia including Mecca and Jeddah, Yemen and the tip of Somalia. Most of Europe, Africa and the Middle East, and South Asia, see a partial eclipse.': 'يعبر الكسوف الكلي جنوب إسبانيا وشمال المغرب والجزائر وتونس، وليبيا ومصر وشمال شرق السودان وغرب السعودية بما فيها مكة وجدة، واليمن وطرف الصومال. ويرى معظم أوروبا وأفريقيا والشرق الأوسط وجنوب آسيا كسوفًا جزئيًا.',
    'Visible where the Moon is up: the Pacific and the Americas.': 'يُرى حيث يكون القمر فوق الأفق: المحيط الهادئ والأمريكتان.',
    'Visible where the Moon is up: the Americas, Europe and Africa.': 'يُرى حيث يكون القمر فوق الأفق: الأمريكتان وأوروبا وأفريقيا.',
    'The ring is seen from Ecuador, Peru, Brazil, Suriname and French Guiana, then across the Atlantic to Portugal and Spain near sunset. A partial eclipse is seen from much of the Americas and western Europe and Africa.': 'تُرى الحلقة من الإكوادور وبيرو والبرازيل وسورينام وغويانا الفرنسية، ثم عبر الأطلسي إلى البرتغال وإسبانيا قرب الغروب. ويُرى كسوف جزئي من معظم الأمريكتين وغرب أوروبا وأفريقيا.',
    'Visible where the Moon is up: Africa, Asia and Australia, and parts of Europe at moonrise.': 'يُرى حيث يكون القمر فوق الأفق: أفريقيا وآسيا وأستراليا، وأجزاء من أوروبا عند شروق القمر.',
    'Totality crosses Australia from the Kimberley through the Northern Territory, south-west Queensland and New South Wales to Sydney, then the south of New Zealand. The rest of Australia, New Zealand and parts of south-east Asia see a partial eclipse.': 'يعبر الكسوف الكلي أستراليا من كيمبرلي عبر الإقليم الشمالي وجنوب غرب كوينزلاند ونيو ساوث ويلز إلى سيدني، ثم جنوب نيوزيلندا. ويرى باقي أستراليا ونيوزيلندا وأجزاء من جنوب شرق آسيا كسوفًا جزئيًا.',
    'Visible where the Moon is up: Europe and Africa in the evening, all of Asia, and Australia.': 'يُرى حيث يكون القمر فوق الأفق: أوروبا وأفريقيا مساءً، وكل آسيا، وأستراليا.',
  },
  es: {
    'The ring is seen along a path over southern Chile and Argentina, the Atlantic, and the coast of West Africa from Ivory Coast to Nigeria. A partial eclipse is seen from much of South America and the western and southern parts of Africa.': 'El anillo se ve a lo largo de un camino sobre el sur de Chile y Argentina, el Atlántico y la costa de África occidental, desde Costa de Marfil hasta Nigeria. Un eclipse parcial se ve desde gran parte de Sudamérica y el oeste y el sur de África.',
    'Visible where the Moon is up: the Americas, Europe, Africa and much of Asia.': 'Visible donde la Luna está arriba: las Américas, Europa, África y gran parte de Asia.',
    'Totality crosses the south of Spain, the north of Morocco, Algeria and Tunisia, Libya, Egypt, north-eastern Sudan, western Saudi Arabia including Mecca and Jeddah, Yemen and the tip of Somalia. Most of Europe, Africa and the Middle East, and South Asia, see a partial eclipse.': 'La totalidad cruza el sur de España, el norte de Marruecos, Argelia y Túnez, Libia, Egipto, el noreste de Sudán, el oeste de Arabia Saudí, incluidas La Meca y Yeda, Yemen y el extremo de Somalia. La mayor parte de Europa, África y Oriente Medio, y el sur de Asia, ven un eclipse parcial.',
    'Visible where the Moon is up: the Pacific and the Americas.': 'Visible donde la Luna está arriba: el Pacífico y las Américas.',
    'Visible where the Moon is up: the Americas, Europe and Africa.': 'Visible donde la Luna está arriba: las Américas, Europa y África.',
    'The ring is seen from Ecuador, Peru, Brazil, Suriname and French Guiana, then across the Atlantic to Portugal and Spain near sunset. A partial eclipse is seen from much of the Americas and western Europe and Africa.': 'El anillo se ve desde Ecuador, Perú, Brasil, Surinam y la Guayana Francesa, y luego a través del Atlántico hasta Portugal y España cerca de la puesta de Sol. Un eclipse parcial se ve desde gran parte de las Américas y el oeste de Europa y África.',
    'Visible where the Moon is up: Africa, Asia and Australia, and parts of Europe at moonrise.': 'Visible donde la Luna está arriba: África, Asia y Australia, y partes de Europa al salir la Luna.',
    'Totality crosses Australia from the Kimberley through the Northern Territory, south-west Queensland and New South Wales to Sydney, then the south of New Zealand. The rest of Australia, New Zealand and parts of south-east Asia see a partial eclipse.': 'La totalidad cruza Australia desde Kimberley por el Territorio del Norte, el suroeste de Queensland y Nueva Gales del Sur hasta Sídney, y luego el sur de Nueva Zelanda. El resto de Australia, Nueva Zelanda y partes del sudeste asiático ven un eclipse parcial.',
    'Visible where the Moon is up: Europe and Africa in the evening, all of Asia, and Australia.': 'Visible donde la Luna está arriba: Europa y África por la tarde, toda Asia y Australia.',
  },
  zh: {
    'The ring is seen along a path over southern Chile and Argentina, the Atlantic, and the coast of West Africa from Ivory Coast to Nigeria. A partial eclipse is seen from much of South America and the western and southern parts of Africa.': '日环食带经过智利和阿根廷南部、大西洋，以及从科特迪瓦到尼日利亚的西非海岸。南美洲大部分地区和非洲西部、南部可见日偏食。',
    'Visible where the Moon is up: the Americas, Europe, Africa and much of Asia.': '月球在地平线上的地方可见：美洲、欧洲、非洲和亚洲大部分地区。',
    'Totality crosses the south of Spain, the north of Morocco, Algeria and Tunisia, Libya, Egypt, north-eastern Sudan, western Saudi Arabia including Mecca and Jeddah, Yemen and the tip of Somalia. Most of Europe, Africa and the Middle East, and South Asia, see a partial eclipse.': '全食带经过西班牙南部、摩洛哥北部、阿尔及利亚和突尼斯、利比亚、埃及、苏丹东北部、沙特阿拉伯西部（包括麦加和吉达）、也门和索马里顶端。欧洲、非洲和中东大部分地区以及南亚可见偏食。',
    'Visible where the Moon is up: the Pacific and the Americas.': '月球在地平线上的地方可见：太平洋和美洲。',
    'Visible where the Moon is up: the Americas, Europe and Africa.': '月球在地平线上的地方可见：美洲、欧洲和非洲。',
    'The ring is seen from Ecuador, Peru, Brazil, Suriname and French Guiana, then across the Atlantic to Portugal and Spain near sunset. A partial eclipse is seen from much of the Americas and western Europe and Africa.': '日环食可从厄瓜多尔、秘鲁、巴西、苏里南和法属圭亚那看到，然后越过大西洋，在接近日落时到达葡萄牙和西班牙。美洲大部分地区以及西欧和非洲可见偏食。',
    'Visible where the Moon is up: Africa, Asia and Australia, and parts of Europe at moonrise.': '月球在地平线上的地方可见：非洲、亚洲和澳大利亚，以及月出时的部分欧洲。',
    'Totality crosses Australia from the Kimberley through the Northern Territory, south-west Queensland and New South Wales to Sydney, then the south of New Zealand. The rest of Australia, New Zealand and parts of south-east Asia see a partial eclipse.': '全食带从金伯利经过北领地、昆士兰西南部和新南威尔士到达悉尼，然后经过新西兰南部。澳大利亚其余地区、新西兰和东南亚部分地区可见偏食。',
    'Visible where the Moon is up: Europe and Africa in the evening, all of Asia, and Australia.': '月球在地平线上的地方可见：傍晚的欧洲和非洲、整个亚洲以及澳大利亚。',
  },
}

const ECLIPSE_TYPE: Record<Locale, Record<string, string>> = {
  en: { Partial: 'Partial', Annular: 'Annular', Total: 'Total', Penumbral: 'Penumbral', lunar: 'lunar', solar: 'solar' },
  ar: { Partial: 'جزئي', Annular: 'حلقي', Total: 'كلي', Penumbral: 'شبه ظلي', lunar: 'خسوف', solar: 'كسوف' },
  es: { Partial: 'parcial', Annular: 'anular', Total: 'total', Penumbral: 'penumbral', lunar: 'lunar', solar: 'solar' },
  zh: { Partial: '偏', Annular: '环', Total: '全', Penumbral: '半影', lunar: '月食', solar: '日食' },
}

/** Turns a calendar event written in English into the visitor’s language. Unknown titles stay as they are. */
export function localizeSkyEvent(event: { title: string; detail: string }, lang: Locale): { title: string; detail: string } {
  if (lang === 'en') return event
  const copy = EVENT[lang]
  if (event.title === 'New Moon') return { title: copy.newMoon, detail: copy.newDetail }
  if (event.title === 'First quarter Moon') return { title: copy.first, detail: copy.firstDetail }
  if (event.title === 'Last quarter Moon') return { title: copy.last, detail: copy.lastDetail }
  const full = event.title.match(/^Full Moon \((.+) Moon\)$/)
  if (full) {
    const month = MOON_NAMES.en.findIndex((name) => name === full[1])
    const close = event.detail.includes('supermoon')
    const km = event.detail.match(/[\d,]+/)?.[0] ?? ''
    return { title: copy.full(MOON_NAMES[lang][month] ?? full[1]), detail: copy.fullDetail(km, close) }
  }
  const season = SEASON[lang][event.title]
  if (season) return { title: season[0], detail: season[1] }
  const opposition = event.title.match(/^(.+) at opposition$/)
  if (opposition) {
    const planet = skyPlanet(opposition[1].toLowerCase() as SkyBody, lang)
    const extra = event.detail.includes('binoculars') ? copy.binoculars : event.detail.includes('telescope') ? copy.telescope : ''
    return { title: copy.opposition(planet), detail: copy.oppositionDetail(planet, extra) }
  }
  const farthest = event.title.match(/^(.+) at its farthest from the Sun$/)
  if (farthest) {
    const deg = event.detail.match(/[\d.]+/)?.[0] ?? ''
    return { title: copy.farthest(skyPlanet(farthest[1].toLowerCase() as SkyBody, lang)), detail: copy.farthestDetail(deg, event.detail.includes('west')) }
  }
  const pair = event.title.match(/^(.+) and (.+) close together$/)
  if (pair) {
    const deg = event.detail.match(/[\d.]+/)?.[0] ?? ''
    return { title: copy.pair(skyPlanet(pair[1].toLowerCase() as SkyBody, lang), skyPlanet(pair[2].toLowerCase() as SkyBody, lang)), detail: copy.pairDetail(deg, event.detail.includes('west')) }
  }
  const shower = event.title.match(/^(.+) meteor shower(?: peaks)?$/)
  if (shower) {
    const name = SHOWER_NAME[lang][shower[1]] ?? shower[1]
    if (!event.title.endsWith('peaks')) return { title: lang === 'zh' ? name : lang === 'ar' ? `زخة ${name}` : lang === 'es' ? `Lluvia de ${name}` : `${shower[1]} meteor shower`, detail: event.detail }
    const zhr = event.detail.match(/Up to (\d+)/)?.[1] ?? ''
    const moon = event.detail.match(/Moon (\d+)%/)?.[1] ?? ''
    const note = event.detail.includes('dark skies') ? copy.goodMoon : event.detail.includes('hide many') ? copy.brightMoon : ''
    return { title: copy.shower(name), detail: copy.showerDetail(zhr, moon, note) }
  }
  const eclipse = event.title.match(/^(Partial|Annular|Total|Penumbral) (lunar|solar) eclipse$/)
  if (eclipse) return { title: copy.eclipse(ECLIPSE_TYPE[lang][eclipse[1]], ECLIPSE_TYPE[lang][eclipse[2]]), detail: ECLIPSE_WHERE[lang][event.detail] ?? event.detail }
  return event
}

export const skyPlanet = (id: SkyBody, lang: Locale) => PLANETS[lang][id] ?? id
export const skyHow = (id: SkyBody, lang: Locale) => HOW[lang][id] ?? ''
export const skyPhase = (index: number, lang: Locale) => PHASES[lang][index] ?? PHASES.en[index]
export const skyCompass = (az: number, lang: Locale) => COMPASS[lang][Math.round(az / 45) % 8]
export const skyLocale = (lang: Locale) => (lang === 'ar' ? 'ar' : lang === 'es' ? 'es' : lang === 'zh' ? 'zh-CN' : 'en-GB')

/**
 * Calendar detail pages exist only in English. Other languages open the matching /sky guide,
 * which already has locale routes. Full-moon lists stay on the English calendar page.
 */
export function localizedSkyHref(href: string | undefined, lang: Locale): string | undefined {
  if (!href) return undefined
  if (href === '/calendar' || href === '/calendar/') return lang === 'en' ? '/calendar' : `/${lang}/calendar`
  if (href.startsWith('/calendar/') && href !== '/calendar/full-moons' && lang !== 'en') {
    return `/${lang}/sky/${href.slice('/calendar/'.length)}`
  }
  if (href.startsWith('/')) {
    if (lang === 'en' || href.startsWith('/calendar')) return href
    return href === '/' ? `/${lang}` : `/${lang}${href}`
  }
  return href
}
