'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { bodyHorizontal, moonState, SKY_BODIES, toHorizontal, type Horizontal, type Place } from '@/lib/sky/astro'
import type { Locale } from '@/lib/locale'
import { SKY_COPY, skyPlanet } from '@/lib/sky/skyCopy'

type Star = [ra: number, dec: number, mag: number, bv: number]
type Figures = { names: [string, number, number, number][]; constellations: { name: string; lines: [number, number][][] }[] }
type Catalogue = { stars: Star[]; figures: Figures }

const DEG = Math.PI / 180
const FAINTEST = 5.4
const COLORS: Record<string, string> = { mercury: '#d8cfc4', venus: '#fff6d8', mars: '#ff9466', jupiter: '#ffe3b8', saturn: '#f4dc9c', uranus: '#a8e6ea', neptune: '#8fb2ff' }
const DIRECTIONS: [number, string][] = [[0, 'N'], [45, 'NE'], [90, 'E'], [135, 'SE'], [180, 'S'], [225, 'SW'], [270, 'W'], [315, 'NW']]

/** Star colour from its B−V index: blue-white to orange. */
const starColor = (bv: number) => (bv < 0 ? '#bcd0ff' : bv < 0.35 ? '#e6ecff' : bv < 0.8 ? '#fffaf0' : bv < 1.3 ? '#ffe6bf' : '#ffcd9a')

/** A low line of hills, the same from visit to visit. */
const hill = (az: number) => 1.1 + 0.8 * Math.sin(az * 3 * DEG + 1) + 0.5 * Math.sin(az * 8 * DEG) + 0.22 * Math.sin(az * 37 * DEG + 2) + 0.12 * Math.sin(az * 90 * DEG)

const mix = (a: number[], b: number[], t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`

/**
 * The sky as seen from a place, looking towards the horizon. Real stars (Yale Bright Star Catalogue),
 * with the planets and the Moon where they are at the given time. Drag, or use the arrow keys, to look around.
 */
export default function SkyView({ time, place, look, inset = 12, lang = 'en', children }: { time: number; place: Place; look: Horizontal; /** Space taken by controls at the bottom. */ inset?: number; lang?: Locale; children?: React.ReactNode }) {
  const t = SKY_COPY[lang]
  const canvas = useRef<HTMLCanvasElement>(null)
  const view = useRef({ az: look.az, alt: 24, fov: 118 })
  const drag = useRef<{ x: number; y: number; az: number; alt: number } | null>(null)
  const sky = useRef<Catalogue | null>(null)
  const placed = useRef<{ stars: (Horizontal | null)[]; key: string }>({ stars: [], key: '' })
  const request = useRef(0)
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading')
  const [figures, setFigures] = useState(true)
  const [labels, setLabels] = useState(true)

  const draw = useCallback(() => {
    const element = canvas.current
    const context = element?.getContext('2d')
    if (!element || !context) return
    const width = element.clientWidth
    const height = element.clientHeight
    if (!width || !height) return
    const ratio = Math.min(2, window.devicePixelRatio || 1)
    if (element.width !== Math.round(width * ratio) || element.height !== Math.round(height * ratio)) {
      element.width = Math.round(width * ratio)
      element.height = Math.round(height * ratio)
    }
    context.setTransform(ratio, 0, 0, ratio, 0, 0)

    // Stereographic projection: shapes stay true even near the edges.
    const { az: az0, alt: alt0, fov } = view.current
    const scale = Math.max(width, height * 1.25) / (4 * Math.tan((fov / 4) * DEG))
    // The horizon sits just above the controls at the bottom.
    const middle = height * 0.4
    const [sin0, cos0] = [Math.sin(alt0 * DEG), Math.cos(alt0 * DEG)]
    const project = (h: Horizontal): [number, number] | null => {
      const d = (h.az - az0) * DEG
      const [s, c] = [Math.sin(h.alt * DEG), Math.cos(h.alt * DEG)]
      const facing = sin0 * s + cos0 * c * Math.cos(d)
      if (facing < -0.25) return null
      const k = (2 * scale) / (1 + facing)
      return [width / 2 + k * c * Math.sin(d), middle - k * (cos0 * s - sin0 * c * Math.cos(d))]
    }

    // Sky colour follows the Sun: day, twilight, night.
    const sun = bodyHorizontal('sun', time, place)
    const dayness = Math.max(0, Math.min(1, (sun.alt + 12) / 14))
    const dark = Math.max(0, Math.min(1, (-sun.alt - 2) / 12))
    const gradient = context.createLinearGradient(0, 0, 0, height)
    gradient.addColorStop(0, mix([5, 7, 24], [46, 104, 182], dayness))
    gradient.addColorStop(0.75, mix([24, 22, 62], [150, 178, 214], dayness))
    gradient.addColorStop(1, mix([44, 30, 78], [240, 190, 150], dayness))
    context.fillStyle = gradient
    context.fillRect(0, 0, width, height)

    const data = sky.current
    if (data && dark > 0) {
      const key = `${time}|${place.lat}|${place.lon}`
      if (placed.current.key !== key) {
        placed.current = { key, stars: data.stars.map(([ra, dec]) => { const h = toHorizontal(ra, dec, time, place); return h.alt > -3 ? h : null }) }
      }
      const inside = (p: [number, number] | null, margin = 20): p is [number, number] => !!p && p[0] > -margin && p[0] < width + margin && p[1] > -margin && p[1] < height + margin
      if (figures) {
        context.strokeStyle = `rgba(150, 170, 255, ${0.42 * dark})`
        context.lineWidth = 1.1
        for (const { name, lines } of data.figures.constellations) {
          let [sx, sy, n] = [0, 0, 0]
          for (const line of lines) {
            context.beginPath()
            let open = false
            for (const [ra, dec] of line) {
              const p = project(toHorizontal(ra, dec, time, place))
              if (!p) { open = false; continue }
              if (open) context.lineTo(...p)
              else context.moveTo(...p)
              open = true
              sx += p[0]; sy += p[1]; n++
            }
            context.stroke()
          }
          if (labels && n && inside([sx / n, sy / n], 0)) {
            context.font = '500 13px system-ui, sans-serif'
            context.textAlign = 'center'
            context.fillStyle = `rgba(186, 200, 255, ${0.8 * dark})`
            context.fillText(name, sx / n, sy / n)
          }
        }
      }
      data.stars.forEach((star, i) => {
        const h = placed.current.stars[i]
        const p = h && project(h)
        if (!inside(p)) return
        const bright = (FAINTEST + 0.6 - star[2]) / 6
        context.globalAlpha = Math.min(1, 0.42 + bright) * dark
        context.fillStyle = starColor(star[3])
        context.beginPath()
        context.arc(p[0], p[1], 0.75 + bright * bright * 3.1, 0, 2 * Math.PI)
        context.fill()
      })
      context.globalAlpha = 1
      if (labels) {
        context.font = '12px system-ui, sans-serif'
        context.textAlign = 'left'
        context.fillStyle = `rgba(235, 238, 255, ${0.75 * dark})`
        for (const [name, ra, dec, mag] of data.figures.names) {
          if (mag > 1.5) continue
          const p = project(toHorizontal(ra, dec, time, place))
          if (inside(p, 0)) context.fillText(name, p[0] + 7, p[1] + 4)
        }
      }
    }

    for (const body of SKY_BODIES) {
      if (body !== 'moon' && body !== 'venus' && dark < 0.15) continue
      const p = project(bodyHorizontal(body, time, place))
      if (!p) continue
      if (body === 'moon') {
        // The lit side faces the Sun.
        const moon = moonState(time)
        const towards = project({ az: sun.az, alt: Math.max(-60, sun.alt) })
        const angle = towards ? Math.atan2(towards[1] - p[1], towards[0] - p[0]) : moon.waxing ? 0 : Math.PI
        const r = 13
        context.save()
        context.translate(...p)
        context.rotate(angle)
        context.shadowColor = 'rgba(255, 250, 225, 0.75)'
        context.shadowBlur = 26 * moon.illuminated
        context.fillStyle = '#3b3f58'
        context.beginPath()
        context.arc(0, 0, r, 0, 2 * Math.PI)
        context.fill()
        context.fillStyle = '#fffbea'
        context.beginPath()
        context.arc(0, 0, r, -Math.PI / 2, Math.PI / 2)
        const bulge = (2 * moon.illuminated - 1) * r
        context.ellipse(0, 0, Math.abs(bulge), r, 0, Math.PI / 2, -Math.PI / 2, bulge < 0)
        context.fill()
        context.restore()
      } else {
        context.shadowColor = COLORS[body]
        context.shadowBlur = 14
        context.fillStyle = COLORS[body]
        context.beginPath()
        context.arc(p[0], p[1], body === 'venus' ? 5.5 : body === 'jupiter' ? 5 : body === 'uranus' || body === 'neptune' ? 2.2 : 3.8, 0, 2 * Math.PI)
        context.fill()
        context.shadowBlur = 0
      }
      context.font = '600 14px system-ui, sans-serif'
      context.textAlign = 'left'
      context.fillStyle = '#fff'
      context.fillText(skyPlanet(body, lang), p[0] + (body === 'moon' ? 20 : 10), p[1] + 5)
    }

    // The ground, drawn last so that everything below the horizon is hidden.
    context.beginPath()
    let started = false
    for (let d = -130; d <= 130; d += 0.5) {
      const p = project({ az: az0 + d, alt: hill(az0 + d) })
      if (!p) continue
      if (started) context.lineTo(...p)
      else { context.moveTo(p[0], height + 400); context.lineTo(...p) }
      started = true
    }
    context.lineTo(width + 4000, height + 4000)
    context.lineTo(-4000, height + 4000)
    context.closePath()
    const ground = context.createLinearGradient(0, height * 0.6, 0, height)
    ground.addColorStop(0, mix([13, 22, 58], [52, 92, 78], dayness))
    ground.addColorStop(1, mix([5, 9, 28], [22, 48, 44], dayness))
    context.fillStyle = ground
    context.fill()

    context.textAlign = 'center'
    for (const [az, name] of DIRECTIONS) {
      const p = project({ az, alt: -0.6 })
      if (!p || p[0] < 0 || p[0] > width) continue
      context.font = `700 ${name.length === 1 ? 18 : 13}px system-ui, sans-serif`
      context.fillStyle = name.length === 1 ? '#fff' : 'rgba(255, 255, 255, 0.7)'
      context.fillText(name, p[0], Math.min(height - inset, p[1] + 10))
    }
  }, [time, place, figures, labels, inset, lang])

  const schedule = useCallback(() => {
    cancelAnimationFrame(request.current)
    request.current = requestAnimationFrame(draw)
  }, [draw])

  useEffect(() => {
    let current = true
    Promise.all(
      ['bsc5', 'constellations'].map((name) =>
        fetch(`/data/stars/${name}.json`).then((r) => {
          if (!r.ok) throw new Error(`${name}: ${r.status}`)
          return r.json()
        }),
      ),
    )
      .then(([stars, figureData]) => {
        if (!current) return
        sky.current = { stars: (stars.stars as Star[]).filter((s) => s[2] <= FAINTEST), figures: figureData as Figures }
        setStatus('ready')
      })
      .catch(() => current && setStatus('failed'))
    return () => {
      current = false
    }
  }, [])

  useEffect(schedule, [schedule, status])
  useEffect(() => {
    const observer = new ResizeObserver(schedule)
    if (canvas.current) observer.observe(canvas.current)
    return () => observer.disconnect()
  }, [schedule])

  // Choosing an object in the list turns the view towards it.
  useEffect(() => {
    view.current = { ...view.current, az: look.az, alt: Math.max(24, Math.min(60, look.alt - 8)) }
    schedule()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [look])

  const turn = (az: number, alt: number) => {
    view.current = { ...view.current, az: (view.current.az + az + 360) % 360, alt: Math.max(5, Math.min(85, view.current.alt + alt)) }
    schedule()
  }
  const zoom = (factor: number) => {
    view.current = { ...view.current, fov: Math.max(35, Math.min(150, view.current.fov * factor)) }
    schedule()
  }

  const toggle = 'min-h-10 rounded-full border px-4 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white'
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#05071a]">
      <canvas
        ref={canvas}
        role="img"
        tabIndex={0}
        aria-label={t.map}
        className="block h-full w-full cursor-grab touch-pan-y active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-purple-300"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          drag.current = { x: e.clientX, y: e.clientY, az: view.current.az, alt: view.current.alt }
        }}
        onPointerMove={(e) => {
          const d = drag.current
          if (!d) return
          const perPixel = view.current.fov / e.currentTarget.clientWidth
          view.current = {
            ...view.current,
            az: (d.az - (e.clientX - d.x) * perPixel + 720) % 360,
            alt: e.pointerType === 'mouse' ? Math.max(5, Math.min(85, d.alt + (e.clientY - d.y) * perPixel)) : d.alt,
          }
          schedule()
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
        onKeyDown={(e) => {
          const step: Record<string, [number, number]> = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, 6], ArrowDown: [0, -6] }
          if (!step[e.key]) return
          e.preventDefault()
          turn(...step[e.key])
        }}
      />
      <div className="absolute end-3 top-3 flex flex-col gap-2">
        {([['+', t.zoomIn, 0.8], ['−', t.zoomOut, 1.25]] as const).map(([sign, label, factor]) => (
          <button key={label} type="button" aria-label={label} onClick={() => zoom(factor)} className="h-11 w-11 rounded-full border border-white/25 bg-[#0a0e27]/80 text-xl text-white hover:bg-[#1b2250] focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
            {sign}
          </button>
        ))}
      </div>
      <div className="absolute start-3 top-3 flex flex-wrap gap-2 pe-16">
        {([[t.figures, figures, setFigures], [t.names, labels, setLabels]] as const).map(([name, on, set]) => (
          <button key={name} type="button" aria-pressed={on} onClick={() => set(!on)} className={`${toggle} ${on ? 'border-purple-300/60 bg-purple-600/70 text-white' : 'border-white/25 bg-[#0a0e27]/80 text-gray-300'}`}>
            {name}
          </button>
        ))}
      </div>
      {status === 'failed' && <p className="absolute inset-x-4 top-20 text-center text-sm text-amber-200">{lang === 'ar' ? 'تعذّر تحميل خريطة النجوم. الكواكب والمواعيد أدناه ما زالت تعمل.' : lang === 'es' ? 'No se pudo cargar el mapa de estrellas. Los planetas y las horas de abajo siguen funcionando.' : lang === 'zh' ? '星图未能加载。下方的行星和时间仍然可用。' : 'The star map could not be loaded. Planets and times below still work.'}</p>}
      {children}
    </div>
  )
}
