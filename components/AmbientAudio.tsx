'use client'

import { useAudio } from '@/lib/audioContext'
import { useState, useEffect } from 'react'

/** `compact`: an icon-only button, for the navigation bar. */
export default function AmbientAudio({ compact = false }: { compact?: boolean }) {
  const { isPlaying, isLoading, toggle } = useAudio()
  const [showLoading, setShowLoading] = useState(false)

  // Only show loading for a short time, then hide it
  useEffect(() => {
    if (isLoading) {
      setShowLoading(true)
      const timer = setTimeout(() => {
        setShowLoading(false)
      }, 2000) // Hide loading after 2 seconds max
      return () => clearTimeout(timer)
    } else {
      setShowLoading(false)
    }
  }, [isLoading])

  if (compact) {
    return (
      <button
        type="button"
        onClick={toggle}
        disabled={showLoading}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'Turn ambient space sound off' : 'Turn ambient space sound on'}
        title={isPlaying ? 'Ambient sound: on' : 'Ambient sound: off'}
        className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
          isPlaying ? 'border-emerald-400/50 bg-emerald-500/10 text-emerald-300' : 'border-white/10 text-gray-300 hover:border-purple-400/40 hover:text-white'
        }`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M4 9v6h4l5 4V5L8 9H4z" />
          {isPlaying ? <path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11" /> : <path d="M17 9l4 6M21 9l-4 6" />}
        </svg>
      </button>
    )
  }

  return (
    <button
      onClick={toggle}
      aria-label={isPlaying ? 'Disable ambient sound' : 'Enable ambient sound'}
      className={`px-4 py-2 glass rounded-lg border transition-all flex items-center gap-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-space-dark ${
        isPlaying 
          ? 'border-green-500/50 hover:border-green-500/70 bg-green-500/10' 
          : 'border-purple-500/50 hover:border-purple-500/70 bg-purple-500/10'
      }`}
      title={isPlaying ? 'Click to disable space ambient sound' : 'Click to enable space ambient sound'}
      disabled={showLoading}
    >
      {showLoading ? (
        <>
          <span className="text-lg">🌌</span>
          <span className="text-gray-300 font-medium">Ready...</span>
        </>
      ) : isPlaying ? (
        <>
          <span className="text-lg">🌌</span>
          <span className="text-green-300 font-medium">Space Sound: On</span>
        </>
      ) : (
        <>
          <span className="text-lg">🌌</span>
          <span className="text-purple-300 font-medium">Space Sound</span>
        </>
      )}
    </button>
  )
}

