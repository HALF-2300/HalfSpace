'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { spaceSections } from '@/data/spaceSections'

/** The menu of the /space section, under the site's own menu. */
export default function SpaceChromeOverlay() {
  const pathname = usePathname()
  if (!pathname?.startsWith('/space')) return null

  return (
    <nav aria-label="Space section" className="relative z-10 mx-auto max-w-7xl px-4 pt-24">
      <ul className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
        {spaceSections.map((section) => {
          const here = pathname === section.href
          return (
            <li key={section.key} className="shrink-0">
              <Link
                href={section.href}
                aria-current={here ? 'page' : undefined}
                className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm text-white hover:bg-white/10 ${here ? 'border-purple-400 bg-purple-600/40' : 'border-white/15'}`}
              >
                <span aria-hidden="true">{section.icon}</span>
                {section.title}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
