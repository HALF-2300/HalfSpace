'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

type Group = [title: string, links: [name: string, href: string][]]

const COPY: Record<'en' | 'ar', { about: string; credit: string; sources: string; groups: Group[] }> = {
  en: {
    about: 'Fly through the universe in 3D, see what is in tonight’s sky, play, and find clear answers to your questions about space.',
    credit: '© 2026 HalfSPACE. Data and image credits are on the',
    sources: 'sources page',
    groups: [
      ['Play and look up', [['Land on the Moon', '/journeys/earth-and-moon'], ['Today’s challenge', '/play/daily'], ['Space games', '/play'], ['Tonight’s sky', '/tonight'], ['Astronomy calendar', '/calendar'], ['Full Moon dates', '/calendar/full-moons'], ['The universe in 3D', '/universe']]],
      ['Tools', [['The Moon on your birthday', '/tools/birthday-moon'], ['Your age on other planets', '/tools/age-on-other-planets'], ['Your weight on other planets', '/tools/weight-on-other-planets'], ['Orbit calculator', '/tools/orbit-calculator'], ['All tools', '/tools']]],
      ['Learn', [['Space questions, answered', '/questions'], ['The Solar System', '/solar-system'], ['Planets', '/planets'], ['Stars', '/stars'], ['Galaxies', '/galaxies'], ['Black holes', '/black-holes'], ['All pages', '/all-pages']]],
    ],
  },
  ar: {
    about: 'حلّق في الكون بالأبعاد الثلاثية، وشاهد سماء الليلة، والعب، واعثر على إجابات واضحة عن أسئلتك حول الفضاء.',
    credit: '© 2026 HalfSPACE. مصادر البيانات والصور في',
    sources: 'صفحة المصادر',
    groups: [
      ['العب وشاهد', [['اهبط على القمر', '/ar/journeys/earth-and-moon'], ['تحدي اليوم', '/ar/play/daily'], ['سماء الليلة', '/tonight'], ['التقويم الفلكي', '/calendar'], ['الكون بالأبعاد الثلاثية', '/universe']]],
      ['أدوات', [['القمر يوم ولادتك', '/ar/tools/birthday-moon'], ['عمرك على الكواكب', '/ar/tools/age-on-other-planets'], ['وزنك على الكواكب', '/ar/tools/weight-on-other-planets']]],
      ['تعلّم', [['أسئلة الفضاء وإجاباتها', '/ar/questions'], ['النظام الشمسي', '/ar/solar-system'], ['الكواكب', '/ar/planets'], ['النجوم', '/ar/stars'], ['المجرات', '/ar/galaxies'], ['الثقوب السوداء', '/ar/black-holes'], ['كل الصفحات', '/ar/all-pages']]],
    ],
  },
}

export default function Footer() {
  const copy = COPY[/^\/ar(\/|$)/.test(usePathname() ?? '') ? 'ar' : 'en']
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
                {links.map(([name, href]) => <li key={href}><Link href={href} className={link}>{name}</Link></li>)}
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
