'use client'

import { OPEN_SEARCH } from './GlobalSearch'

/** Opens the site search. Sits in the navigation bar on every screen size. */
export default function SearchButton({ label }: { label: string }) {
  return (
    <button type="button" aria-label={label} title={label} onClick={() => window.dispatchEvent(new Event(OPEN_SEARCH))} className="flex h-11 w-11 items-center justify-center rounded-lg text-gray-100 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300">
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M20 20l-4.7-4.7" /></svg>
    </button>
  )
}
