'use client'

import { useState } from 'react'

interface FactCardProps {
  fact: string
  source?: string
  icon?: string
  whyItMatters?: string
  showMeLink?: string
}

export default function FactCard({ fact, source, icon, whyItMatters, showMeLink }: FactCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const explanation = whyItMatters || fact

  return (
    <button
      type="button"
      aria-pressed={isFlipped}
      aria-label={isFlipped ? `${fact}. ${explanation}` : `${fact}. Show why this matters.`}
      className="relative h-64 w-full cursor-pointer text-left [perspective:1000px] group focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`relative w-full h-full [transform-style:preserve-3d] transition-transform duration-700 ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
        <div className="absolute inset-0 [backface-visibility:hidden] glass rounded-xl p-6 flex flex-col items-center justify-center text-center border-2 border-purple-500/20 hover:border-purple-500/50 transition-all hover-lift">
          {icon && <span className="text-5xl mb-4 animate-float group-hover:scale-125 transition-transform" aria-hidden="true">{icon}</span>}
          <p className="text-white text-lg font-medium mb-2">{fact}</p>
          <div className="mt-4 text-xs text-purple-400 font-semibold flex items-center gap-1">
            <span>Show why it matters</span>
            <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
          </div>
        </div>
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] glass rounded-xl p-6 flex flex-col items-center justify-center text-center border-2 border-blue-500/30">
          <span className="text-4xl mb-4" aria-hidden="true">💫</span>
          {whyItMatters && (
            <p className="text-white text-sm font-semibold mb-2">Why it matters:</p>
          )}
          <p className="text-gray-300 text-sm mb-4">{explanation}</p>
          {showMeLink && (
            <a
              href={showMeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs px-4 py-2 bg-purple-500/20 rounded-lg border border-purple-500/30 hover:bg-purple-500/30 transition-all"
              onClick={(e) => e.stopPropagation()}
            >
              Show me →
            </a>
          )}
          {source && (
            <p className="text-gray-500 text-xs mt-4">Source: {source}</p>
          )}
          <p className="text-gray-400 text-xs mt-2">Show the fact again</p>
        </div>
      </div>
    </button>
  )
}
