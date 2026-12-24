'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { Lang } from '@/data/journeys/types'
import { GRAVITY, landing, SAFE, START, step, type Landing, type State, type WorldId } from '@/lib/journeys/lander'
import { stamp } from '@/lib/play/passport'

const CRAFT = { thrustN: 30_000, fuelKg: 600 }
export type FlightRecord = { world: WorldId; landing: Exclude<Landing, 'flying'>; seconds: number; fuelUsed: number; down: number; side: number; hover: number; track: { t: number; h: number; v: number }[] }

const T = {
  en: {
    worlds: { moon: 'Moon', mars: 'Mars, without air', earth: 'Earth, without air' }, world: 'Land on', start: 'Start the descent', again: 'Try again', height: 'Height', down: 'Falling', side: 'Drift', fuel: 'Fuel', engine: 'Engine', left: 'Lean left', right: 'Lean right',
    keys: 'Hold the engine button or the up arrow. Lean with the left and right arrows.', rising: 'Rising',
    safe: (f: number) => `The Eagle has landed! ${f} kg of fuel left.`, hard: 'Down, but hard. The legs are bent: the crew is safe, the lander is not going home.', crash: 'Crashed.',
    why: { fast: 'You came down too fast. Start braking higher up.', drift: 'You were still drifting sideways. Lean against the drift while you have height.', tilt: 'You were leaning when you touched down. Let go of the arrows before the ground.', fuel: 'The tank ran dry. Hovering uses fuel without getting you down.' },
    earth: 'This engine can’t even hold the craft up on Earth. Our gravity is six times the Moon’s.',
  },
  ar: {
    worlds: { moon: 'القمر', mars: 'المريخ دون هواء', earth: 'الأرض دون هواء' }, world: 'اهبط على', start: 'ابدأ الهبوط', again: 'حاول مجددًا', height: 'الارتفاع', down: 'السقوط', side: 'الانجراف', fuel: 'الوقود', engine: 'المحرك', left: 'ميل يسارًا', right: 'ميل يمينًا',
    keys: 'اضغط باستمرار على زر المحرك أو السهم العلوي. ومِل بالسهمين الأيمن والأيسر.', rising: 'الصعود',
    safe: (f: number) => `هبوط ناجح! بقي ${f} كغ من الوقود.`, hard: 'وصلت، لكن بعنف. انثنت الأرجل: الطاقم سالم، أما المركبة فلن تعود.', crash: 'تحطمت المركبة.',
    why: { fast: 'كنت تهبط بسرعة كبيرة. ابدأ الكبح على ارتفاع أعلى.', drift: 'كنت ما زلت تنجرف جانبًا. مِل عكس الانجراف ما دام لديك ارتفاع.', tilt: 'كنت مائلًا عند ملامسة السطح. اترك السهمين قبل الوصول.', fuel: 'فرغ الخزان. التحليق في المكان يستهلك الوقود دون أن يقربك من السطح.' },
    earth: 'لا يستطيع هذا المحرك حتى حمل المركبة على الأرض، فجاذبيتها ستة أضعاف جاذبية القمر.',
  },
}

/** A fixed, even scatter between 0 and 1. */
const scatter = (i: number) => {
  const n = Math.sin(i * 127.1) * 43758.5453
  return n - Math.floor(n)
}
const CRATERS = [[-310, 26], [-205, 14], [-120, 20], [-62, 9], [70, 12], [140, 24], [235, 15], [330, 30]]

export default function LandingActivity({ lang, onDone, onFlight }: { lang: Lang; onDone: () => void; onFlight: (flight: FlightRecord) => void }) {
  const t = T[lang]
  const canvas = useRef<HTMLCanvasElement>(null)
  const board = useRef<HTMLDivElement>(null)
  const state = useRef<State>({ ...START, fuel: CRAFT.fuelKg })
  const input = useRef({ engine: false, left: false, right: false })
  const track = useRef<FlightRecord['track']>([])
  const hover = useRef(0)
  const [phase, setPhase] = useState<'ready' | Landing>('ready')
  const phaseNow = useRef(phase)
  phaseNow.current = phase
  const [world, setWorld] = useState<WorldId>('moon')
  const [shown, setShown] = useState<State>(state.current)
  const report = useRef({ onDone, onFlight })
  report.current = { onDone, onFlight }

  const begin = () => {
    state.current = { ...START, fuel: CRAFT.fuelKg }
    track.current = [{ t: 0, h: START.h, v: -START.vy }]
    hover.current = 0
    input.current = { engine: false, left: false, right: false }
    setShown(state.current)
    setPhase('flying')
    canvas.current?.focus({ preventScroll: true })
    // The board and its buttons together: on a phone the buttons can start below the screen.
    board.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }

  useEffect(() => {
    const element = canvas.current
    const c = element?.getContext('2d')
    if (!element || !c) return
    let request = 0
    let before = performance.now()
    let debt = 0
    let told = 0
    let flame = 0
    const frame = (now: number) => {
      request = requestAnimationFrame(frame)
      const dt = Math.max(0, Math.min(0.1, (now - before) / 1000))
      before = now
      const keys = input.current
      if (phaseNow.current === 'flying') {
        debt += dt * 60
        let s = state.current
        for (; debt >= 1 && s.h > 0; debt--) {
          s = step(s, CRAFT, GRAVITY[world], { throttle: keys.engine ? 1 : 0, turn: keys.left === keys.right ? 0 : keys.left ? -1 : 1 })
          if (Math.abs(s.vy) < 2.5) hover.current += 1 / 60
          if (Math.round(s.t * 60) % 15 === 0) track.current.push({ t: s.t, h: Math.max(0, s.h), v: -s.vy })
        }
        state.current = s
        // Someone who climbs away for good has not landed.
        if (s.h > 3000 || s.t > 600) {
          phaseNow.current = 'ready'
          setPhase('ready')
        }
        const result = landing(s)
        if (result !== 'flying') {
          phaseNow.current = result
          state.current = { ...s, h: 0 }
          setPhase(result)
          track.current.push({ t: s.t, h: 0, v: -s.vy })
          report.current.onFlight({ world, landing: result, seconds: s.t, fuelUsed: CRAFT.fuelKg - s.fuel, down: -s.vy, side: Math.abs(s.vx), hover: hover.current, track: track.current })
          if (result === 'safe') stamp('moon', world)
          report.current.onDone()
          setShown(state.current)
        }
        if (now - told > 90) {
          told = now
          setShown(s)
        }
      }

      const ratio = Math.min(2, window.devicePixelRatio || 1)
      const [w, h] = [element.clientWidth, element.clientHeight]
      if (!w || !h) return
      if (element.width !== Math.round(w * ratio) || element.height !== Math.round(h * ratio)) {
        element.width = Math.round(w * ratio)
        element.height = Math.round(h * ratio)
      }
      c.setTransform(ratio, 0, 0, ratio, 0, 0)
      const s = state.current
      c.fillStyle = '#03040c'
      c.fillRect(0, 0, w, h)
      for (let i = 0; i < 110; i++) {
        c.fillStyle = `rgba(230, 235, 255, ${0.25 + ((i * 37) % 60) / 100})`
        c.fillRect(scatter(i) * w, scatter(i + 500) * h * 0.88, 1 + (i % 3) * 0.5, 1 + (i % 3) * 0.5)
      }
      // The view closes in as the ground comes near. Nothing is stretched: the craft is drawn larger than scale.
      const span = Math.max(90, Math.min(520, s.h * 1.35 + 60))
      const scale = (h * 0.82) / span
      const ground = h * 0.88
      const centre = s.x * 0.85
      const X = (x: number) => w / 2 + (x - centre) * scale
      const colours = world === 'moon' ? ['#8c8c93', '#4c4c55'] : world === 'mars' ? ['#b5674a', '#6d3526'] : ['#5b7f54', '#2d4a35']
      const soil = c.createLinearGradient(0, ground, 0, h)
      soil.addColorStop(0, colours[0])
      soil.addColorStop(1, colours[1])
      c.fillStyle = soil
      c.fillRect(0, ground, w, h - ground)
      c.fillStyle = 'rgba(0, 0, 0, 0.28)'
      for (const [x, r] of CRATERS) {
        c.beginPath()
        c.ellipse(X(x), ground + 5 + r * scale * 0.12, r * scale, Math.max(2, r * scale * 0.16), 0, 0, 2 * Math.PI)
        c.fill()
      }
      c.strokeStyle = '#6ee7a8'
      c.lineWidth = 3
      c.beginPath()
      c.moveTo(X(-30), ground + 1)
      c.lineTo(X(30), ground + 1)
      c.stroke()

      const size = Math.max(15, Math.min(34, 9 * scale))
      const y = ground - Math.max(0, s.h) * scale - size * 0.62
      c.save()
      c.translate(X(s.x), Math.max(size, y))
      c.rotate((s.tilt * Math.PI) / 180)
      flame += ((keys.engine && s.fuel > 0 && phaseNow.current === 'flying' ? 1 : 0) - flame) * 0.35
      if (flame > 0.05) {
        const length = size * (1.1 + 0.25 * Math.sin(now / 28)) * flame
        const fire = c.createLinearGradient(0, size * 0.4, 0, size * 0.4 + length)
        fire.addColorStop(0, 'rgba(190, 220, 255, 0.95)')
        fire.addColorStop(1, 'rgba(120, 140, 255, 0)')
        c.fillStyle = fire
        c.beginPath()
        c.moveTo(-size * 0.2, size * 0.36)
        c.lineTo(size * 0.2, size * 0.36)
        c.lineTo(0, size * 0.4 + length)
        c.fill()
      }
      const broken = phaseNow.current === 'crash'
      c.strokeStyle = '#d9b45b'
      c.lineWidth = size * 0.07
      for (const side of [-1, 1]) {
        c.beginPath()
        c.moveTo(side * size * 0.3, size * 0.1)
        c.lineTo(side * size * (broken ? 0.85 : 0.62), size * (broken ? 0.4 : 0.6))
        c.moveTo(side * size * 0.5, size * 0.61)
        c.lineTo(side * size * 0.74, size * 0.61)
        c.stroke()
      }
      c.fillStyle = '#d9b45b'
      c.fillRect(-size * 0.42, -size * 0.05, size * 0.84, size * 0.4)
      c.fillStyle = '#c8ccd8'
      c.beginPath()
      c.moveTo(-size * 0.3, -size * 0.05)
      c.lineTo(-size * 0.36, -size * 0.38)
      c.lineTo(-size * 0.16, -size * 0.6)
      c.lineTo(size * 0.16, -size * 0.6)
      c.lineTo(size * 0.36, -size * 0.38)
      c.lineTo(size * 0.3, -size * 0.05)
      c.fill()
      c.fillStyle = '#10142e'
      c.fillRect(-size * 0.17, -size * 0.42, size * 0.13, size * 0.15)
      c.fillRect(size * 0.04, -size * 0.42, size * 0.13, size * 0.15)
      c.restore()
    }
    request = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(request)
  }, [world])

  const key = useCallback((event: React.KeyboardEvent, down: boolean) => {
    const name = ({ ArrowUp: 'engine', ' ': 'engine', ArrowLeft: 'left', ArrowRight: 'right' } as const)[event.key as 'ArrowUp']
    if (!name || phaseNow.current !== 'flying') return
    event.preventDefault()
    event.stopPropagation()
    input.current[name] = down
  }, [])
  const hold = (name: 'engine' | 'left' | 'right') => ({
    onPointerDown: (event: React.PointerEvent) => {
      event.currentTarget.setPointerCapture(event.pointerId)
      input.current[name] = true
    },
    onPointerUp: () => (input.current[name] = false),
    onPointerCancel: () => (input.current[name] = false),
    onContextMenu: (event: React.MouseEvent) => event.preventDefault(),
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault()
        event.stopPropagation()
        input.current[name] = true
      } else key(event, true)
    },
    onKeyUp: (event: React.KeyboardEvent) => {
      if (event.key === ' ' || event.key === 'Enter') input.current[name] = false
      else key(event, false)
    },
    onBlur: () => (input.current[name] = false),
  })

  const ended = phase === 'safe' || phase === 'hard' || phase === 'crash'
  const number = (n: number, digits = 0) => n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })
  const metres = lang === 'ar' ? 'م' : 'm'
  const speed = lang === 'ar' ? 'م/ث' : 'm/s'
  const down = -shown.vy
  const gauges: [string, string, boolean][] = [
    [t.height, `${number(Math.max(0, shown.h))} ${metres}`, true],
    [down < -0.05 ? t.rising : t.down, `${number(Math.abs(down), 1)} ${speed}`, down <= SAFE.down],
    [t.side, `${Math.abs(shown.vx) < 0.05 ? '' : shown.vx < 0 ? '← ' : '→ '}${number(Math.abs(shown.vx), 1)} ${speed}`, Math.abs(shown.vx) <= SAFE.side],
    [t.fuel, `${number(shown.fuel)} ${lang === 'ar' ? 'كغ' : 'kg'}`, shown.fuel > 120],
  ]
  const reason = shown.fuel <= 0 ? t.why.fuel : down > SAFE.down ? t.why.fast : Math.abs(shown.vx) > SAFE.side ? t.why.drift : t.why.tilt
  const pad = 'flex min-h-16 touch-none select-none items-center justify-center rounded-2xl border border-white/25 bg-[#10153a] text-base font-bold text-white active:bg-purple-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-white'
  return (
    <div className="max-w-4xl" onKeyDown={(e) => key(e, true)} onKeyUp={(e) => key(e, false)}>
      <div role="group" aria-label={t.world} className="mb-3 flex flex-wrap items-center gap-2 text-sm text-gray-300">
        {t.world}
        {(Object.keys(GRAVITY) as WorldId[]).map((id) => (
          <button key={id} type="button" aria-pressed={world === id} onClick={() => { setWorld(id); setPhase('ready'); state.current = { ...START, fuel: CRAFT.fuelKg }; setShown(state.current) }} className={`min-h-11 rounded-full border px-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${world === id ? 'border-purple-300 bg-purple-600/60 text-white' : 'border-white/25 hover:bg-white/10'}`}>
            {t.worlds[id]}
          </button>
        ))}
      </div>
      <div ref={board}>
      <div className="relative overflow-hidden rounded-2xl border border-white/20">
        <canvas ref={canvas} tabIndex={0} role="application" aria-label={t.keys} className="block h-[44svh] min-h-[300px] sm:h-[min(52svh,440px)] w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-purple-300" onBlur={() => (input.current = { engine: false, left: false, right: false })} />
        <dl className="pointer-events-none absolute inset-x-0 top-0 grid grid-cols-4 gap-px bg-black/50 text-center">
          {gauges.map(([label, value, good]) => (
            <div key={label} className="flex flex-col-reverse px-1 py-2">
              <dt className="text-xs text-gray-300">{label}</dt>
              <dd dir={lang === 'ar' ? 'rtl' : 'ltr'} className={`whitespace-nowrap text-[13px] font-bold tabular-nums sm:text-lg ${good ? 'text-emerald-200' : 'text-amber-200'}`}>{value}</dd>
            </div>
          ))}
        </dl>
        {phase !== 'flying' && (
          <div className="absolute inset-x-0 top-16 bottom-0 flex flex-col items-center justify-center gap-4 bg-black/45 p-5 text-center">
            <div role="status">
              {ended && <p className="text-2xl font-bold text-white sm:text-3xl">{phase === 'safe' ? t.safe(Math.round(shown.fuel)) : t[phase]}</p>}
              {ended && phase !== 'safe' && <p className="mx-auto mt-2 max-w-md text-gray-100">{world === 'earth' ? t.earth : reason}</p>}
              {phase === 'ready' && <p className="mx-auto max-w-md text-gray-100">{t.keys}</p>}
            </div>
            <button type="button" onClick={begin} className="min-h-12 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-7 text-lg font-bold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white">{ended ? t.again : t.start}</button>
          </div>
        )}
      </div>
      {/* Left and right are directions on the screen, so they stay put in Arabic. */}
      <div dir="ltr" className="mt-3 grid grid-cols-[1fr_1.6fr_1fr] gap-2">
        <button type="button" aria-label={t.left} className={pad} {...hold('left')}>◀</button>
        <button type="button" className={pad} {...hold('engine')}>{t.engine}</button>
        <button type="button" aria-label={t.right} className={pad} {...hold('right')}>▶</button>
      </div>
      </div>
    </div>
  )
}
