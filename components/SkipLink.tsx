'use client'

import { usePathname } from 'next/navigation'

export default function SkipLink() {
  const path = usePathname() ?? '/'
  const label = path.startsWith('/ar') ? 'تخطَّ إلى المحتوى' : path.startsWith('/es') ? 'Saltar al contenido' : path.startsWith('/zh') ? '跳到正文' : 'Skip to main content'
  return (
    <a href="#main-content" className="skip-to-main">
      {label}
    </a>
  )
}
