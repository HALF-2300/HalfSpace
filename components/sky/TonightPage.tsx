import Link from 'next/link'
import QuietPage from '@/components/QuietPage'
import Faq from '@/components/seo/Faq'
import TonightClient from '@/components/sky/TonightClient'
import type { Locale } from '@/lib/locale'
import { pageHref } from '@/lib/locale'

const COPY: Record<Locale, { title: string; faq: string; how: string; body: string; links: [string, string][]; questions: [string, string][] }> = {
  en: {
    title: 'The night sky tonight: planets, Moon and constellations from your city',
    faq: 'Questions',
    how: 'How this is worked out',
    body: 'Planet positions come from orbital elements published by NASA’s Jet Propulsion Laboratory, and the Moon’s from a lunar theory. Both are checked against JPL’s Horizons system. The stars are the real ones, from the Yale Bright Star Catalogue. Rise and set times assume a flat horizon, so hills and buildings will change them a little. If you share your location it is used only in this page, and is never sent to us.',
    links: [['Astronomy calendar', '/calendar'], ['How Moon phases work', '/moon-phases'], ['Meet the planets', '/planets'], ['Fly there in 3D', '/universe']],
    questions: [
      ['Which planets can I see with the naked eye?', 'Mercury, Venus, Mars, Jupiter and Saturn. Not all of them are up on any one night: the list above shows which ones are, when, and where to look. Uranus needs binoculars and Neptune a telescope.'],
      ['How do I tell a planet from a star?', 'Planets shine with a steady light, while stars twinkle. Planets also keep close to the path the Sun and Moon take across the sky, so you will not find one near the Big Dipper or the Southern Cross.'],
      ['When is the best time to look?', 'For faint stars and the Milky Way, wait until the Sun is well below the horizon and choose a night near new Moon. Bright planets can be seen as soon as dusk falls. Give your eyes about 20 minutes to adjust, and avoid bright screens.'],
      ['Does this show clouds or the space station?', 'No. It shows where things are, not the weather, so check a local forecast. Satellites are not included either.'],
    ],
  },
  ar: {
    title: 'سماء الليلة: الكواكب والقمر والكوكبات من مدينتك',
    faq: 'أسئلة',
    how: 'كيف يُحسب هذا؟',
    body: 'مواقع الكواكب من العناصر المدارية التي ينشرها مختبر الدفع النفاث التابع لناسا، وموقع القمر من نظرية قمرية. وكلاهما يُراجع على نظام Horizons. والنجوم هي الحقيقية، من فهرس ييل للنجوم اللامعة. ومواعيد الشروق والغروب تفترض أفقًا مستويًا، فالتلال والمباني تغيّرها قليلًا. وإذا شاركت موقعك فيُستخدم في هذه الصفحة فقط، ولا يُرسل إلينا.',
    links: [['التقويم الفلكي', '/calendar'], ['كيف تعمل أطوار القمر', '/moon-phases'], ['تعرّف على الكواكب', '/planets'], ['حلّق إلى هناك بالأبعاد الثلاثية', '/universe']],
    questions: [
      ['أي الكواكب أرى بالعين المجردة؟', 'عطارد والزهرة والمريخ والمشتري وزحل. وليست كلها ظاهرة في ليلة واحدة: القائمة أعلاه تبيّن أيها ظاهر، ومتى، وأين تنظر. وأورانوس يحتاج منظارًا، ونبتون تلسكوبًا.'],
      ['كيف أميّز الكوكب من النجم؟', 'الكواكب تضيء بضوء ثابت، والنجوم تتلألأ. والكواكب أيضًا تبقى قريبة من المسار الذي تسلكه الشمس والقمر في السماء، فلن تجد كوكبًا قرب الدب الأكبر أو الصليب الجنوبي.'],
      ['متى أفضل وقت للنظر؟', 'للنجوم الخافتة ودرب التبانة، انتظر حتى تنخفض الشمس كثيرًا تحت الأفق واختر ليلة قرب المحاق. والكواكب الساطعة تُرى حالما يحل الغسق. وامنح عينيك نحو 20 دقيقة لتتكيفا، وتجنّب الشاشات الساطعة.'],
      ['هل يعرض هذا الغيوم أو المحطة الفضائية؟', 'لا. يعرض أين تكون الأجرام، لا الطقس، فراجع نشرة محلية. والأقمار الصناعية غير مدرجة أيضًا.'],
    ],
  },
  es: {
    title: 'El cielo de esta noche: planetas, Luna y constelaciones desde tu ciudad',
    faq: 'Preguntas',
    how: 'Cómo se calcula',
    body: 'Las posiciones de los planetas salen de elementos orbitales publicados por el Laboratorio de Propulsión a Chorro de la NASA, y las de la Luna de una teoría lunar. Ambas se contrastan con el sistema Horizons del JPL. Las estrellas son las reales, del Catálogo de Estrellas Brillantes de Yale. Las horas de salida y puesta suponen un horizonte plano, así que colinas y edificios las cambian un poco. Si compartes tu ubicación, se usa solo en esta página y nunca se nos envía.',
    links: [['Calendario astronómico', '/calendar'], ['Cómo funcionan las fases de la Luna', '/moon-phases'], ['Conoce los planetas', '/planets'], ['Vuela allí en 3D', '/universe']],
    questions: [
      ['¿Qué planetas puedo ver a simple vista?', 'Mercurio, Venus, Marte, Júpiter y Saturno. No todos están arriba en una misma noche: la lista de arriba muestra cuáles lo están, cuándo y hacia dónde mirar. Urano necesita prismáticos y Neptuno un telescopio.'],
      ['¿Cómo distingo un planeta de una estrella?', 'Los planetas brillan con una luz fija, y las estrellas titilan. Los planetas también se quedan cerca del camino que el Sol y la Luna siguen por el cielo, así que no encontrarás uno cerca de la Osa Mayor o de la Cruz del Sur.'],
      ['¿Cuál es el mejor momento para mirar?', 'Para estrellas débiles y la Vía Láctea, espera a que el Sol esté bien bajo el horizonte y elige una noche cerca de la luna nueva. Los planetas brillantes se ven en cuanto cae el crepúsculo. Dale a tus ojos unos 20 minutos para adaptarse y evita pantallas brillantes.'],
      ['¿Esto muestra las nubes o la estación espacial?', 'No. Muestra dónde están las cosas, no el tiempo, así que consulta un pronóstico local. Los satélites tampoco están incluidos.'],
    ],
  },
  zh: {
    title: '今夜星空：从你的城市看行星、月球和星座',
    faq: '问题',
    how: '这是如何计算的',
    body: '行星位置来自 NASA 喷气推进实验室公布的轨道根数，月球位置来自月球理论。两者都对照 JPL 的 Horizons 系统核对。恒星是真实的，来自耶鲁亮星星表。升起和落下时间假定地平线平坦，所以山丘和建筑会让时间略有变化。如果你分享位置，它只用于本页，不会发送给我们。',
    links: [['天文日历', '/calendar'], ['月相如何变化', '/moon-phases'], ['认识行星', '/planets'], ['在三维中飞过去', '/universe']],
    questions: [
      ['哪些行星能用肉眼看到？', '水星、金星、火星、木星和土星。它们不会在同一夜全部出现：上面的列表显示哪些可见、何时可见、朝哪里看。天王星需要双筒望远镜，海王星需要望远镜。'],
      ['怎样区分行星和恒星？', '行星发出稳定的光，恒星会闪烁。行星也靠近太阳和月球在天空中走过的路径，所以你不会在北斗或南十字附近找到行星。'],
      ['什么时候最适合观看？', '要看暗星和银河，等太阳落到地平线以下足够低，并选择接近新月的夜晚。明亮的行星在黄昏降临后就能看到。给眼睛大约 20 分钟适应，并避开亮屏幕。'],
      ['这里会显示云或空间站吗？', '不会。它显示天体在哪里，不显示天气，请查看当地预报。卫星也不包括在内。'],
    ],
  },
}

export default function TonightPage({ lang }: { lang: Locale }) {
  const t = COPY[lang]
  return (
    <div className="pt-20" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <QuietPage />
      <h1 className="sr-only">{t.title}</h1>
      <TonightClient lang={lang} />
      <div className="relative z-10 mx-auto max-w-3xl px-4 pb-16 text-gray-200 sm:px-6">
        <Faq items={t.questions} title={t.faq} />
        <h2 className="mt-12 text-2xl font-bold text-white">{t.how}</h2>
        <p className="mt-3 leading-relaxed">{t.body}</p>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-purple-300">
          {t.links.map(([name, href]) => (
            <Link key={href} href={pageHref(href, lang)} className="hover:text-purple-200">{name}</Link>
          ))}
        </p>
      </div>
    </div>
  )
}
