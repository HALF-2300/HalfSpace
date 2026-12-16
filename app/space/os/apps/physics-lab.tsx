'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { AU_KM, C_KM_S, CENTRAL_BODIES, computeOrbit, type CentralBodyId, type Orbit } from '@/lib/space/os/orbit'
import type { AppHandle } from '../engine/types'

type Inputs = { body: CentralBodyId; distance: string; speed: string }

const PRESETS: { name: string; inputs: Inputs }[] = [
  { name: 'Earth around the Sun', inputs: { body: 'sun', distance: '1', speed: '29.78' } },
  { name: 'Halley’s comet', inputs: { body: 'sun', distance: '0.5859', speed: '54.55' } },
  { name: 'Space station', inputs: { body: 'earth', distance: '6793', speed: '7.66' } },
  { name: 'Escaping Earth', inputs: { body: 'earth', distance: '6793', speed: '11.2' } },
  { name: 'Falling to the Moon', inputs: { body: 'moon', distance: '3000', speed: '0.9' } },
]

const field = 'h-10 w-full rounded-lg border border-white/15 bg-black/40 px-3 text-sm text-white'
const button = 'rounded-lg border border-white/15 px-3 py-2 text-sm text-white hover:bg-white/10 disabled:opacity-40'

/** The Sun is measured in astronomical units, everything else in km. */
const unitOf = (body: CentralBodyId) => (body === 'sun' ? { name: 'AU', km: AU_KM } : { name: 'km', km: 1 })

const format = (value: number, digits = 3) => value.toLocaleString('en-US', { maximumSignificantDigits: digits + 1 })
const formatDistance = (km: number, body: CentralBodyId) => `${format(km / unitOf(body).km)} ${unitOf(body).name}`
function formatTime(seconds: number) {
  const [value, unit] =
    seconds < 7200 ? [seconds / 60, 'minutes'] : seconds < 172_800 ? [seconds / 3600, 'hours'] : seconds < 63_115_200 ? [seconds / 86_400, 'days'] : [seconds / 31_557_600, 'years']
  return `${format(value)} ${unit}`
}

function restore(state: AppHandle['initialState']): Inputs {
  const s = state as Partial<Inputs> | null | undefined
  if (s && typeof s === 'object' && typeof s.distance === 'string' && typeof s.speed === 'string' && s.body && s.body in CENTRAL_BODIES) {
    return { body: s.body, distance: s.distance, speed: s.speed }
  }
  return PRESETS[0].inputs
}

export default function PhysicsLab({ os }: { os: AppHandle }) {
  const [inputs, setInputs] = useState(() => restore(os.initialState))
  const [running, setRunning] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const body = CENTRAL_BODIES[inputs.body]
  const unit = unitOf(inputs.body)

  const update = (next: Inputs) => {
    setInputs(next)
    os.saveState(next)
  }

  const result = useMemo<{ orbit: Orbit } | { error: string }>(() => {
    try {
      if (!inputs.distance.trim() || !inputs.speed.trim()) throw new RangeError('Enter a distance and a speed.')
      return { orbit: computeOrbit(inputs.body, Number(inputs.distance) * unit.km, Number(inputs.speed)) }
    } catch (error) {
      return { error: error instanceof RangeError ? error.message : 'These values could not be calculated.' }
    }
  }, [inputs, unit.km])
  const orbit = 'orbit' in result ? result.orbit : null

  const send = () => {
    if (!orbit) return
    const time = orbit.points[orbit.points.length - 1].t > 63_115_200 ? { unit: 'years', s: 31_557_600 } : orbit.points[orbit.points.length - 1].t > 172_800 ? { unit: 'days', s: 86_400 } : { unit: 'hours', s: 3600 }
    os.share({
      title: `Orbit around ${inputs.body === 'sun' || inputs.body === 'moon' ? 'the ' : ''}${body.name}: ${inputs.distance} ${unit.name}, ${inputs.speed} km/s`,
      columns: [{ name: 'Time', unit: time.unit }, { name: 'Distance', unit: unit.name }, { name: 'Speed', unit: 'km/s' }, { name: 'x', unit: unit.name }, { name: 'y', unit: unit.name }],
      rows: orbit.points.map((p) => [p.t / time.s, p.r / unit.km, p.v, p.x / unit.km, p.y / unit.km].map((n) => Number(n.toPrecision(8)))),
      notes: `Newtonian two-body model. Path: ${orbit.shape}, eccentricity ${orbit.eccentricity.toFixed(4)}.`,
    })
  }

  const facts: [string, string][] = orbit
    ? [
        ['Path', orbit.impact ? `Hits the surface after ${formatTime(orbit.points[orbit.points.length - 1].t)}` : orbit.periodS ? `Closed orbit (${orbit.shape})` : `Escapes (${orbit.shape})`],
        ['One orbit takes', orbit.periodS && !orbit.impact ? formatTime(orbit.periodS) : 'Never completes one'],
        ['Eccentricity', orbit.eccentricity.toFixed(4)],
        ['Closest point', orbit.impact ? 'The surface' : formatDistance(orbit.periapsisKm, inputs.body)],
        ['Farthest point', orbit.apoapsisKm ? formatDistance(orbit.apoapsisKm, inputs.body) : 'No limit'],
        ['Speed for a circle here', `${format(orbit.circularSpeed)} km/s`],
        ['Escape speed here', `${format(orbit.escapeSpeed)} km/s`],
      ]
    : []

  return (
    <div className="p-4 text-white sm:p-5">
      <div className="flex flex-wrap gap-5">
        <div className="min-w-0 flex-[1_1_210px] space-y-3">
          <label className="block text-xs text-white/70">
            Start from an example
            <select
              className={`${field} mt-1`}
              value={PRESETS.findIndex((p) => JSON.stringify(p.inputs) === JSON.stringify(inputs))}
              onChange={(e) => PRESETS[Number(e.target.value)] && update(PRESETS[Number(e.target.value)].inputs)}
            >
              <option value={-1}>Your own values</option>
              {PRESETS.map((preset, i) => (
                <option key={preset.name} value={i}>
                  {preset.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-xs text-white/70">
            Orbiting
            <select
              className={`${field} mt-1`}
              value={inputs.body}
              onChange={(e) => {
                // New body: start from a circular orbit three radii out, so the result makes sense.
                const next = e.target.value as CentralBodyId
                const km = next === 'sun' ? AU_KM : CENTRAL_BODIES[next].radiusKm * 3
                update({ body: next, distance: String(Number((km / unitOf(next).km).toPrecision(5))), speed: Math.sqrt(CENTRAL_BODIES[next].mu / km).toPrecision(5) })
              }}
            >
              {Object.entries(CENTRAL_BODIES).map(([id, b]) => (
                <option key={id} value={id}>
                  {b.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-xs text-white/70">
            Starting distance from its centre ({unit.name})
            <input className={`${field} mt-1`} inputMode="decimal" value={inputs.distance} onChange={(e) => update({ ...inputs, distance: e.target.value })} />
          </label>
          <label className="block text-xs text-white/70">
            Sideways speed (km/s)
            <input className={`${field} mt-1`} inputMode="decimal" value={inputs.speed} onChange={(e) => update({ ...inputs, speed: e.target.value })} />
          </label>
          <div className="flex flex-wrap gap-2 pt-1">
            <button type="button" className={button} onClick={() => setRunning(!running)} disabled={!orbit}>
              {running ? 'Pause' : 'Play'}
            </button>
            <button type="button" className={`${button} border-cyan-300/40 bg-cyan-400/15`} onClick={send} disabled={!orbit}>
              {os.shareLabel ?? 'Send results…'}
            </button>
          </div>
        </div>
        <div className="min-w-0 flex-[4_1_380px]">
          {orbit ? (
            <>
              <OrbitCanvas orbit={orbit} radiusKm={body.radiusKm} bodyId={inputs.body} running={running} />
              <dl className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-2">
                {facts.map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-white/10 bg-white/5 p-3">
                    <dt className="text-xs text-white/60">{label}</dt>
                    <dd className="mt-1 text-sm font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p role="alert" className="rounded-lg border border-amber-300/30 bg-amber-400/10 p-4 text-sm text-amber-100">
              {'error' in result && result.error}
            </p>
          )}
        </div>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-white/55">
        Exact Newtonian solution for a light object and one round body, with no air, other planets or relativity (so speeds stop at{' '}
        {format(0.1 * C_KM_S, 2)} km/s). Gravity and radius values: NASA JPL and the IAU.
      </p>
    </div>
  )
}

const COLORS: Record<CentralBodyId, string> = { sun: '#ffd166', earth: '#4ea8ff', moon: '#c9ccd6', mars: '#e0734d', jupiter: '#d9b38c' }

function OrbitCanvas({ orbit, radiusKm, bodyId, running }: { orbit: Orbit; radiusKm: number; bodyId: CentralBodyId; running: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const progress = useRef(0)

  useEffect(() => {
    progress.current = 0
  }, [orbit])

  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext('2d')
    if (!element || !context) return
    const { points } = orbit
    const total = points[points.length - 1].t
    let request = 0
    let before = performance.now()

    const draw = (now: number) => {
      const width = element.clientWidth
      const height = element.clientHeight
      if (width && height) {
        const ratio = Math.min(2, window.devicePixelRatio || 1)
        if (element.width !== Math.round(width * ratio) || element.height !== Math.round(height * ratio)) {
          element.width = Math.round(width * ratio)
          element.height = Math.round(height * ratio)
        }
        context.setTransform(ratio, 0, 0, ratio, 0, 0)
        context.clearRect(0, 0, width, height)
        if (running) progress.current = (progress.current + Math.min(100, now - before) / 9000) % 1

        // Fit the path and the body, same scale on both axes.
        let [left, right, bottom, top] = [-radiusKm, radiusKm, -radiusKm, radiusKm]
        for (const p of points) {
          left = Math.min(left, p.x)
          right = Math.max(right, p.x)
          bottom = Math.min(bottom, p.y)
          top = Math.max(top, p.y)
        }
        const scale = Math.min((width - 48) / (right - left), (height - 48) / (top - bottom))
        const toX = (x: number) => width / 2 + (x - (left + right) / 2) * scale
        const toY = (y: number) => height / 2 - (y - (bottom + top) / 2) * scale

        context.strokeStyle = 'rgba(103, 232, 249, 0.75)'
        context.lineWidth = 1.5
        context.beginPath()
        points.forEach((p, i) => (i ? context.lineTo(toX(p.x), toY(p.y)) : context.moveTo(toX(p.x), toY(p.y))))
        context.stroke()

        context.fillStyle = COLORS[bodyId]
        context.beginPath()
        context.arc(toX(0), toY(0), Math.max(4, radiusKm * scale), 0, 2 * Math.PI)
        context.fill()

        // Equal steps in time, so it visibly speeds up near the body.
        const t = progress.current * total
        let low = 0
        let high = points.length - 1
        while (high - low > 1) {
          const middle = (low + high) >> 1
          if (points[middle].t <= t) low = middle
          else high = middle
        }
        const [a, b] = [points[low], points[high]]
        const part = (t - a.t) / (b.t - a.t || 1)
        context.fillStyle = '#ffffff'
        context.beginPath()
        context.arc(toX(a.x + (b.x - a.x) * part), toY(a.y + (b.y - a.y) * part), 4.5, 0, 2 * Math.PI)
        context.fill()

        context.fillStyle = 'rgba(255, 255, 255, 0.65)'
        context.font = '12px system-ui, sans-serif'
        context.fillText(`Time: ${formatTime(t)}`, 12, height - 12)
        if (radiusKm * scale < 4) {
          context.textAlign = 'right'
          context.fillText('Body drawn larger than scale', width - 12, height - 12)
          context.textAlign = 'left'
        }
      }
      before = now
      if (running) request = requestAnimationFrame(draw)
    }
    request = requestAnimationFrame(draw)
    const observer = new ResizeObserver(() => {
      if (!running) requestAnimationFrame(draw)
    })
    observer.observe(element)
    return () => {
      cancelAnimationFrame(request)
      observer.disconnect()
    }
  }, [orbit, radiusKm, bodyId, running])

  return <canvas ref={canvas} role="img" aria-label={`Path of the object: ${orbit.impact ? 'it hits the surface' : orbit.shape}`} className="block h-[300px] w-full rounded-xl border border-white/10 bg-black/50" />
}
