'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { stamp } from '@/lib/play/passport'
import {
  altitude,
  apsides,
  DEFAULT_DESIGN,
  deltaV,
  EARTH,
  massOf,
  orbitPilot,
  PRESETS,
  speed,
  startFlight,
  step,
  type Design,
  type Flight,
} from '@/lib/play/rocket'

const KEY = 'halfspace_rocket'
const T = {
  en: {
    build: 'Build', launch: 'Launch', throttle: 'Throttle', pitch: 'Pitch from horizontal', warp: 'Time',
    alt: 'Height', spd: 'Speed', fuel: 'Fuel', mass: 'Mass', dv: 'Ideal delta-v', apo: 'Highest point', peri: 'Lowest point',
    pad: 'On the pad. Raise the throttle to lift off.', flying: 'Flying. Lean east after the first kilometre, then burn sideways near the highest point.',
    orbit: 'Orbit. Both the high and low points of the path stay above 150 km.', space: 'In space, but the path still hits Earth. Burn sideways at the top.',
    crash: 'Crashed. The path came back into the air or the ground.', escape: 'Escape speed. The craft will not fall back, and it is not in orbit either.',
    empty: 'The tanks are empty and the craft is still going too slowly for orbit.',
    assist: 'Fly a simple climb for me', reset: 'Start again', payload: 'Payload, kg', fuel1: 'First-stage fuel, t', fuel2: 'Second-stage fuel, t',
    note: 'Earth is a sphere with no spin. The air is still. Real rockets also fight steering losses and a spinning Earth, which helps a little if you launch east.',
  },
  ar: {
    build: 'البناء', launch: 'الإطلاق', throttle: 'الدفع', pitch: 'الميل عن الأفق', warp: 'الزمن',
    alt: 'الارتفاع', spd: 'السرعة', fuel: 'الوقود', mass: 'الكتلة', dv: 'دلتا-في المثالية', apo: 'أعلى نقطة', peri: 'أدنى نقطة',
    pad: 'على المنصة. ارفع الدفع للإقلاع.', flying: 'تحليق. مِل شرقًا بعد الكيلومتر الأول، ثم ادفع جانبًا قرب أعلى نقطة.',
    orbit: 'مدار. أعلى المسار وأدناه يبقيان فوق 150 كم.', space: 'في الفضاء، لكن المسار ما زال يصطدم بالأرض. ادفع جانبًا عند القمة.',
    crash: 'تحطّم. عاد المسار إلى الهواء أو الأرض.', escape: 'سرعة الإفلات. لن تعود المركبة، وليست في مدار أيضًا.',
    empty: 'فرغ الخزان والمركبة ما زالت أبطأ من المدار.',
    assist: 'حلّق لي صعودًا بسيطًا', reset: 'ابدأ من جديد', payload: 'الحمولة، كغ', fuel1: 'وقود المرحلة الأولى، طن', fuel2: 'وقود المرحلة الثانية، طن',
    note: 'الأرض كرة بلا دوران، والهواء ساكن. الصواريخ الحقيقية تواجه أيضًا خسائر التوجيه، ودوران الأرض يساعد قليلًا عند الإطلاق شرقًا.',
  },
}

export default function RocketYard({ lang }: { lang: 'en' | 'ar' }) {
  const t = T[lang]
  const canvas = useRef<HTMLCanvasElement>(null)
  const flight = useRef<Flight>(startFlight(DEFAULT_DESIGN))
  const designRef = useRef<Design>(DEFAULT_DESIGN)
  const keys = useRef({ up: false, down: false, left: false, right: false })
  const assist = useRef(false)
  const throttleRef = useRef(0)
  const pitchRef = useRef(90)
  const warpRef = useRef(1)
  const stamped = useRef(false)
  const [design, setDesign] = useState<Design>(DEFAULT_DESIGN)
  const [shown, setShown] = useState<Flight>(flight.current)
  const [throttle, setThrottle] = useState(0)
  const [pitch, setPitch] = useState(90)
  const [warp, setWarp] = useState(1)
  const [best, setBest] = useState('')

  designRef.current = design
  throttleRef.current = throttle
  pitchRef.current = pitch
  warpRef.current = warp

  useEffect(() => {
    try {
      setBest(localStorage.getItem(KEY) ?? '')
    } catch {
      /* ignore */
    }
  }, [])

  const reset = useCallback((next = designRef.current) => {
    flight.current = startFlight(next)
    setShown(flight.current)
    setThrottle(0)
    setPitch(90)
    throttleRef.current = 0
    pitchRef.current = 90
    assist.current = false
    stamped.current = false
  }, [])

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault()
      if (e.key === 'ArrowUp') keys.current.up = true
      if (e.key === 'ArrowDown') keys.current.down = true
      if (e.key === 'ArrowLeft') keys.current.left = true
      if (e.key === 'ArrowRight') keys.current.right = true
    }
    const up = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') keys.current.up = false
      if (e.key === 'ArrowDown') keys.current.down = false
      if (e.key === 'ArrowLeft') keys.current.left = false
      if (e.key === 'ArrowRight') keys.current.right = false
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
    const draw = (now: number) => {
      request = requestAnimationFrame(draw)
      const dt = Math.min(0.05, (now - before) / 1000)
      before = now
      let thr = throttleRef.current
      let pit = pitchRef.current
      if (keys.current.up) thr = Math.min(1, thr + dt)
      if (keys.current.down) thr = Math.max(0, thr - dt)
      if (keys.current.left) pit = Math.min(90, pit + 25 * dt)
      if (keys.current.right) pit = Math.max(0, pit - 25 * dt)
      if (assist.current) {
        const guided = orbitPilot(flight.current)
        pit = guided.pitch
        thr = guided.throttle
      }
      throttleRef.current = thr
      pitchRef.current = pit
      const steps = Math.max(1, Math.round((dt * warpRef.current) / 0.05))
      let f = flight.current
      for (let i = 0; i < steps; i++) f = step(designRef.current, f, 0.05, { throttle: thr, pitch: pit })
      flight.current = f
      if (f.status === 'orbit' && !stamped.current) {
        stamped.current = true
        stamp('rocket', 'orbit')
        try {
          localStorage.setItem(KEY, 'orbit')
          setBest('orbit')
        } catch {
          /* ignore */
        }
      }
      if (now - told > 80) {
        told = now
        setShown({ ...f })
        setThrottle(thr)
        setPitch(pit)
      }

      const ratio = Math.min(2, window.devicePixelRatio || 1)
      const w = Math.round(element.clientWidth * ratio)
      const h = Math.round(420 * ratio)
      if (element.width !== w || element.height !== h) {
        element.width = w
        element.height = h
      }
      c.setTransform(ratio, 0, 0, ratio, 0, 0)
      const W = element.clientWidth
      const H = 420
      const sky = c.createLinearGradient(0, 0, 0, H)
      sky.addColorStop(0, '#02030c')
      sky.addColorStop(1, '#0b1c3a')
      c.fillStyle = sky
      c.fillRect(0, 0, W, H)
      c.fillStyle = 'rgba(255,255,255,0.7)'
      for (let i = 0; i < 70; i++) c.fillRect((i * 97) % W, (i * 53) % (H * 0.7), 1.4, 1.4)
      const alt = Math.max(0, altitude(f))
      const scale = Math.min(W, H) / (EARTH.radius * 2.4 + alt * 1.2)
      const cx = W * 0.5
      const cy = H * 0.72
      c.beginPath()
      c.fillStyle = '#1d4e89'
      c.arc(cx, cy + EARTH.radius * scale, EARTH.radius * scale, 0, Math.PI * 2)
      c.fill()
      c.strokeStyle = 'rgba(140,190,255,0.35)'
      c.beginPath()
      c.arc(cx, cy + EARTH.radius * scale, (EARTH.radius + 150_000) * scale, Math.PI, 0)
      c.stroke()
      const rx = cx + f.x * scale
      const ry = cy - (f.y - EARTH.radius) * scale
      c.fillStyle = '#f8fafc'
      c.beginPath()
      c.arc(rx, ry, 4, 0, Math.PI * 2)
      c.fill()
      if (f.throttle > 0 && f.status !== 'crash') {
        c.fillStyle = '#fb923c'
        c.fillRect(rx - 2, ry + 4, 4, 10 + f.throttle * 10)
      }
    }
    request = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(request)
  }, [])

  const ends = apsides(shown)
  const status = t[shown.status]
  const setStageFuel = (index: 0 | 1, tonnes: number) => {
    const stages = design.stages.map((s, i) => (i === index ? { ...s, fuelKg: tonnes * 1000 } : s)) as Design['stages']
    const next = { ...design, stages }
    setDesign(next)
    reset(next)
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            className="rounded-lg border border-white/15 px-3 py-2 text-sm hover:bg-white/10"
            onClick={() => {
              setDesign(preset.design)
              reset(preset.design)
            }}
          >
            {lang === 'ar' ? preset.nameAr : preset.name}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <label className="text-sm">
          {t.payload}: {design.payloadKg}
          <input className="mt-1 w-full" type="range" min={200} max={3000} value={design.payloadKg} onChange={(e) => { const next = { ...design, payloadKg: Number(e.target.value) }; setDesign(next); reset(next) }} />
        </label>
        <label className="text-sm">
          {t.fuel1}: {(design.stages[0].fuelKg / 1000).toFixed(0)}
          <input className="mt-1 w-full" type="range" min={10} max={80} value={design.stages[0].fuelKg / 1000} onChange={(e) => setStageFuel(0, Number(e.target.value))} />
        </label>
        <label className="text-sm">
          {t.fuel2}: {(design.stages[1].fuelKg / 1000).toFixed(1)}
          <input className="mt-1 w-full" type="range" min={2} max={20} step={0.5} value={design.stages[1].fuelKg / 1000} onChange={(e) => setStageFuel(1, Number(e.target.value))} />
        </label>
      </div>
      <p className="mt-3 text-sm text-gray-400">{t.dv}: {(deltaV(design) / 1000).toFixed(2)} km/s · {t.mass}: {Math.round(massOf(design, shown)).toLocaleString()} kg</p>
      <canvas ref={canvas} className="mt-4 h-[420px] w-full rounded-2xl border border-white/10 bg-[#05071a]" />
      <p className="mt-3 text-lg text-white" role="status">{status}</p>
      <div className="mt-3 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
        <div>{t.alt}: {(altitude(shown) / 1000).toFixed(1)} km</div>
        <div>{t.spd}: {(speed(shown) / 1000).toFixed(2)} km/s</div>
        <div>{t.fuel}: {Math.round(shown.fuel[0] + shown.fuel[1]).toLocaleString()} kg</div>
        <div>{t.apo}: {ends ? `${(ends.apo / 1000).toFixed(0)} km` : '—'}</div>
        <div>{t.peri}: {ends ? `${(ends.peri / 1000).toFixed(0)} km` : '—'}</div>
        {best === 'orbit' && <div>★ {lang === 'ar' ? 'سبق أن بلغت المدار' : 'Orbit reached before'}</div>}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="text-sm">{t.throttle}: {Math.round(throttle * 100)}%
          <input className="mt-1 w-full" type="range" min={0} max={1} step={0.01} value={throttle} onChange={(e) => { assist.current = false; const v = Number(e.target.value); throttleRef.current = v; setThrottle(v) }} />
        </label>
        <label className="text-sm">{t.pitch}: {Math.round(pitch)}°
          <input className="mt-1 w-full" type="range" min={0} max={90} value={pitch} onChange={(e) => { assist.current = false; const v = Number(e.target.value); pitchRef.current = v; setPitch(v) }} />
        </label>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {[1, 4, 10].map((n) => (
          <button key={n} className={`rounded-lg px-3 py-2 text-sm ${warp === n ? 'bg-purple-600' : 'border border-white/15'}`} onClick={() => { warpRef.current = n; setWarp(n) }}>{t.warp} ×{n}</button>
        ))}
        <button className="rounded-lg border border-white/15 px-3 py-2 text-sm" onClick={() => { assist.current = true; throttleRef.current = 1; setThrottle(1) }}>{t.assist}</button>
        <button className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-purple-900" onClick={() => reset()}>{t.reset}</button>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-gray-400">{t.note}</p>
    </div>
  )
}
