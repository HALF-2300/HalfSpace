'use client'

import { useEffect, useRef, useState } from 'react'
import { stamp } from '@/lib/play/passport'

const C = 299_792.458
const AU = 149_597_870.7
/** Average distance from the Sun (NASA fact sheets). Voyager 1 is left out, as its distance changes daily. */
const STOPS: { name: string; km: number; color: string; size: number; ring?: boolean; text: string }[] = [
  { name: 'Mercury', km: 0.387 * AU, color: '#b5a89a', size: 0.3, text: 'The smallest planet, baked by day and frozen by night.' },
  { name: 'Venus', km: 0.723 * AU, color: '#f0dca8', size: 0.55, text: 'The hottest planet, wrapped in thick cloud.' },
  { name: 'Earth', km: AU, color: '#4ea8ff', size: 0.57, text: 'Everyone you know is here. The light you see by today left the Sun when you did.' },
  { name: 'Mars', km: 1.524 * AU, color: '#e0734d', size: 0.4, text: 'A radio message from a rover here takes this long again to get home, more or less.' },
  { name: 'Jupiter', km: 5.203 * AU, color: '#d9b38c', size: 1, text: 'All the other planets would fit inside it.' },
  { name: 'Saturn', km: 9.537 * AU, color: '#f0d79a', size: 0.86, ring: true, text: 'Its rings are mostly ice, and in places only tens of metres thick.' },
  { name: 'Uranus', km: 19.19 * AU, color: '#a8e6ea', size: 0.68, text: 'It rolls around the Sun on its side.' },
  { name: 'Neptune', km: 30.07 * AU, color: '#6f97ff', size: 0.67, text: 'The last planet. The next star is still more than four years away.' },
]
const END = STOPS[STOPS.length - 1].km
const SPEEDS = [
  ['Light', C],
  ['Voyager 1, leaving the Solar System', 17],
  ['The space station', 7.66],
  ['An airliner', 0.25],
] as const
const RATES = [1, 10, 60, 600]

const duration = (s: number) => {
  if (s < 60) return `${Math.floor(s)} s`
  if (s < 3600) return `${Math.floor(s / 60)} min ${Math.floor(s % 60)} s`
  if (s < 172_800) return `${Math.floor(s / 3600)} h ${Math.floor((s / 60) % 60)} min`
  if (s < 2 * 31_557_600) return `${Math.round(s / 86_400)} days`
  return `${Math.round(s / 31_557_600).toLocaleString('en-US')} years`
}

export default function LightSpeed() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const seconds = useRef(0)
  const rate = useRef(60)
  const running = useRef(false)
  const [state, setState] = useState<'ready' | 'riding' | 'paused' | 'done'>('ready')
  const [speed, setSpeed] = useState(60)
  const [shown, setShown] = useState(0)
  const [calm, setCalm] = useState(false)
  rate.current = speed
  running.current = state === 'riding'

  useEffect(() => setCalm(window.matchMedia('(prefers-reduced-motion: reduce)').matches), [])
  useEffect(() => {
    if (state === 'done') stamp('light', 'Neptune')
  }, [state])

  useEffect(() => {
    const element = canvas.current
    const c = element?.getContext('2d')
    if (!element || !c) return
    const stars = Array.from({ length: 360 }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() }))
    let request = 0
    let before = performance.now()
    let told = 0
    const frame = (now: number) => {
      request = requestAnimationFrame(frame)
      const dt = Math.min(0.1, (now - before) / 1000)
      before = now
      if (running.current) {
        seconds.current = Math.min(END / C, seconds.current + dt * rate.current)
        if (seconds.current >= END / C) setState('done')
      }
      if (now - told > 100) {
        told = now
        setShown(seconds.current)
      }
      const ratio = Math.min(1.5, window.devicePixelRatio || 1)
      const [w, h] = [Math.round(element.clientWidth * ratio), Math.round(element.clientHeight * ratio)]
      if (!w || !h) return
      if (element.width !== w || element.height !== h) {
        element.width = w
        element.height = h
      }
      c.fillStyle = '#04051a'
      c.fillRect(0, 0, w, h)
      const km = seconds.current * C

      // The Sun, behind: a glow that fades as it falls away.
      const sunlight = 1 / (1 + (km / AU) * 4)
      const glow = c.createRadialGradient(w / 2, h * 1.15, 0, w / 2, h * 1.15, h * (0.5 + sunlight))
      glow.addColorStop(0, `rgba(255, 214, 120, ${0.75 * sunlight + 0.05})`)
      glow.addColorStop(1, 'rgba(255, 180, 80, 0)')
      c.fillStyle = glow
      c.fillRect(0, 0, w, h)

      // Streaks are for the feeling of movement: real stars would not visibly move.
      const flow = calm ? 0 : running.current ? 0.35 + Math.log10(rate.current + 1) * 0.28 : 0.02
      c.lineCap = 'round'
      for (const star of stars) {
        star.z -= dt * flow
        if (star.z < 0.03) Object.assign(star, { x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: 1 })
        const size = Math.max(w, h) / 2
        const [x, y] = [w / 2 + (star.x / star.z) * size, h * 0.45 + (star.y / star.z) * size]
        const tail = star.z + flow * 0.05
        c.strokeStyle = `rgba(205, 215, 255, ${Math.min(1, 1.1 - star.z)})`
        c.lineWidth = (1 - star.z) * 2 * ratio + 0.3
        c.beginPath()
        c.moveTo(w / 2 + (star.x / tail) * size, h * 0.45 + (star.y / tail) * size)
        c.lineTo(x + 0.1, y)
        c.stroke()
      }

      // The next planet grows as it comes near, then passes to one side.
      const next = STOPS.findIndex((s) => s.km > km * 0.999 - 2e6)
      STOPS.forEach((stop, i) => {
        if (i < next - 1 || i > next) return
        const span = stop.km - (STOPS[i - 1]?.km ?? 0)
        const ahead = (stop.km - km) / span
        if (ahead < -0.08 || ahead > 1) return
        const near = Math.max(0, 1 - Math.abs(ahead)) ** 9
        const r = Math.max(1.6 * ratio, near * stop.size * h * 0.3)
        const side = i % 2 ? -1 : 1
        const x = w / 2 + side * (w * 0.04 + near * w * 0.2) + (ahead < 0 ? side * -ahead * w * 9 : 0)
        const y = h * 0.45 - near * h * 0.05
        const light = c.createRadialGradient(x, y + r * 0.6, r * 0.1, x, y, r)
        light.addColorStop(0, '#fff')
        light.addColorStop(0.35, stop.color)
        light.addColorStop(1, '#0a0a20')
        c.fillStyle = r < 4 ? stop.color : light
        c.beginPath()
        c.arc(x, y, r, 0, 2 * Math.PI)
        c.fill()
        if (stop.ring && r > 4) {
          c.strokeStyle = 'rgba(240, 215, 154, 0.7)'
          c.lineWidth = r * 0.14
          c.beginPath()
          c.ellipse(x, y, r * 1.8, r * 0.4, -0.3, -0.2, Math.PI + 0.2)
          c.stroke()
        }
      })
    }
    request = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(request)
  }, [calm])

  const km = shown * C
  const passed = STOPS.filter((s) => s.km <= km + 1)
  const next = STOPS[passed.length]
  const latest = passed[passed.length - 1]
  const jump = () => {
    if (!next) return
    seconds.current = Math.max(seconds.current, (next.km - Math.min(next.km * 0.02, 12 * C)) / C)
    setState('riding')
  }
  const start = () => {
    if (state === 'done') seconds.current = 0
    setState(state === 'riding' ? 'paused' : 'riding')
  }
  const button = 'min-h-11 rounded-xl border border-white/25 bg-[#0a0e27]/80 px-4 text-sm font-semibold text-white hover:bg-[#1b2250] focus:outline-none focus-visible:ring-2 focus-visible:ring-white'
  return (
    <>
      <div className="relative h-[72svh] min-h-[520px] overflow-hidden rounded-3xl border border-white/15 bg-[#04051a]">
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-[#04051a] to-transparent p-5 pb-10 text-center">
          <p className="text-sm text-gray-300">Time since leaving the Sun, at light speed</p>
          <p className="text-5xl font-bold tabular-nums text-white sm:text-6xl">{duration(shown)}</p>
          <p className="mt-1 text-lg tabular-nums text-cyan-200">{km < 1e9 ? `${(km / 1e6).toFixed(1)} million km` : `${(km / 1e9).toFixed(2)} billion km`}</p>
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#04051a] via-[#04051a]/85 to-transparent p-5 pt-16 text-center">
          <p role="status" className="mx-auto min-h-[3.5rem] max-w-xl text-white">
            {state === 'done' ? <strong>You have reached Neptune, {duration(END / C)} from the Sun.</strong> : latest ? <><strong>You passed {latest.name}.</strong> {latest.text}</> : 'Nothing can overtake you. Even so, there is a lot of space to cross.'}
          </p>
          {next && state !== 'ready' && <p className="text-sm text-gray-300">Next: {next.name}, in {duration((next.km - km) / C)}</p>}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <button type="button" onClick={start} className="min-h-11 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 font-bold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
              {state === 'ready' ? 'Leave the Sun' : state === 'riding' ? 'Pause' : state === 'done' ? 'Ride again' : 'Continue'}
            </button>
            {next && <button type="button" onClick={jump} className={button}>Skip to {next.name}</button>}
            <div role="group" aria-label="Clock speed" className="flex gap-1">
              {RATES.map((r) => (
                <button key={r} type="button" aria-pressed={speed === r} onClick={() => setSpeed(r)} className={`${button} ${speed === r ? 'border-cyan-300 text-cyan-200' : ''}`}>
                  {r === 1 ? 'Real time' : `${r}×`}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section aria-labelledby="slower" className="mt-10">
        <h2 id="slower" className="text-2xl font-bold text-white">How long would anything else take?</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-gray-200">
            <thead className="text-sm text-gray-400">
              <tr><th scope="col" className="py-2 pe-4 font-medium">From the Sun to</th>{SPEEDS.map(([name]) => <th key={name} scope="col" className="py-2 pe-4 font-medium">{name}</th>)}</tr>
            </thead>
            <tbody>
              {STOPS.map((stop) => (
                <tr key={stop.name} className="border-t border-white/10">
                  <th scope="row" className="py-2.5 pe-4 font-semibold text-white">{stop.name}</th>
                  {SPEEDS.map(([name, v]) => <td key={name} className="py-2.5 pe-4 tabular-nums">{duration(stop.km / v)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-gray-400">Straight-line times at a steady speed, using average distances. Real spacecraft follow longer, curved paths.</p>
      </section>
    </>
  )
}
