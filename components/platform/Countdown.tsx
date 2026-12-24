'use client'

import { useEffect, useState } from 'react'

export default function Countdown({ iso, lang }: { iso: string | null; lang: 'en' | 'ar' | 'es' | 'zh' }) {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    setNow(Date.now())
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])
  if (!iso) return null
  const target = Date.parse(iso)
  if (!Number.isFinite(target) || now === null) return <span dir="ltr">…</span>
  const delta = Math.max(0, target - now)
  const days = Math.floor(delta / 86_400_000)
  const hours = Math.floor((delta % 86_400_000) / 3_600_000)
  const minutes = Math.floor((delta % 3_600_000) / 60_000)
  const seconds = Math.floor((delta % 60_000) / 1000)
  const label = lang === 'ar' ? 'العد التنازلي' : lang === 'es' ? 'Cuenta atrás' : lang === 'zh' ? '倒计时' : 'Countdown'
  return (
    <p className="mt-2 font-mono text-lg text-white" aria-live="polite">
      <span className="sr-only">{label}: </span>
      <span dir="ltr">{days}d {String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}</span>
    </p>
  )
}
