'use client'

import Link from 'next/link'
import AmbientAudio from './AmbientAudio'
import SearchButton from '@/components/search/SearchButton'
import LanguageSwitcher from './LanguageSwitcher'
import AuthNav from './AuthNav'
import { getNavbarEntries, type Locale } from '@/data/sitemap'

export type NavbarInnerProps = {
  navClass: string
  locale: Locale
  isAr: boolean
  navLinks: ReturnType<typeof getNavbarEntries>
  desktopLinks: ReturnType<typeof getNavbarEntries>
  moreLinks: ReturnType<typeof getNavbarEntries>
  moreOpen: boolean
  setMoreOpen: (v: boolean) => void
  isOpen: boolean
  setIsOpen: (v: boolean) => void
  toLocaleHref: (href: string) => string
  isActive: (href: string) => boolean
}

const linkClass = (active: boolean) =>
  `relative whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
    active ? 'bg-purple-500/20 text-white' : 'text-gray-300 hover:bg-white/5 hover:text-white'
  }`

export default function NavbarInner(props: NavbarInnerProps) {
  const { navClass, locale, isAr, navLinks, desktopLinks, moreLinks, moreOpen, setMoreOpen, isOpen, setIsOpen, toLocaleHref, isActive } = props
  const exploreActive = isActive('/universe')
  const copy = {
    en: { explore: 'Explore in 3D', more: 'More', home: 'HalfSPACE home', open: 'Open menu', close: 'Close menu', map: 'HalfMap', journeys: 'Journeys', play: 'Play', questions: 'Questions', tonight: 'Tonight', half: 'Your half', calendar: 'Astronomy calendar', tools: 'Tools', search: 'Search' },
    ar: { explore: 'استكشف بالأبعاد الثلاثية', more: 'المزيد', home: 'الصفحة الرئيسية لـ HalfSPACE', open: 'فتح القائمة', close: 'إغلاق القائمة', map: 'خريطة HalfMap', journeys: 'رحلات', play: 'تحدي اليوم', questions: 'أسئلة', tonight: 'سماء الليلة', half: 'نصفك', calendar: 'التقويم الفلكي', tools: 'الأدوات', search: 'ابحث' },
    es: { explore: 'Explorar en 3D', more: 'Más', home: 'Inicio de HalfSPACE', open: 'Abrir menú', close: 'Cerrar menú', map: 'HalfMap', journeys: 'Viajes', play: 'Jugar', questions: 'Preguntas', tonight: 'Esta noche', half: 'Tu mitad', calendar: 'Calendario', tools: 'Herramientas', search: 'Buscar' },
    zh: { explore: '三维探索', more: '更多', home: 'HalfSPACE 首页', open: '打开菜单', close: '关闭菜单', map: 'HalfMap', journeys: '旅程', play: '游戏', questions: '问题', tonight: '今夜星空', half: '你的一半', calendar: '天文日历', tools: '工具', search: '搜索' },
  }
  const t = copy[locale]
  const home = locale === 'en' ? '/' : `/${locale}`

  return (
    <nav className={navClass}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link
            href={home}
            className="group -m-2 flex shrink-0 items-center gap-2 rounded-lg p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            aria-label={t.home}
            data-logo-easter-egg
          >
            <span className="brandRocket" aria-hidden="true">
              🚀
            </span>
            <span className="text-2xl font-bold text-gradient transition-transform group-hover:scale-105">HalfSPACE</span>
          </Link>

          {/* Desktop: the 3D explorer first, then the main topics and a More menu. */}
          <div className="hidden min-w-0 flex-1 items-center justify-center gap-1 lg:flex">
            {/* The explorer is a separate client bundle without localized routes. */}
            <Link
              href="/universe"
              aria-current={exploreActive ? 'page' : undefined}
              className={`mr-1 flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
                exploreActive ? 'border-purple-400/60 bg-purple-500/25 text-white' : 'border-purple-400/40 text-purple-100 hover:bg-purple-500/20 hover:text-white'
              }`}
            >
              <span aria-hidden="true">✦</span>
              {t.explore}
            </Link>
            <Link href={isAr ? '/ar/journeys' : '/journeys'} className={linkClass(isActive('/journeys'))}>
              {t.journeys}
            </Link>
            <Link href={isAr ? '/ar/play/daily' : '/play'} className={linkClass(isActive(isAr ? '/play/daily' : '/play'))}>
              {t.play}
            </Link>
            <Link href={toLocaleHref('/questions')} className={linkClass(isActive('/questions'))}>
              {t.questions}
            </Link>
            <Link href={toLocaleHref('/tonight')} aria-current={isActive('/tonight') ? 'page' : undefined} className={linkClass(isActive('/tonight'))}>
              {t.tonight}
            </Link>
            <Link href={toLocaleHref('/half')} aria-current={isActive('/half') ? 'page' : undefined} className={`hidden xl:block ${linkClass(isActive('/half'))}`}>
              {t.half}
            </Link>
            {desktopLinks.map((link) => (
              <Link key={link.href} href={toLocaleHref(link.href)} aria-current={isActive(link.href) ? 'page' : undefined} className={`hidden xl:block ${linkClass(isActive(link.href))}`}>
                {link.name}
              </Link>
            ))}
            {moreLinks.length > 0 && (
              <div className="more-dropdown-container relative" onMouseEnter={() => setMoreOpen(true)} onMouseLeave={() => setMoreOpen(false)}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    setMoreOpen(!moreOpen)
                  }}
                  aria-haspopup="menu"
                  aria-expanded={moreOpen}
                  className={linkClass(moreOpen)}
                >
                  {t.more} <span aria-hidden="true">▾</span>
                </button>
                {moreOpen && (
                  <div
                    className={`absolute top-full z-[9999] w-64 rounded-xl border border-purple-500/30 p-2 shadow-2xl ${isAr ? 'left-0' : 'right-0'}`}
                    style={{ background: 'rgba(10, 14, 39, 0.98)', backdropFilter: 'blur(20px)' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="grid max-h-96 grid-cols-1 gap-0.5 overflow-y-auto">
                      {/* Shown in the bar itself on wide screens. */}
                      {desktopLinks.map((link) => (
                        <Link key={link.href} href={toLocaleHref(link.href)} onClick={() => setMoreOpen(false)} className={`block xl:hidden ${linkClass(isActive(link.href))}`}>
                          {link.name}
                        </Link>
                      ))}
                      {moreLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={toLocaleHref(link.href)}
                          onClick={() => setMoreOpen(false)}
                          aria-current={isActive(link.href) ? 'page' : undefined}
                          className={`block ${linkClass(isActive(link.href))}`}
                        >
                          {link.name}
                        </Link>
                      ))}
                      {/* HalfMap is a separate app served at /halfmap, so a plain link (full page load). */}
                      <Link href={toLocaleHref('/half')} onClick={() => setMoreOpen(false)} className={`block xl:hidden ${linkClass(isActive('/half'))}`}>
{t.half}
</Link>
<Link href={toLocaleHref('/calendar')} onClick={() => setMoreOpen(false)} className={`block ${linkClass(false)}`}>
{t.calendar}
</Link>
<Link href="/tools" onClick={() => setMoreOpen(false)} className={`block ${linkClass(false)}`}>
{t.tools}
</Link>
<a href="/space/os" className={`block ${linkClass(false)}`}>
                        🖥️ HalfSpace OS
                      </a>
                      <a href="/halfmap" className={`block ${linkClass(false)}`}>
                        🌍 {t.map}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="hidden shrink-0 items-center gap-2 lg:flex" aria-label="Settings and account">
            <SearchButton label={t.search} />
            <LanguageSwitcher />
            <AmbientAudio compact />
            <AuthNav />
          </div>

          {/* Search and menu on small screens */}
          <div className="flex items-center gap-1 lg:hidden">
          <SearchButton label={t.search} />
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? t.close : t.open}
            aria-expanded={isOpen}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-gray-100 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="border-t border-purple-500/20 bg-[#0a0e27] lg:hidden">
          <div className="max-h-[70vh] space-y-1 overflow-y-auto px-4 pb-4 pt-3">
            <Link
              href="/universe"
              onClick={() => setIsOpen(false)}
              className="mb-2 flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-3 text-base font-semibold text-white"
            >
              <span aria-hidden="true">✦</span> {t.explore}
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={toLocaleHref(link.href)}
                onClick={() => setIsOpen(false)}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`block rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                  isActive(link.href) ? 'bg-purple-500/20 text-white' : 'text-gray-300 hover:bg-purple-500/20 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link href={isAr ? '/ar/journeys' : '/journeys'} onClick={() => setIsOpen(false)} className="block rounded-lg px-4 py-3 text-base font-medium text-gray-300 transition-colors hover:bg-purple-500/20 hover:text-white">
{t.journeys}
</Link>
<Link href={isAr ? '/ar/play/daily' : '/play'} onClick={() => setIsOpen(false)} className="block rounded-lg px-4 py-3 text-base font-medium text-gray-300 transition-colors hover:bg-purple-500/20 hover:text-white">
{t.play}
</Link>
<Link href={toLocaleHref('/questions')} onClick={() => setIsOpen(false)} className="block rounded-lg px-4 py-3 text-base font-medium text-gray-300 transition-colors hover:bg-purple-500/20 hover:text-white">
{t.questions}
</Link>
<Link href={toLocaleHref('/tonight')} onClick={() => setIsOpen(false)} className="block rounded-lg px-4 py-3 text-base font-medium text-gray-300 transition-colors hover:bg-purple-500/20 hover:text-white">
{t.tonight}
</Link>
<Link href={toLocaleHref('/half')} onClick={() => setIsOpen(false)} className="block rounded-lg px-4 py-3 text-base font-medium text-gray-300 transition-colors hover:bg-purple-500/20 hover:text-white">
{t.half}
</Link>
<Link href={toLocaleHref('/calendar')} onClick={() => setIsOpen(false)} className="block rounded-lg px-4 py-3 text-base font-medium text-gray-300 transition-colors hover:bg-purple-500/20 hover:text-white">
{t.calendar}
</Link>
<Link href="/tools" onClick={() => setIsOpen(false)} className="block rounded-lg px-4 py-3 text-base font-medium text-gray-300 transition-colors hover:bg-purple-500/20 hover:text-white">
{t.tools}
</Link>
<a href="/space/os" className="block rounded-lg px-4 py-3 text-base font-medium text-gray-300 transition-colors hover:bg-purple-500/20 hover:text-white">
              🖥️ HalfSpace OS
            </a>
            <a href="/halfmap" className="block rounded-lg px-4 py-3 text-base font-medium text-gray-300 transition-colors hover:bg-purple-500/20 hover:text-white">
              🌍 {t.map}
            </a>
            <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3">
              <div className="flex-1">
                <LanguageSwitcher fullWidth />
              </div>
              <AmbientAudio compact />
            </div>
            <div className="border-t border-white/10 pt-3">
              <AuthNav />
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
