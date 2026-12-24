'use client'

import { useEffect, useMemo, useState } from 'react'
import { stamp } from '@/lib/play/passport'
import { bodyHorizontal, toHorizontal } from '@/lib/sky/astro'
import { CITIES, findCity, guessCity, type Location } from '@/lib/sky/cities'
import { hitTarget, TARGETS } from '@/lib/play/telescope'

const ORION = { ra: 83.8, dec: -1.2 }

export default function TelescopeNight({ lang }: { lang: 'en' | 'ar' }) {
  const [place, setPlace] = useState<Location | null>(null)
  const [now, setNow] = useState(0)
  const [az, setAz] = useState(180)
  const [alt, setAlt] = useState(30)
  const [fov, setFov] = useState(40)
  const [found, setFound] = useState<string[]>([])

  useEffect(() => {
    setNow(Date.now())
    setPlace(findCity(localStorage.getItem('halfspace_sky_city')) ?? guessCity())
    try {
      const saved = JSON.parse(localStorage.getItem('halfspace_telescope') ?? '[]')
      if (Array.isArray(saved)) setFound(saved.filter((id) => typeof id === 'string'))
    } catch {
      /* ignore */
    }
  }, [])

  const targets = useMemo(() => {
    if (!place || !now) return []
    return TARGETS.map((target) => {
      const pos = target.kind === 'body' ? bodyHorizontal(target.id as 'moon' | 'jupiter' | 'saturn' | 'mars', now, place) : toHorizontal(ORION.ra, ORION.dec, now, place)
      return { ...target, ...pos, up: pos.alt > 5 }
    })
  }, [place, now])

  const looking = targets.find((target) => target.up && hitTarget(az, alt, target.az, target.alt, fov))

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') setAz((v) => (v + 356) % 360)
      if (e.key === 'ArrowRight') setAz((v) => (v + 4) % 360)
      if (e.key === 'ArrowUp') setAlt((v) => Math.min(85, v + 3))
      if (e.key === 'ArrowDown') setAlt((v) => Math.max(5, v - 3))
    }
    window.addEventListener('keydown', down)
    return () => window.removeEventListener('keydown', down)
  }, [])

  if (!place) return <p>{lang === 'ar' ? 'جارٍ تجهيز السماء…' : 'Preparing the sky…'}</p>

  return (
    <div>
      <label className="text-sm">{lang === 'ar' ? 'المدينة' : 'City'}
        <select className="mt-1 block rounded-lg border border-white/15 bg-black/40 px-3 py-2" value={place.slug} onChange={(e) => setPlace(findCity(e.target.value) ?? place)}>
          {CITIES.map((city) => <option key={city.slug} value={city.slug}>{city.name}</option>)}
        </select>
      </label>
      <div
        className="relative mt-4 h-[380px] overflow-hidden rounded-2xl border border-white/10 bg-[#05071a]"
        onPointerMove={(e) => {
          if (e.buttons !== 1) return
          const box = e.currentTarget.getBoundingClientRect()
          setAz(((e.clientX - box.left) / box.width) * 360)
          setAlt(85 - ((e.clientY - box.top) / box.height) * 80)
        }}
      >
        {targets.filter((t) => t.up).map((target) => {
          const x = ((target.az - az + 540) % 360) - 180
          if (Math.abs(x) > fov) return null
          const left = 50 + (x / fov) * 50
          const top = 50 - ((target.alt - alt) / fov) * 50
          return (
            <span key={target.id} className="absolute -translate-x-1/2 -translate-y-1/2 text-sm text-yellow-100" style={{ left: `${left}%`, top: `${top}%` }}>
              ● {lang === 'ar' ? target.nameAr : target.name}
            </span>
          )
        })}
        <div className="pointer-events-none absolute inset-0 m-auto h-24 w-24 rounded-full border border-white/40" />
      </div>
      <p className="mt-3 text-sm text-gray-400">{lang === 'ar' ? 'اسحب أو استخدم الأسهم. قرّب بالمنزلق.' : 'Drag, or use the arrow keys. Zoom with the slider.'}</p>
      <label className="mt-2 block text-sm">{lang === 'ar' ? 'مجال الرؤية' : 'Field of view'}: {fov}°
        <input className="mt-1 w-full" type="range" min={12} max={70} value={fov} onChange={(e) => setFov(Number(e.target.value))} />
      </label>
      <p className="mt-3" role="status">
        {looking ? (lang === 'ar' ? looking.hintAr : looking.hint) : lang === 'ar' ? 'لا هدف في المركز الآن.' : 'No target in the centre just now.'}
      </p>
      <button
        className="mt-3 rounded-lg bg-purple-600 px-4 py-2"
        disabled={!looking}
        onClick={() => {
          if (!looking) return
          const next = found.includes(looking.id) ? found : [...found, looking.id]
          setFound(next)
          try { localStorage.setItem('halfspace_telescope', JSON.stringify(next)) } catch { /* ignore */ }
          if (next.length) stamp('telescope', looking.id)
        }}
      >
        {lang === 'ar' ? 'سجّل هذا الهدف' : 'Log this target'}
      </button>
      <ul className="mt-4 space-y-1 text-sm">
        {targets.map((target) => (
          <li key={target.id}>
            {found.includes(target.id) ? '✓' : '○'} {lang === 'ar' ? target.nameAr : target.name}
            {!target.up ? (lang === 'ar' ? ' — تحت الأفق الآن' : ' — below the horizon now') : ''}
          </li>
        ))}
      </ul>
    </div>
  )
}
