'use client'

import { useEffect, useRef, useState } from 'react'
import { stamp } from '@/lib/play/passport'
import { collect, drive, MAP, nearby, nextDay, SITES, startRover, type Rover } from '@/lib/play/marsDrive'

const KEY = 'halfspace_mars'
const T = {
  en: {
    help: 'Drive with WASD, arrows, or the buttons. Stop at a site and collect the sample. Collect all three.',
    collect: 'Collect sample', sol: 'Next sol', battery: 'Battery', samples: 'Samples', reset: 'Start again',
    won: 'All three samples are aboard. Jezero’s old lake is why this crater was chosen.',
    stranded: 'The battery is flat. Wait for the next sol so the panels can refill it.',
    dust: 'A dust haze is cutting the sunlight.',
  },
  ar: {
    help: 'قُد بـ WASD أو الأسهم أو الأزرار. توقّف عند موقع واجمع العينة. اجمع العينات الثلاث.',
    collect: 'اجمع العينة', sol: 'اليوم المريخي التالي', battery: 'البطارية', samples: 'العينات', reset: 'ابدأ من جديد',
    won: 'العينات الثلاث على المتن. بحيرة يزيرو القديمة هي سبب اختيار هذه الفوهة.',
    stranded: 'فرغت البطارية. انتظر اليوم التالي حتى تعيد الألواح شحنها.',
    dust: 'غبار يخفف ضوء الشمس.',
  },
}

function saveRover(rover: Rover) {
  try {
    localStorage.setItem(KEY, JSON.stringify(rover))
  } catch {
    /* ignore */
  }
}

export default function MarsDrive({ lang }: { lang: 'en' | 'ar' }) {
  const t = T[lang]
  const canvas = useRef<HTMLCanvasElement>(null)
  const rover = useRef<Rover>(startRover())
  const keys = useRef({ f: false, b: false, l: false, r: false })
  const trail = useRef<{ x: number; y: number }[]>([])
  const [shown, setShown] = useState(rover.current)
  const [site, setSite] = useState(nearby(rover.current))

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Rover | null
      if (saved && typeof saved.x === 'number') {
        rover.current = saved
        setShown(saved)
      }
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'w' || e.key === 'ArrowUp') keys.current.f = true
      if (e.key === 's' || e.key === 'ArrowDown') keys.current.b = true
      if (e.key === 'a' || e.key === 'ArrowLeft') keys.current.l = true
      if (e.key === 'd' || e.key === 'ArrowRight') keys.current.r = true
    }
    const up = (e: KeyboardEvent) => {
      if (e.key === 'w' || e.key === 'ArrowUp') keys.current.f = false
      if (e.key === 's' || e.key === 'ArrowDown') keys.current.b = false
      if (e.key === 'a' || e.key === 'ArrowLeft') keys.current.l = false
      if (e.key === 'd' || e.key === 'ArrowRight') keys.current.r = false
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [])

  useEffect(() => {
    const element = canvas.current
    const c = element?.getContext('2d')
    if (!element || !c) return
    let request = 0
    let before = performance.now()
    let told = 0
    let savedAt = 0
    const loop = (now: number) => {
      request = requestAnimationFrame(loop)
      const dt = Math.min(0.05, (now - before) / 1000)
      before = now
      const turn = (keys.current.r ? 1 : 0) - (keys.current.l ? 1 : 0)
      const throttle = (keys.current.f ? 1 : 0) - (keys.current.b ? 0.6 : 0)
      rover.current = drive(rover.current, turn, throttle, dt)
      if (throttle || turn) trail.current.push({ x: rover.current.x, y: rover.current.y })
      if (trail.current.length > 240) trail.current.shift()
      if (now - savedAt > 800) {
        savedAt = now
        saveRover(rover.current)
      }
      if (now - told > 80) {
        told = now
        setShown({ ...rover.current })
        setSite(nearby(rover.current))
      }
      const W = (element.width = MAP.w)
      const H = (element.height = MAP.h)
      const ground = c.createLinearGradient(0, 0, W, H)
      ground.addColorStop(0, '#9a4528')
      ground.addColorStop(1, '#6d2d1c')
      c.fillStyle = ground
      c.fillRect(0, 0, W, H)
      c.strokeStyle = 'rgba(255,210,170,0.18)'
      c.beginPath()
      c.ellipse(240, 180, 210, 150, 0, 0, Math.PI * 2)
      c.stroke()
      c.fillStyle = 'rgba(70, 40, 28, 0.35)'
      c.beginPath()
      c.ellipse(250, 140, 90, 50, -0.3, 0, Math.PI * 2)
      c.fill()
      c.fillStyle = '#a34a2c'
      for (let i = 0; i < 40; i++) c.fillRect((i * 97) % W, (i * 53) % H, 18, 8)
      c.strokeStyle = 'rgba(255,255,255,0.25)'
      c.beginPath()
      trail.current.forEach((p, i) => (i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)))
      c.stroke()
      for (const s of SITES) {
        c.fillStyle = rover.current.samples.includes(s.id) ? '#86efac' : '#fde68a'
        c.beginPath()
        c.arc(s.x, s.y, 10, 0, Math.PI * 2)
        c.fill()
        c.fillStyle = '#fff'
        c.font = '12px sans-serif'
        c.fillText(lang === 'ar' ? s.nameAr : s.name, s.x + 12, s.y + 4)
      }
      c.save()
      c.translate(rover.current.x, rover.current.y)
      c.rotate(rover.current.heading)
      c.fillStyle = '#e5e7eb'
      c.fillRect(-10, -7, 20, 14)
      c.fillStyle = '#111827'
      c.fillRect(6, -3, 8, 6)
      c.restore()
    }
    request = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(request)
  }, [lang])

  const hold = (key: keyof typeof keys.current, on: boolean) => {
    keys.current[key] = on
  }

  return (
    <div>
      <p className="mb-3 text-gray-300">{t.help}</p>
      <canvas ref={canvas} className="w-full max-w-[480px] rounded-2xl border border-orange-200/20" width={MAP.w} height={MAP.h} />
      <p className="mt-3" role="status">
        {shown.status === 'won' ? t.won : shown.status === 'stranded' ? t.stranded : shown.dust ? t.dust : site ? (lang === 'ar' ? site.factAr : site.fact) : `${t.battery}: ${shown.battery.toFixed(0)}%`}
      </p>
      <p className="text-sm text-gray-400">{t.samples}: {shown.samples.length}/3 · sol {shown.day} · {t.battery}: {shown.battery.toFixed(0)}%</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button className="rounded-lg border border-white/15 px-3 py-2" onPointerDown={() => hold('l', true)} onPointerUp={() => hold('l', false)} onPointerLeave={() => hold('l', false)}>↺</button>
        <button className="rounded-lg border border-white/15 px-3 py-2" onPointerDown={() => hold('f', true)} onPointerUp={() => hold('f', false)} onPointerLeave={() => hold('f', false)}>▲</button>
        <button className="rounded-lg border border-white/15 px-3 py-2" onPointerDown={() => hold('r', true)} onPointerUp={() => hold('r', false)} onPointerLeave={() => hold('r', false)}>↻</button>
        <button className="rounded-lg border border-white/15 px-3 py-2" onPointerDown={() => hold('b', true)} onPointerUp={() => hold('b', false)} onPointerLeave={() => hold('b', false)}>▼</button>
        <button className="rounded-lg bg-orange-600 px-3 py-2" onClick={() => {
          rover.current = collect(rover.current)
          setShown({ ...rover.current })
          saveRover(rover.current)
          if (rover.current.status === 'won') stamp('mars', 'samples')
        }}>{t.collect}</button>
        <button className="rounded-lg border border-white/15 px-3 py-2" onClick={() => { rover.current = nextDay(rover.current); setShown({ ...rover.current }); saveRover(rover.current) }}>{t.sol}</button>
        <button className="rounded-lg border border-white/15 px-3 py-2" onClick={() => { rover.current = startRover(); trail.current = []; setShown(rover.current); saveRover(rover.current) }}>{t.reset}</button>
      </div>
    </div>
  )
}
