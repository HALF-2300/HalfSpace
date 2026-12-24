'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { advance, BOARD, GOAL_R, launch, LEVELS, MAX_PULL, placeAt, PROBE_R, starsFor, STEPS_PER_SECOND, type Flight } from '@/lib/play/gravityShot'
import { stamp } from '@/lib/play/passport'

const KEY = 'halfspace_gravity_shot'
type Result = 'aim' | 'flying' | 'goal' | 'crash' | 'lost'

/** Fixed background stars. */
const STARS = Array.from({ length: 130 }, (_, i) => [(i * 397.13) % BOARD.w, (i * 211.77) % BOARD.h, 0.5 + ((i * 7) % 10) / 9])

export default function GravityShot() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [index, setIndex] = useState(0)
  const [shots, setShots] = useState(0)
  const [result, setResult] = useState<Result>('aim')
  const [best, setBest] = useState<number[]>([])
  const [angle, setAngle] = useState(0)
  const [power, setPower] = useState(70)
  const [copied, setCopied] = useState(false)
  const pull = useRef<[number, number] | null>(null)
  const flight = useRef<Flight | null>(null)
  const trail = useRef<[number, number][]>([])
  const old = useRef<[number, number][][]>([])
  const level = LEVELS[index]

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]')
      if (Array.isArray(saved)) setBest(LEVELS.map((_, i) => ([1, 2, 3].includes(saved[i]) ? saved[i] : 0)))
    } catch {
      // Damaged or blocked storage: start fresh.
    }
  }, [])

  const reset = useCallback((next: number) => {
    setIndex(next)
    setShots(0)
    setResult('aim')
    flight.current = null
    trail.current = []
    old.current = []
    pull.current = null
    const l = LEVELS[next]
    setAngle(Math.round((Math.atan2(l.start[1] - l.goal[1], l.goal[0] - l.start[0]) * 180) / Math.PI))
  }, [])
  useEffect(() => reset(0), [reset])

  const fire = useCallback(
    (x: number, y: number) => {
      if (flight.current?.state === 'flying' || Math.hypot(x, y) < 25) return
      if (trail.current.length) old.current = [...old.current.slice(-3), trail.current]
      trail.current = [[...level.start]]
      flight.current = launch(level, x, y)
      setShots((n) => n + 1)
      setResult('flying')
    },
    [level],
  )

  // One loop draws the board and, after a launch, moves the probe in fixed steps.
  useEffect(() => {
    const element = canvas.current
    const c = element?.getContext('2d')
    if (!element || !c) return
    let request = 0
    let before = performance.now()
    let debt = 0
    const frame = (now: number) => {
      request = requestAnimationFrame(frame)
      const dt = Math.max(0, Math.min(0.05, (now - before) / 1000))
      before = now
      const f = flight.current
      if (f?.state === 'flying') {
        debt += dt * STEPS_PER_SECOND
        let next = f
        for (; debt >= 1 && next.state === 'flying'; debt--) next = advance(level, next)
        flight.current = next
        trail.current.push([next.x, next.y])
        if (next.state !== 'flying') {
          debt = 0
          setResult(next.state)
        }
      }
      const ratio = Math.min(2, window.devicePixelRatio || 1)
      const width = Math.round(element.clientWidth * ratio)
      if (!width) return
      const height = Math.round((width * BOARD.h) / BOARD.w)
      if (element.width !== width || element.height !== height) {
        element.width = width
        element.height = height
      }
      c.setTransform(width / BOARD.w, 0, 0, width / BOARD.w, 0, 0)
      c.fillStyle = '#05071a'
      c.fillRect(0, 0, BOARD.w, BOARD.h)
      for (const [x, y, r] of STARS) {
        c.fillStyle = `rgba(220, 226, 255, ${0.25 + r * 0.3})`
        c.fillRect(x, y, r * 1.6, r * 1.6)
      }

      const time = flight.current?.t ?? 0
      // Pull of each world, as faint rings.
      for (const p of level.planets) {
        const [x, y] = placeAt(p, time)
        if (p.orbit) {
          c.strokeStyle = 'rgba(255, 255, 255, 0.12)'
          c.lineWidth = 1.5
          c.beginPath()
          c.arc(p.x, p.y, p.orbit.radius, 0, 2 * Math.PI)
          c.stroke()
        }
        const reach = Math.sqrt(p.m / 60)
        const glow = c.createRadialGradient(x, y, p.r, x, y, reach)
        glow.addColorStop(0, p.hole ? 'rgba(255, 170, 80, 0.5)' : 'rgba(140, 130, 255, 0.22)')
        glow.addColorStop(1, 'rgba(140, 130, 255, 0)')
        c.fillStyle = glow
        c.beginPath()
        c.arc(x, y, reach, 0, 2 * Math.PI)
        c.fill()
      }

      old.current.forEach((line, i) => drawTrail(c, line, `rgba(160, 170, 255, ${0.1 + 0.06 * i})`))
      drawTrail(c, trail.current, 'rgba(103, 232, 249, 0.9)')

      const pulse = 1 + 0.08 * Math.sin(now / 260)
      c.strokeStyle = '#6ee7a8'
      c.lineWidth = 4
      for (const k of [1, 0.62]) {
        c.beginPath()
        c.arc(level.goal[0], level.goal[1], GOAL_R * k * pulse, 0, 2 * Math.PI)
        c.stroke()
      }

      for (const p of level.planets) {
        const [x, y] = placeAt(p, time)
        if (p.hole) {
          c.fillStyle = '#000'
          c.strokeStyle = '#ffb45e'
          c.lineWidth = 6
        } else {
          const light = c.createRadialGradient(x - p.r * 0.35, y - p.r * 0.35, p.r * 0.1, x, y, p.r)
          light.addColorStop(0, '#fff')
          light.addColorStop(0.25, p.color)
          light.addColorStop(1, '#0a0a1e')
          c.fillStyle = light
        }
        c.beginPath()
        c.arc(x, y, p.r, 0, 2 * Math.PI)
        c.fill()
        if (p.hole) c.stroke()
        if (p.ring) {
          c.strokeStyle = 'rgba(240, 215, 154, 0.75)'
          c.lineWidth = 9
          c.beginPath()
          c.ellipse(x, y, p.r * 1.75, p.r * 0.42, -0.35, -0.25, Math.PI + 0.25)
          c.stroke()
        }
      }

      const aim = pull.current
      if (aim && flight.current?.state !== 'flying') {
        // Shows only the first moments of the path: the rest is the puzzle.
        let preview = launch(level, aim[0], aim[1])
        c.fillStyle = 'rgba(255, 255, 255, 0.8)'
        for (let i = 1; i <= 110 && preview.state === 'flying'; i++) {
          preview = advance(level, preview)
          if (i % 11 === 0) {
            c.beginPath()
            c.arc(preview.x, preview.y, 3.4 - i / 60, 0, 2 * Math.PI)
            c.fill()
          }
        }
        const k = Math.min(1, MAX_PULL / (Math.hypot(...aim) || 1))
        c.strokeStyle = 'rgba(255, 180, 94, 0.9)'
        c.lineWidth = 4
        c.beginPath()
        c.moveTo(...level.start)
        c.lineTo(level.start[0] + aim[0] * k, level.start[1] + aim[1] * k)
        c.stroke()
      }
      const showing = flight.current && flight.current.state !== 'lost' ? flight.current : null
      const [x, y] = showing && showing.state !== 'crash' ? [showing.x, showing.y] : level.start
      c.fillStyle = '#fff'
      c.shadowColor = '#67e8f9'
      c.shadowBlur = 18
      c.beginPath()
      c.arc(x, y, PROBE_R + 2, 0, 2 * Math.PI)
      c.fill()
      c.shadowBlur = 0
      if (showing?.state === 'crash') {
        c.fillStyle = '#ff9466'
        c.beginPath()
        c.arc(showing.x, showing.y, 14, 0, 2 * Math.PI)
        c.fill()
      }
    }
    request = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(request)
  }, [level])

  useEffect(() => {
    if (result !== 'goal') return
    stamp('gravity', LEVELS[index]?.name ?? 'goal')
    setBest((before) => {
      const next = LEVELS.map((_, i) => Math.max(before[i] ?? 0, i === index ? starsFor(shots) : 0))
      try {
        localStorage.setItem(KEY, JSON.stringify(next))
      } catch {
        // Not remembered.
      }
      return next
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result])

  const toBoard = (event: React.PointerEvent<HTMLCanvasElement>): [number, number] => {
    const box = event.currentTarget.getBoundingClientRect()
    return [((event.clientX - box.left) / box.width) * BOARD.w, ((event.clientY - box.top) / box.height) * BOARD.h]
  }
  const grabbed = useRef<[number, number] | null>(null)
  const total = best.reduce((sum, n) => sum + n, 0)
  const share = async () => {
    const text = `Gravity Shot: ${total} of ${LEVELS.length * 3} stars ⭐\n${best.map((n) => '⭐'.repeat(n) || '·').join(' ')}\n${window.location.origin}/play/gravity`
    try {
      if (navigator.share && /android|iphone|ipad/i.test(navigator.userAgent)) await navigator.share({ text })
      else {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 3000)
      }
    } catch {
      // Closed.
    }
  }

  const button = 'min-h-11 rounded-xl border border-white/20 px-4 text-sm font-semibold text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-40'
  const says: Record<Result, string> = {
    aim: level.hint,
    flying: 'In flight…',
    goal: `You made it in ${shots} ${shots === 1 ? 'shot' : 'shots'}! ${'⭐'.repeat(starsFor(shots))}`,
    crash: 'Crashed. Pull back and try again.',
    lost: 'Lost in space. Pull back and try again.',
  }
  return (
    <div className="mx-auto max-w-[max(340px,calc((100svh-270px)*1.6))]">
      <ol className="flex flex-wrap gap-2" aria-label="Levels">
        {LEVELS.map((l, i) => (
          <li key={l.name}>
            <button type="button" onClick={() => reset(i)} aria-current={i === index ? 'true' : undefined} aria-label={`Level ${i + 1}, ${l.name}, ${best[i] ?? 0} of 3 stars`} className={`h-14 w-14 rounded-xl border text-sm font-bold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${i === index ? 'border-cyan-300 bg-cyan-900/50' : 'border-white/20 bg-white/5 hover:bg-white/10'}`}>
              {i + 1}
              <span aria-hidden="true" className="block text-[10px] leading-tight">{'★'.repeat(best[i] ?? 0) || ' '}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6">
        <h2 className="text-xl font-bold text-white">{index + 1}. {level.name}</h2>
        <p className="text-sm text-gray-300">Shots: {shots}</p>
      </div>
      <p role="status" className="mt-1 min-h-6 text-gray-200">{says[result]}</p>
      <canvas
        ref={canvas}
        role="img"
        aria-label="Game board. Drag back from the probe and let go to launch, or use the angle and power controls below."
        className="mt-3 block aspect-[1000/625] w-full cursor-crosshair touch-none rounded-2xl border border-white/15"
        onPointerDown={(e) => {
          if (flight.current?.state === 'flying' || result === 'goal') return
          e.currentTarget.setPointerCapture(e.pointerId)
          grabbed.current = toBoard(e)
          pull.current = [0, 0]
        }}
        onPointerMove={(e) => {
          if (!grabbed.current) return
          const [x, y] = toBoard(e)
          pull.current = [x - grabbed.current[0], y - grabbed.current[1]]
        }}
        onPointerUp={() => {
          if (grabbed.current && pull.current) fire(...pull.current)
          grabbed.current = null
          pull.current = null
        }}
        onPointerCancel={() => {
          grabbed.current = null
          pull.current = null
        }}
      />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {result === 'goal' && index < LEVELS.length - 1 && (
          <button type="button" autoFocus onClick={() => reset(index + 1)} className="min-h-11 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 font-bold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
            Next level
          </button>
        )}
        <button type="button" onClick={() => reset(index)} className={button}>Start level again</button>
        {total > 0 && <button type="button" onClick={share} className={button}>{copied ? 'Copied' : `Share my ${total} stars`}</button>}
      </div>
      <details className="mt-4 text-gray-300">
        <summary className="cursor-pointer py-2 text-sm">Play with the keyboard, or set exact values</summary>
        <form
          className="flex flex-wrap items-end gap-4 pt-2"
          onSubmit={(e) => {
            e.preventDefault()
            const a = (angle * Math.PI) / 180
            fire(-Math.cos(a) * power * (MAX_PULL / 100), Math.sin(a) * power * (MAX_PULL / 100))
          }}
        >
          <label className="text-sm">Direction in degrees (0 right, 90 up)
            <input type="number" min={-360} max={360} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="mt-1 block h-11 w-32 rounded-lg border border-white/20 bg-black/40 px-3 text-white" />
          </label>
          <label className="text-sm">Power, %
            <input type="number" min={15} max={100} value={power} onChange={(e) => setPower(Number(e.target.value))} className="mt-1 block h-11 w-28 rounded-lg border border-white/20 bg-black/40 px-3 text-white" />
          </label>
          <button disabled={result === 'flying' || result === 'goal'} className={button}>Launch</button>
        </form>
      </details>
    </div>
  )
}

function drawTrail(c: CanvasRenderingContext2D, line: [number, number][], color: string) {
  if (line.length < 2) return
  c.strokeStyle = color
  c.lineWidth = 2.5
  c.lineJoin = 'round'
  c.beginPath()
  line.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
  c.stroke()
}
