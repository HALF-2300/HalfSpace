'use client'

import { useId, useState, type ReactNode } from 'react'
import type { Lang } from '@/data/reference/types'
import { GLOSSARY } from '@/lib/content'

/** Inline hover/focus popover. Stays on the page. */
export default function GlossaryTip({ slug, lang, children }: { slug: string; lang: Lang; children: ReactNode }) {
  const term = GLOSSARY.find((item) => item.slug === slug || item.id === slug)
  const [open, setOpen] = useState(false)
  const id = useId()
  if (!term) return <>{children}</>
  return (
    <span className="relative inline-block">
      <button
        type="button"
        className="underline decoration-dotted underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
        aria-expanded={open}
        aria-controls={id}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setOpen(false)
        }}
      >
        {children}
      </button>
      {open && (
        <span id={id} role="tooltip" className="absolute z-20 mt-2 w-64 rounded-xl border border-white/15 bg-[#0d1130] p-3 text-sm leading-relaxed text-gray-100 shadow-xl start-0">
          <strong className="block text-white">{term.term[lang]}</strong>
          {term.definition[lang]}
        </span>
      )}
    </span>
  )
}

export function GlossaryText({ text, lang }: { text: string; lang: Lang }) {
  const aliases = GLOSSARY.flatMap((term) => term.aliases.map((alias) => ({ alias, slug: term.slug, label: term.term[lang] })))
    .filter((item) => item.alias.length > 3)
    .sort((a, b) => b.alias.length - a.alias.length)
  const pattern = aliases.map((item) => item.alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')
  if (!pattern) return <>{text}</>
  const re = new RegExp(`(${pattern})`, 'gi')
  const nodes: ReactNode[] = []
  let last = 0
  for (const match of text.matchAll(re)) {
    const index = match.index ?? 0
    if (index > last) nodes.push(text.slice(last, index))
    const hit = aliases.find((item) => item.alias.toLowerCase() === match[0].toLowerCase())
    nodes.push(hit ? <GlossaryTip key={`${hit.slug}-${index}`} slug={hit.slug} lang={lang}>{match[0]}</GlossaryTip> : match[0])
    last = index + match[0].length
  }
  if (last < text.length) nodes.push(text.slice(last))
  return <>{nodes}</>
}
