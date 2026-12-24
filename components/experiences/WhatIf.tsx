'use client'

import Link from 'next/link'
import { useState } from 'react'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import type { Lang } from '@/data/reference/types'
import { SUN_DEG_AT_1AU } from '@/lib/science/worlds'
import {
  balanceTempC, EARTH_SURFACE_C, lightMinutes, MOON_DISTANCE_KM, moonCoversSun, moonLight, moonMonth, moonTide, moonWidth,
  ORBITS_AU, readable, ROCHE_KM, schwarzschildM, SQUEEZED, SUN_TIDE, sunlightAt, sunWidthAt, yearAt, type Squeezed,
} from '@/lib/science/whatIf'

/**
 * Three questions with answers that are calculated while you move a slider. Nothing here is a guess:
 * the laws and constants are in lib/science/whatIf.ts and are checked by tests/what-if.test.ts.
 */
type Orbit = keyof typeof ORBITS_AU
type Text = {
  crumb: string; title: string; lead: string
  earthQ: string; earthLead: string; distance: string; au: string; jump: string
  light: string; sunWidth: string; year: string; lightTime: string; balance: string; balanceNote: string
  today: string; times: (n: string) => string; deg: string; years: string; days: string; minutes: string; hours: string
  moonQ: string; moonLead: string; moonDistance: string; km: string; moonWidth: string; tide: string; tideNote: string; month: string; moonLight: string; covers: string
  eclipseYes: string; eclipseNo: string; roche: (km: string) => string; sunLabel: string; moonLabel: string
  holeQ: string; holeLead: string; pick: string; width: string; real: string; far: string
  units: { mm: string; m: string; km: string; au: string; underProton: (n: string) => string }
  like: Record<Squeezed['id'], string>; things: Record<Squeezed['id'], string>; orbits: Record<Orbit, string>
  how: string; howBody: string; source: string; next: string; nextLinks: [string, string][]
}

const T: Record<Lang, Text> = {
  en: {
    crumb: 'What if?', title: 'What if?', lead: 'Three questions about the sky, answered with physics instead of guesses. Move a slider and the numbers are worked out in front of you.',
    earthQ: 'What if Earth orbited somewhere else?', earthLead: 'Slide Earth toward the Sun or out past Neptune. The Sun in the box is drawn at the size it would have in the sky.',
    distance: 'Distance from the Sun', au: 'AU', jump: 'Jump to the orbit of',
    light: 'Sunlight', sunWidth: 'Width of the Sun in the sky', year: 'Length of the year', lightTime: 'Time for sunlight to arrive',
    balance: 'Balance temperature, no greenhouse effect',
    balanceNote: `This is the temperature at which a planet that reflects light like Earth loses heat as fast as it gains it. Earth's real average is ${EARTH_SURFACE_C} °C, because its air holds in about 33 °C more. Freezing oceans, extra water vapour and a different atmosphere would all change the real answer; they are not in this number.`,
    today: 'of today', times: (n) => `${n}× today`, deg: '°C', years: 'Earth years', days: 'days', minutes: 'minutes', hours: 'hours',
    moonQ: 'What if the Moon were closer, or farther?', moonLead: 'The Moon is moving away from Earth by about 3.8 cm a year. Slide it yourself and watch the tides and the month change.',
    moonDistance: 'Distance to the Moon', km: 'km', moonWidth: 'Width of the Moon in the sky', tide: "Strength of the Moon's tide",
    tideNote: `The Sun's tide, ${Math.round(SUN_TIDE * 100)}% of the Moon's today, would stay the same.`, month: 'One orbit of the Moon', moonLight: 'Brightness of the full Moon', covers: "How much of the Sun's width the Moon covers",
    eclipseYes: 'Wide enough to hide the Sun: total solar eclipses are possible.', eclipseNo: 'Too small to hide the Sun: every solar eclipse would leave a ring of light.',
    roche: (km) => `Closer than about ${km} km from Earth's centre, a moon held together only by its own gravity would be pulled apart into a ring.`, sunLabel: 'Sun', moonLabel: 'Moon',
    holeQ: 'What if you squeezed it into a black hole?', holeLead: 'Anything becomes a black hole if it is squeezed small enough. Pick something and see how small.',
    pick: 'Squeeze', width: 'Width of the black hole', real: 'This one is real.',
    far: 'From far away nothing would change. If the Sun became a black hole of the same mass, Earth would keep the same orbit and the same year. It would only go dark, 8.3 minutes later.',
    units: { mm: 'mm', m: 'm', km: 'km', au: 'AU', underProton: (n) => `${n} times smaller than a proton` },
    like: { person: 'Far too small to picture.', moon: 'A grain of fine sand.', earth: 'A large marble.', jupiter: 'A small room.', sun: 'A small town.', sgrA: "It would fit well inside Mercury's orbit.", m87: "About four times wider than Neptune's orbit." },
    things: { person: 'A person (70 kg)', moon: 'The Moon', earth: 'Earth', jupiter: 'Jupiter', sun: 'The Sun', sgrA: 'Sagittarius A*', m87: 'M87*' },
    orbits: { mercury: 'Mercury', venus: 'Venus', earth: 'Earth', mars: 'Mars', jupiter: 'Jupiter', saturn: 'Saturn', uranus: 'Uranus', neptune: 'Neptune' },
    how: 'How these are worked out', howBody: 'Light spreads out, so brightness falls with the square of distance. Kepler\'s third law gives the length of an orbit from its size. A tide is a difference in pull across a planet, so it falls with the cube of distance. The size of a black hole is 2GM/c². Masses, distances and sizes are from the NASA planetary fact sheets; the two real black holes are from the GRAVITY (2022) and Event Horizon Telescope (2019) measurements.',
    source: 'NASA planetary fact sheets', next: 'Keep going', nextLinks: [['/day-on-another-world', 'A day on another world'], ['/mysteries', 'Unsolved mysteries'], ['/tools/weight-on-other-planets', 'Your weight on other worlds']],
  },
  ar: {
    crumb: 'ماذا لو؟', title: 'ماذا لو؟', lead: 'ثلاثة أسئلة عن السماء، تجيب عنها الفيزياء لا التخمين. حرّك المؤشر وستُحسب الأرقام أمامك.',
    earthQ: 'ماذا لو دارت الأرض في مكان آخر؟', earthLead: 'قرّب الأرض من الشمس أو أبعدها إلى ما بعد نبتون. الشمس في الصندوق مرسومة بالحجم الذي ستظهر به في السماء.',
    distance: 'البعد عن الشمس', au: 'وحدة فلكية', jump: 'انتقل إلى مدار',
    light: 'ضوء الشمس', sunWidth: 'عرض الشمس في السماء', year: 'طول السنة', lightTime: 'زمن وصول ضوء الشمس',
    balance: 'حرارة التوازن، من دون أثر الدفيئة',
    balanceNote: `هذه هي الحرارة التي يفقد عندها كوكب يعكس الضوء مثل الأرض من الحرارة بقدر ما يكسب. متوسط حرارة الأرض الفعلي ${EARTH_SURFACE_C} °م، لأن هواءها يحبس نحو 33 درجة إضافية. تجمّد المحيطات وزيادة بخار الماء وتغيّر الغلاف الجوي كلها ستغيّر الجواب الحقيقي، وهي غير داخلة في هذا الرقم.`,
    today: 'من ضوء اليوم', times: (n) => `${n}× اليوم`, deg: '°م', years: 'سنة أرضية', days: 'يومًا', minutes: 'دقيقة', hours: 'ساعة',
    moonQ: 'ماذا لو كان القمر أقرب أو أبعد؟', moonLead: 'يبتعد القمر عن الأرض نحو 3.8 سم كل سنة. حرّكه بنفسك وشاهد المدّ والشهر يتغيّران.',
    moonDistance: 'البعد عن القمر', km: 'كم', moonWidth: 'عرض القمر في السماء', tide: 'قوة مدّ القمر',
    tideNote: `مدّ الشمس، وهو ${Math.round(SUN_TIDE * 100)}% من مدّ القمر اليوم، سيبقى كما هو.`, month: 'دورة واحدة للقمر', moonLight: 'سطوع البدر', covers: 'ما يغطيه القمر من عرض الشمس',
    eclipseYes: 'عريض بما يكفي لحجب الشمس: الكسوف الكلي ممكن.', eclipseNo: 'أصغر من أن يحجب الشمس: كل كسوف سيترك حلقة من الضوء.',
    roche: (km) => `على بعد أقل من نحو ${km} كم من مركز الأرض، يتمزق قمر لا يمسكه إلا جاذبيته ويصير حلقة.`, sunLabel: 'الشمس', moonLabel: 'القمر',
    holeQ: 'ماذا لو ضغطته حتى صار ثقبًا أسود؟', holeLead: 'أي شيء يصير ثقبًا أسود إذا ضُغط إلى حجم صغير كافٍ. اختر شيئًا وانظر كم يصغر.',
    pick: 'اضغط', width: 'عرض الثقب الأسود', real: 'هذا ثقب أسود حقيقي.',
    far: 'من بعيد لن يتغيّر شيء. لو صارت الشمس ثقبًا أسود بالكتلة نفسها لبقيت الأرض في مدارها نفسه وبطول السنة نفسه. ستُظلم فقط، بعد 8.3 دقائق.',
    units: { mm: 'مم', m: 'م', km: 'كم', au: 'وحدة فلكية', underProton: (n) => `أصغر من البروتون ${n} مرة` },
    like: { person: 'أصغر بكثير من أن يُتخيَّل.', moon: 'حبة رمل ناعم.', earth: 'كرة زجاجية كبيرة.', jupiter: 'غرفة صغيرة.', sun: 'بلدة صغيرة.', sgrA: 'يدخل بسهولة داخل مدار عطارد.', m87: 'أعرض من مدار نبتون نحو أربع مرات.' },
    things: { person: 'إنسان (70 كغ)', moon: 'القمر', earth: 'الأرض', jupiter: 'المشتري', sun: 'الشمس', sgrA: 'الرامي A*', m87: 'M87*' },
    orbits: { mercury: 'عطارد', venus: 'الزهرة', earth: 'الأرض', mars: 'المريخ', jupiter: 'المشتري', saturn: 'زحل', uranus: 'أورانوس', neptune: 'نبتون' },
    how: 'كيف حُسبت هذه الأرقام', howBody: 'الضوء ينتشر، فيقلّ السطوع مع مربع المسافة. قانون كبلر الثالث يعطي زمن المدار من حجمه. المدّ فرق في الجذب بين جانبي الكوكب، فيقلّ مع مكعب المسافة. وحجم الثقب الأسود هو 2GM/c². الكتل والمسافات والأحجام من صحائف حقائق الكواكب لدى ناسا، والثقبان الأسودان الحقيقيان من قياسات GRAVITY (2022) وتلسكوب أفق الحدث (2019).',
    source: 'صحائف حقائق الكواكب من ناسا', next: 'تابع', nextLinks: [['/day-on-another-world', 'يوم على عالم آخر'], ['/mysteries', 'ألغاز بلا حل'], ['/tools/weight-on-other-planets', 'وزنك على عوالم أخرى']],
  },
  es: {
    crumb: '¿Y si…?', title: '¿Y si…?', lead: 'Tres preguntas sobre el cielo, respondidas con física y no con suposiciones. Mueve un control y los números se calculan delante de ti.',
    earthQ: '¿Y si la Tierra orbitara en otro lugar?', earthLead: 'Acerca la Tierra al Sol o llévala más allá de Neptuno. El Sol del recuadro se dibuja con el tamaño que tendría en el cielo.',
    distance: 'Distancia al Sol', au: 'UA', jump: 'Saltar a la órbita de',
    light: 'Luz solar', sunWidth: 'Anchura del Sol en el cielo', year: 'Duración del año', lightTime: 'Tiempo que tarda en llegar la luz del Sol',
    balance: 'Temperatura de equilibrio, sin efecto invernadero',
    balanceNote: `Es la temperatura a la que un planeta que refleja la luz como la Tierra pierde calor tan rápido como lo gana. La media real de la Tierra es de ${EARTH_SURFACE_C} °C, porque su aire retiene unos 33 °C más. Océanos helados, más vapor de agua o una atmósfera distinta cambiarían la respuesta real; no están en este número.`,
    today: 'de la actual', times: (n) => `${n}× la actual`, deg: '°C', years: 'años terrestres', days: 'días', minutes: 'minutos', hours: 'horas',
    moonQ: '¿Y si la Luna estuviera más cerca, o más lejos?', moonLead: 'La Luna se aleja de la Tierra unos 3,8 cm al año. Muévela tú y mira cómo cambian las mareas y el mes.',
    moonDistance: 'Distancia a la Luna', km: 'km', moonWidth: 'Anchura de la Luna en el cielo', tide: 'Fuerza de la marea lunar',
    tideNote: `La marea del Sol, hoy el ${Math.round(SUN_TIDE * 100)} % de la lunar, no cambiaría.`, month: 'Una órbita de la Luna', moonLight: 'Brillo de la Luna llena', covers: 'Parte de la anchura del Sol que cubre la Luna',
    eclipseYes: 'Lo bastante ancha para tapar el Sol: son posibles los eclipses totales.', eclipseNo: 'Demasiado pequeña para tapar el Sol: todo eclipse solar dejaría un anillo de luz.',
    roche: (km) => `A menos de unos ${km} km del centro de la Tierra, una luna unida solo por su propia gravedad se desharía en un anillo.`, sunLabel: 'Sol', moonLabel: 'Luna',
    holeQ: '¿Y si lo comprimieras hasta hacerlo un agujero negro?', holeLead: 'Cualquier cosa se convierte en un agujero negro si se comprime lo suficiente. Elige algo y mira cuánto.',
    pick: 'Comprimir', width: 'Anchura del agujero negro', real: 'Este es real.',
    far: 'Desde lejos no cambiaría nada. Si el Sol se volviera un agujero negro de la misma masa, la Tierra seguiría en la misma órbita y con el mismo año. Solo se quedaría a oscuras, 8,3 minutos después.',
    units: { mm: 'mm', m: 'm', km: 'km', au: 'UA', underProton: (n) => `${n} veces más pequeño que un protón` },
    like: { person: 'Demasiado pequeño para imaginarlo.', moon: 'Un grano de arena fina.', earth: 'Una canica grande.', jupiter: 'Una habitación pequeña.', sun: 'Un pueblo pequeño.', sgrA: 'Cabría de sobra dentro de la órbita de Mercurio.', m87: 'Unas cuatro veces más ancho que la órbita de Neptuno.' },
    things: { person: 'Una persona (70 kg)', moon: 'La Luna', earth: 'La Tierra', jupiter: 'Júpiter', sun: 'El Sol', sgrA: 'Sagitario A*', m87: 'M87*' },
    orbits: { mercury: 'Mercurio', venus: 'Venus', earth: 'Tierra', mars: 'Marte', jupiter: 'Júpiter', saturn: 'Saturno', uranus: 'Urano', neptune: 'Neptuno' },
    how: 'Cómo se calcula', howBody: 'La luz se reparte, así que el brillo cae con el cuadrado de la distancia. La tercera ley de Kepler da la duración de una órbita a partir de su tamaño. Una marea es una diferencia de atracción entre los dos lados de un planeta, así que cae con el cubo de la distancia. El tamaño de un agujero negro es 2GM/c². Masas, distancias y tamaños proceden de las fichas planetarias de la NASA; los dos agujeros negros reales, de las medidas de GRAVITY (2022) y del Event Horizon Telescope (2019).',
    source: 'Fichas planetarias de la NASA', next: 'Sigue', nextLinks: [['/day-on-another-world', 'Un día en otro mundo'], ['/mysteries', 'Misterios sin resolver'], ['/tools/weight-on-other-planets', 'Tu peso en otros mundos']],
  },
  zh: {
    crumb: '如果……会怎样？', title: '如果……会怎样？', lead: '关于天空的三个问题，用物理而不是猜测来回答。拖动滑块，数字就在你眼前算出来。',
    earthQ: '如果地球在别处绕太阳转？', earthLead: '把地球推近太阳，或推到海王星之外。方框里的太阳按它在天空中的大小绘制。',
    distance: '到太阳的距离', au: '天文单位', jump: '跳到这颗行星的轨道：',
    light: '阳光', sunWidth: '太阳在天空中的宽度', year: '一年的长度', lightTime: '阳光到达所需时间',
    balance: '平衡温度（不含温室效应）',
    balanceNote: `这是一颗像地球一样反射阳光的行星，散热与吸热相等时的温度。地球的实际平均气温是 ${EARTH_SURFACE_C} °C，因为大气多留住了约 33 °C。海洋结冰、水汽增多或大气不同，都会改变真实的结果；这个数字不包含它们。`,
    today: '（与现在相比）', times: (n) => `现在的 ${n} 倍`, deg: '°C', years: '个地球年', days: '天', minutes: '分钟', hours: '小时',
    moonQ: '如果月球更近，或更远？', moonLead: '月球每年远离地球约 3.8 厘米。自己拖动它，看潮汐和月份怎样变化。',
    moonDistance: '到月球的距离', km: '千米', moonWidth: '月球在天空中的宽度', tide: '月球引潮力的强度',
    tideNote: `太阳的引潮力现在是月球的 ${Math.round(SUN_TIDE * 100)}%，它不会改变。`, month: '月球绕一圈', moonLight: '满月的亮度', covers: '月球能遮住太阳宽度的多少',
    eclipseYes: '宽得足以遮住太阳：可以出现日全食。', eclipseNo: '太小，遮不住太阳：每次日食都会留下一圈光环。',
    roche: (km) => `在距地心约 ${km} 千米以内，仅靠自身引力聚在一起的卫星会被撕碎，变成一道环。`, sunLabel: '太阳', moonLabel: '月球',
    holeQ: '如果把它压成黑洞？', holeLead: '任何东西只要压得足够小，都会变成黑洞。选一样，看看要多小。',
    pick: '压缩', width: '黑洞的宽度', real: '这一个是真实存在的。',
    far: '从远处看，什么都不会变。如果太阳变成同样质量的黑洞，地球仍会沿同样的轨道运行，一年也一样长。只是 8.3 分钟后，天会变黑。',
    units: { mm: '毫米', m: '米', km: '千米', au: '天文单位', underProton: (n) => `比质子小 ${n} 倍` },
    like: { person: '小得无法想象。', moon: '一粒细沙。', earth: '一颗大号玻璃弹珠。', jupiter: '一个小房间。', sun: '一座小镇。', sgrA: '可以轻松放进水星轨道以内。', m87: '大约是海王星轨道宽度的四倍。' },
    things: { person: '一个人（70 千克）', moon: '月球', earth: '地球', jupiter: '木星', sun: '太阳', sgrA: '人马座 A*', m87: 'M87*' },
    orbits: { mercury: '水星', venus: '金星', earth: '地球', mars: '火星', jupiter: '木星', saturn: '土星', uranus: '天王星', neptune: '海王星' },
    how: '这些数字是怎么算的', howBody: '光会散开，所以亮度随距离的平方减弱。开普勒第三定律由轨道大小给出公转周期。潮汐是行星两侧引力之差，所以随距离的立方减弱。黑洞的大小是 2GM/c²。质量、距离和大小来自 NASA 行星数据表；两个真实黑洞的数据来自 GRAVITY（2022）和事件视界望远镜（2019）的测量。',
    source: 'NASA 行星数据表', next: '继续', nextLinks: [['/day-on-another-world', '在另一个世界的一天'], ['/mysteries', '未解之谜'], ['/tools/weight-on-other-planets', '你在其他星球上的体重']],
  },
}

const SUN_PX = 44
// The slider works in log10 of the distance: 0.3 AU to 40 AU. Fixed numbers, so server and browser agree exactly.
const [LOG_MIN, LOG_MAX] = [-0.523, 1.602]

export default function WhatIf({ lang }: { lang: Lang }) {
  const t = T[lang]
  const [logAu, setLogAu] = useState(0)
  const [moon, setMoon] = useState(1)
  const [thing, setThing] = useState<Squeezed['id']>('earth')
  const base = lang === 'en' ? '' : `/${lang}`
  const n = (value: number, digits = 0) => value.toLocaleString(lang === 'ar' ? 'ar-u-nu-latn' : lang, { maximumFractionDigits: digits })
  /** Enough digits to be honest about a value, whatever its size. */
  const fit = (value: number) => n(value, value >= 100 ? 0 : value >= 10 ? 1 : value >= 1 ? 2 : 3)

  const au = 10 ** logAu
  const light = sunlightAt(au)
  const minutes = lightMinutes(au)
  const year = yearAt(au)
  const sunPx = Math.max(2, (SUN_PX * sunWidthAt(au)) / SUN_DEG_AT_1AU)
  const earthRows: [string, string][] = [
    [t.light, `${fit(light * 100)}% ${t.today}`],
    [t.sunWidth, `${n(sunWidthAt(au), 2)}°`],
    [t.year, year >= 1.5 ? `${fit(year)} ${t.years}` : `${n(year * 365.256)} ${t.days}`],
    [t.lightTime, minutes >= 90 ? `${n(minutes / 60, 1)} ${t.hours}` : `${n(minutes, 1)} ${t.minutes}`],
    [t.balance, `${n(balanceTempC(au))} ${t.deg}`],
  ]

  const covers = moonCoversSun(moon)
  const moonPx = (SUN_PX * moonWidth(moon)) / SUN_DEG_AT_1AU
  const month = moonMonth(moon)
  const moonRows: [string, string][] = [
    [t.moonDistance, `${n(Math.round((MOON_DISTANCE_KM * moon) / 100) * 100)} ${t.km}`],
    [t.moonWidth, `${n(moonWidth(moon), 2)}°`],
    [t.tide, t.times(fit(moonTide(moon)))],
    [t.month, month >= 2 ? `${n(month, 1)} ${t.days}` : `${n(month * 24)} ${t.hours}`],
    [t.moonLight, t.times(fit(moonLight(moon)))],
    [t.covers, `${n(covers * 100)}%`],
  ]

  const chosen = SQUEEZED.find((s) => s.id === thing) ?? SQUEEZED[2]
  const size = readable(2 * schwarzschildM(chosen.kg))
  const sizeText = size.unit === 'underProton' ? t.units.underProton(n(Math.round(size.value / 1e8) * 1e8)) : `${fit(size.value)} ${t.units[size.unit]}`

  const card = 'mt-6 rounded-2xl border border-white/10 bg-black/30 p-5 sm:p-7'
  const rows = (list: [string, string][]) => (
    <dl className="mt-5 grid gap-x-10 sm:grid-cols-2">
      {list.map(([label, value]) => (
        <div key={label} className="flex items-baseline justify-between gap-4 border-b border-white/10 py-2.5">
          <dt className="text-slate-400">{label}</dt>
          <dd className="text-end font-semibold text-white" dir="auto">{value}</dd>
        </div>
      ))}
    </dl>
  )

  return (
    <div className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-28 text-slate-200 sm:px-6" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <Breadcrumbs lang={lang} items={[[t.crumb, `${base}/what-if`]]} />
      <h1 className="mt-3 font-display text-5xl font-medium text-white sm:text-6xl">{t.title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-300">{t.lead}</p>

      <section aria-labelledby="earth-q" className={card}>
        <h2 id="earth-q" className="font-display text-2xl text-white sm:text-3xl">{t.earthQ}</h2>
        <p className="mt-2 max-w-2xl text-slate-300">{t.earthLead}</p>
        <div aria-hidden="true" className="mt-5 grid h-44 place-items-center overflow-hidden rounded-xl border border-white/10" style={{ background: `rgb(${Math.round(8 + 70 * Math.min(1, light))},${Math.round(10 + 120 * Math.min(1, light))},${Math.round(22 + 190 * Math.min(1, light))})` }}>
          <span className="rounded-full bg-[#fff6d8]" style={{ width: sunPx, height: sunPx, boxShadow: `0 0 ${Math.min(90, 26 * Math.sqrt(light))}px ${Math.min(40, 10 * Math.sqrt(light))}px rgba(255,236,170,0.75)` }} />
        </div>
        <label htmlFor="earth-distance" className="mt-5 flex items-baseline justify-between gap-4 text-sm font-semibold text-slate-200">
          {t.distance}
          <output htmlFor="earth-distance" className="font-display text-2xl font-medium text-starlight">{n(au, au < 10 ? 2 : 1)} {t.au}</output>
        </label>
        <input id="earth-distance" type="range" min={LOG_MIN} max={LOG_MAX} step={0.005} value={logAu} onChange={(e) => setLogAu(Number(e.target.value))} aria-valuetext={`${n(au, 2)} ${t.au}`} className="mt-2 w-full accent-[#f6ecd4]" dir="ltr" />
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-slate-400">{t.jump}</span>
          {(Object.keys(ORBITS_AU) as Orbit[]).map((id) => (
            <button key={id} type="button" aria-pressed={Math.abs(au - ORBITS_AU[id]) < 0.004 * ORBITS_AU[id] + 0.002} onClick={() => setLogAu(Math.log10(ORBITS_AU[id]))} className="rounded-full border border-white/15 px-3 py-1 text-slate-200 hover:border-starlight/60 aria-pressed:border-starlight aria-pressed:text-starlight focus:outline-none focus-visible:ring-2 focus-visible:ring-starlight">
              {t.orbits[id]}
            </button>
          ))}
        </div>
        {rows(earthRows)}
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-400">{t.balanceNote}</p>
      </section>

      <section aria-labelledby="moon-q" className={card}>
        <h2 id="moon-q" className="font-display text-2xl text-white sm:text-3xl">{t.moonQ}</h2>
        <p className="mt-2 max-w-2xl text-slate-300">{t.moonLead}</p>
        <div aria-hidden="true" className="mt-5 flex h-44 items-center justify-center gap-16 overflow-hidden rounded-xl border border-white/10 bg-[#05060d]">
          <span className="flex flex-col items-center gap-2 text-xs text-slate-400"><span className="rounded-full bg-[#fff6d8]" style={{ width: SUN_PX, height: SUN_PX }} />{t.sunLabel}</span>
          <span className="flex flex-col items-center gap-2 text-xs text-slate-400"><span className="shrink-0 rounded-full bg-[#cfd2d8]" style={{ width: moonPx, height: moonPx }} />{t.moonLabel}</span>
        </div>
        <label htmlFor="moon-distance" className="mt-5 flex items-baseline justify-between gap-4 text-sm font-semibold text-slate-200">
          {t.moonDistance}
          <output htmlFor="moon-distance" className="font-display text-2xl font-medium text-starlight">{n(Math.round((MOON_DISTANCE_KM * moon) / 100) * 100)} {t.km}</output>
        </label>
        <input id="moon-distance" type="range" min={0.1} max={3} step={0.01} value={moon} onChange={(e) => setMoon(Number(e.target.value))} aria-valuetext={`${n(MOON_DISTANCE_KM * moon)} ${t.km}`} className="mt-2 w-full accent-[#f6ecd4]" dir="ltr" />
        {rows(moonRows)}
        <p className="mt-4 text-sm leading-relaxed text-slate-300">{covers >= 1 ? t.eclipseYes : t.eclipseNo}</p>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-400">{t.tideNote} {t.roche(n(Math.round(ROCHE_KM / 100) * 100))}</p>
      </section>

      <section aria-labelledby="hole-q" className={card}>
        <h2 id="hole-q" className="font-display text-2xl text-white sm:text-3xl">{t.holeQ}</h2>
        <p className="mt-2 max-w-2xl text-slate-300">{t.holeLead}</p>
        <fieldset className="mt-5">
          <legend className="text-sm font-semibold text-slate-200">{t.pick}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {SQUEEZED.map((s) => (
              <button key={s.id} type="button" aria-pressed={s.id === thing} onClick={() => setThing(s.id)} className="rounded-full border border-white/15 px-4 py-2 text-slate-200 hover:border-starlight/60 aria-pressed:border-starlight aria-pressed:bg-starlight/10 aria-pressed:text-starlight focus:outline-none focus-visible:ring-2 focus-visible:ring-starlight">
                {t.things[s.id]}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="mt-6 border-t border-white/10 pt-5" aria-live="polite">
          <p className="text-sm text-slate-400">{t.width}</p>
          <p className="mt-1 font-display text-4xl text-starlight sm:text-5xl" dir="auto">{sizeText}</p>
          <p className="mt-2 text-lg text-slate-200">{t.like[chosen.id]} {chosen.real && <span className="text-slate-400">{t.real}</span>}</p>
        </div>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-400">{t.far}</p>
      </section>

      <section aria-labelledby="how" className="mt-10 max-w-3xl">
        <h2 id="how" className="font-display text-2xl text-white">{t.how}</h2>
        <p className="mt-3 leading-relaxed text-slate-300">{t.howBody}</p>
        <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-starlight underline decoration-starlight/40 underline-offset-4 hover:decoration-starlight">{t.source} ↗</a>
      </section>

      <nav aria-label={t.next} className="mt-10 border-t border-white/10 pt-6">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-400 rtl:tracking-normal">{t.next}</h2>
        <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
          {t.nextLinks.map(([href, label]) => (
            <li key={href}><Link href={href.startsWith('/tools') && lang !== 'en' && lang !== 'ar' ? href : `${base}${href}`} className="text-lg text-starlight underline decoration-starlight/40 underline-offset-4 hover:decoration-starlight">{label}</Link></li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
