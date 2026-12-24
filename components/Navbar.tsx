'use client'

import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import NavbarInner from './NavbarInner'
import { arabicHref } from '@/lib/arabicHref'
import { localeFromPath, pageHref, prefixFor } from '@/lib/locale'
import { getNavbarEntries, type Locale } from '@/data/sitemap'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (moreOpen && !(event.target as Element).closest('.more-dropdown-container')) {
        setMoreOpen(false)
      }
    }
    if (moreOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [moreOpen])

  const locale: Locale = localeFromPath(pathname)
  const isAr = locale === 'ar'
  const navLinks = getNavbarEntries(locale)
  const desktopLinks = navLinks.filter((l) => l.featured)
  const moreLinks = navLinks.filter((l) => !l.featured)

  const toLocaleHref = (href: string) => {
    if (locale === 'ar') return arabicHref(href)
    return pageHref(href, locale)
  }

  const isActive = (href: string) => {
    const base = prefixFor(locale)
    if (href === '/') return pathname === (base || '/') || pathname === `${base}/`
    const fullHref = `${base}${href}`
    return pathname === fullHref || Boolean(pathname?.startsWith(fullHref + '/'))
  }

  const navClass =
    'navbar fixed top-0 w-full z-50 transition-all duration-500 ' +
    (scrolled ? 'border-b border-purple-500/40 bg-[#0a0e27]/95 shadow-xl' : 'bg-transparent')

  return (
    <NavbarInner
      navClass={navClass}
      locale={locale}
      isAr={isAr}
      navLinks={navLinks}
      desktopLinks={desktopLinks}
      moreLinks={moreLinks}
      moreOpen={moreOpen}
      setMoreOpen={setMoreOpen}
      isOpen={isOpen}
      setIsOpen={setIsOpen}
      toLocaleHref={toLocaleHref}
      isActive={isActive}
    />
  )
}
