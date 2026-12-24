'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useRef, useEffect } from 'react'
import { hasArabic } from '@/lib/arabicHref'
import { LOCALES as CODES, LOCALE_META, localeFromPath, localeHref, stripLocale } from '@/lib/locale'

/**
 * The site's one language selector. Spanish and Chinese open the same page when that page
 * has a real translation; otherwise they open that language's home page.
 */
const LOCALES = CODES.map((code) => ({ code, label: LOCALE_META[code].label, short: LOCALE_META[code].short }))

export default function LanguageSwitcher({ fullWidth = false }: { fullWidth?: boolean }) {
  const pathname = usePathname() ?? '/'
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const currentLocale = localeFromPath(pathname)
  const pathWithoutLocale = stripLocale(pathname)
  const options = LOCALES.map((l) => ({
    ...l,
    href: l.code === 'en'
      ? pathWithoutLocale
      : l.code === 'ar'
        ? (hasArabic(pathWithoutLocale) ? `/ar${pathWithoutLocale === '/' ? '' : pathWithoutLocale}` : '/ar')
        : localeHref(pathWithoutLocale, l.code),
    current: currentLocale === l.code,
  }))
  const current = options.find((o) => o.current) ?? options[0]
  const isAr = currentLocale === 'ar'

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const escape = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <div ref={ref} className={`relative ${fullWidth ? 'w-full' : ''}`}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${currentLocale === 'ar' ? 'اللغة' : currentLocale === 'es' ? 'Idioma' : currentLocale === 'zh' ? '语言' : 'Language'}: ${current.label}`}
        className={`flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-2 text-sm font-medium text-gray-300 transition-colors hover:border-purple-400/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${fullWidth ? 'w-full justify-between' : ''}`}
      >
        <span className="flex items-center gap-1.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
          </svg>
          <span>{fullWidth ? current.label : current.short}</span>
        </span>
        <span className="text-[10px]" aria-hidden="true">
          ▾
        </span>
      </button>
      {open && (
        <div
          role="menu"
          className={`absolute top-full z-[100] mt-1 min-w-[150px] rounded-lg border border-purple-500/30 py-1 shadow-2xl ${isAr ? 'left-0' : 'right-0'} ${fullWidth ? 'left-0 right-0' : ''}`}
          style={{ background: 'rgba(10, 14, 39, 0.98)', backdropFilter: 'blur(12px)' }}
        >
          {options.map((option) => (
            <Link
              key={option.code}
              href={option.href}
              role="menuitemradio"
              aria-checked={option.current}
              lang={option.code}
              onClick={() => setOpen(false)}
              className={`flex items-center justify-between gap-3 px-4 py-2 text-sm transition-colors ${
                option.current ? 'bg-purple-500/25 text-white' : 'text-gray-300 hover:bg-purple-500/20 hover:text-white'
              }`}
            >
              {option.label}
              {option.current && <span aria-hidden="true">✓</span>}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
