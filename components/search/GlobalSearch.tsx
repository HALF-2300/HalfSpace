'use client'

import { useEffect, useState } from 'react'
import SearchModal from './SearchModal'

export const OPEN_SEARCH = 'halfspace:open-search'

/** Opens with the button in the navigation bar, Ctrl+K (Cmd+K on a Mac), or the / key (components/keyboard/ShortcutManager). */
export default function GlobalSearch() {
  const [isOpen, setIsOpen] = useState(false)
  useEffect(() => {
    const open = () => setIsOpen(true)
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        open()
      }
    }
    window.addEventListener('keydown', key)
    window.addEventListener(OPEN_SEARCH, open)
    return () => {
      window.removeEventListener('keydown', key)
      window.removeEventListener(OPEN_SEARCH, open)
    }
  }, [])
  return <SearchModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
}
