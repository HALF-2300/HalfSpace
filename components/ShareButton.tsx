'use client'

import { useState } from 'react'

/** Shares the page as it is now, results included, or copies its address. */
export default function ShareButton({ title, label = 'Share' }: { title: string; label?: string }) {
  const [copied, setCopied] = useState(false)
  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title, url })
      else {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 2500)
      }
    } catch {
      // Closed without sharing.
    }
  }
  return (
    <button type="button" onClick={share} className="min-h-11 rounded-xl border border-white/20 px-5 text-sm font-semibold text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300">
      <span role="status">{copied ? 'Link copied' : label}</span>
    </button>
  )
}
