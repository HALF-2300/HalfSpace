'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { localeFromPath, pageHref, type Locale } from '@/lib/locale'

type Group = [title: string, links: [name: string, href: string][]]

const COPY: Record<Locale, { about: string; credit: string; sources: string; groups: Group[] }> = {
  en: {
    about: 'Fly through the universe in 3D, see what is in tonight’s sky, play, and find clear answers to your questions about space.',
    credit: '© 2026 HalfSPACE. Data and image credits are on the',
    sources: 'sources page',
    groups: [
      ['Play and look up', [['Land on the Moon', '/journeys/earth-and-moon'], ['Moon phase tonight', '/moon-phases'], ['Today in Space', '/today'], ['Today’s challenge', '/play/daily'], ['Space games', '/play'], ['Rocket yard', '/play/rocket'], ['Your half of the sky', '/half'], ['The light arriving now', '/light-now'], ['You are here', '/you-are-here'], ['Tonight’s sky', '/tonight'], ['Astronomy calendar', '/calendar'], ['Space passport', '/passport'], ['The universe in 3D', '/universe']]],
      ['Tools', [['The Moon on your birthday', '/tools/birthday-moon'], ['Your age on other planets', '/tools/age-on-other-planets'], ['Your weight on other planets', '/tools/weight-on-other-planets'], ['Orbit calculator', '/tools/orbit-calculator'], ['All tools', '/tools']]],
      ['Learn', [['Space questions, answered', '/questions'], ['The Solar System', '/solar-system'], ['Planets', '/planets'], ['Stars', '/stars'], ['Galaxies', '/galaxies'], ['Black holes', '/black-holes'], ['Space mysteries', '/mysteries'], ['All pages', '/all-pages']]],
    ],
  },
  ar: {
    about: 'حلّق في الكون بالأبعاد الثلاثية، وشاهد سماء الليلة، والعب، واعثر على إجابات واضحة عن أسئلتك حول الفضاء.',
    credit: '© 2026 HalfSPACE. مصادر البيانات والصور في',
    sources: 'صفحة المصادر',
    groups: [
      ['العب وشاهد', [['اهبط على القمر', '/ar/journeys/earth-and-moon'], ['طور القمر الليلة', '/ar/moon-phases'], ['اليوم في الفضاء', '/ar/today'], ['تحدي اليوم', '/ar/play/daily'], ['ألعاب الفضاء', '/ar/play'], ['ساحة الصواريخ', '/ar/play/rocket'], ['جواز الفضاء', '/ar/passport'], ['نصف سمائك', '/ar/half'], ['الضوء الذي يصل الآن', '/ar/light-now'], ['أنت هنا', '/ar/you-are-here'], ['سماء الليلة', '/ar/tonight'], ['التقويم الفلكي', '/ar/calendar'], ['الكون بالأبعاد الثلاثية', '/universe']]],
      ['أدوات', [['القمر يوم ولادتك', '/ar/tools/birthday-moon'], ['عمرك على الكواكب', '/ar/tools/age-on-other-planets'], ['وزنك على الكواكب', '/ar/tools/weight-on-other-planets']]],
      ['تعلّم', [['أسئلة الفضاء وإجاباتها', '/ar/questions'], ['النظام الشمسي', '/ar/solar-system'], ['الكواكب', '/ar/planets'], ['النجوم', '/ar/stars'], ['المجرات', '/ar/galaxies'], ['الثقوب السوداء', '/ar/black-holes'], ['ألغاز الفضاء', '/ar/mysteries'], ['كل الصفحات', '/ar/all-pages']]],
    ],
  },
  es: {
    about: 'Vuela por el universo en 3D, mira el cielo de esta noche, juega y encuentra respuestas claras a tus preguntas sobre el espacio.',
    credit: '© 2026 HalfSPACE. Los créditos de datos e imágenes están en la',
    sources: 'página de fuentes',
    groups: [
      ['Jugar y mirar', [['Aterriza en la Luna', '/journeys/earth-and-moon'], ['Fase lunar de esta noche', '/moon-phases'], ['Hoy en el espacio', '/today'], ['El reto de hoy', '/play/daily'], ['Juegos espaciales', '/play'], ['Taller de cohetes', '/play/rocket'], ['Tu mitad del cielo', '/half'], ['La luz que llega ahora', '/light-now'], ['Estás aquí', '/you-are-here'], ['El cielo de esta noche', '/tonight'], ['Calendario astronómico', '/calendar'], ['Pasaporte espacial', '/passport'], ['El universo en 3D', '/universe']]],
      ['Herramientas', [['La Luna el día de tu nacimiento', '/tools/birthday-moon'], ['Tu edad en otros planetas', '/tools/age-on-other-planets'], ['Tu peso en otros planetas', '/tools/weight-on-other-planets'], ['Calculadora de órbitas', '/tools/orbit-calculator'], ['Todas las herramientas', '/tools']]],
      ['Aprender', [['Preguntas del espacio, respondidas', '/questions'], ['El Sistema Solar', '/solar-system'], ['Planetas', '/planets'], ['Estrellas', '/stars'], ['Galaxias', '/galaxies'], ['Agujeros negros', '/black-holes'], ['Misterios del espacio', '/mysteries'], ['Todas las páginas', '/all-pages']]],
    ],
  },
  zh: {
    about: '在三维宇宙中飞行，查看今夜星空，玩游戏，并找到关于太空的清楚答案。',
    credit: '© 2026 HalfSPACE。数据和图像来源见',
    sources: '来源页',
    groups: [
      ['游玩与观测', [['登陆月球', '/journeys/earth-and-moon'], ['今夜月相', '/moon-phases'], ['今日太空', '/today'], ['今日挑战', '/play/daily'], ['太空游戏', '/play'], ['火箭工坊', '/play/rocket'], ['你的半边天空', '/half'], ['此刻到达的光', '/light-now'], ['你在这里', '/you-are-here'], ['今夜星空', '/tonight'], ['天文日历', '/calendar'], ['太空护照', '/passport'], ['三维宇宙', '/universe']]],
      ['工具', [['你出生那天的月亮', '/tools/birthday-moon'], ['你在其他行星上的年龄', '/tools/age-on-other-planets'], ['你在其他行星上的体重', '/tools/weight-on-other-planets'], ['轨道计算器', '/tools/orbit-calculator'], ['全部工具', '/tools']]],
      ['学习', [['太空问题与解答', '/questions'], ['太阳系', '/solar-system'], ['行星', '/planets'], ['恒星', '/stars'], ['星系', '/galaxies'], ['黑洞', '/black-holes'], ['太空之谜', '/mysteries'], ['全部页面', '/all-pages']]],
    ],
  },
}

export default function Footer() {
  const locale = localeFromPath(usePathname())
  const copy = COPY[locale]
  const hrefFor = (href: string) => (locale === 'ar' ? href : pageHref(href, locale))
  const link = 'inline-block py-1.5 text-gray-300 transition-colors hover:text-white'
  return (
    <footer className="relative mt-20 border-t border-purple-500/20 bg-[#0a0e27]/80">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <p className="text-2xl font-bold text-gradient">HalfSPACE</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-300">{copy.about}</p>
          </div>
          {copy.groups.map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h2 className="font-semibold text-white">{title}</h2>
              <ul className="mt-2 text-sm">
                {links.map(([name, href]) => <li key={href}><Link href={hrefFor(href)} className={link}>{name}</Link></li>)}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-sm text-gray-400">
          {copy.credit} <Link href="/sources" className="underline underline-offset-4 hover:text-white">{copy.sources}</Link>.
        </p>
      </div>
    </footer>
  )
}
