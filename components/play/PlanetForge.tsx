'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { stamp } from '@/lib/play/passport'
import { colonyDay, decodePlanet, DEFAULT_PLANET, encodePlanet, judge, startColony, type Colony, type PlanetDesign } from '@/lib/play/planetForge'

const KEY = 'halfspace_planet'
const COLONY_KEY = 'halfspace_planet_colony'
const T = {
  en: {
    name: 'World name', mass: 'Mass, Earths', radius: 'Radius, Earths', dist: 'Distance from the star, AU', albedo: 'Albedo',
    air: 'Air pressure, bar', green: 'Greenhouse warming, °C', water: 'Water cover',
    g: 'Surface gravity', esc: 'Escape speed', year: 'Year', temp: 'Surface temperature', sun: 'Sunlight vs Earth',
    live: 'This world could keep liquid water, walkable gravity and breathable-range air.',
    hard: 'A settlement would struggle here.', grow: 'Advance one day', farms: 'Farms', plants: 'Air plants', panels: 'Solar panels',
    people: 'People', food: 'Food', storeAir: 'Air stores', power: 'Power', save: 'Keep this world', share: 'Copy a share link',
    note: 'Sunlight follows the inverse-square law. Temperature is equilibrium temperature plus a simple greenhouse term. Real climates also depend on clouds, oceans and the length of the day.',
  },
  ar: {
    name: 'اسم العالم', mass: 'الكتلة، بالأرض', radius: 'نصف القطر، بالأرض', dist: 'البعد عن النجم، وحدة فلكية', albedo: 'البياض',
    air: 'ضغط الهواء، بار', green: 'احترار الدفيئة، °م', water: 'غطاء الماء',
    g: 'جاذبية السطح', esc: 'سرعة الإفلات', year: 'السنة', temp: 'حرارة السطح', sun: 'ضوء الشمس مقارنة بالأرض',
    live: 'يمكن لهذا العالم أن يُبقي ماءً سائلًا وجاذبية يمكن المشي فيها وهواءً في مدى التنفس.',
    hard: 'ستتعثر مستوطنة هنا.', grow: 'قدّم يومًا', farms: 'مزارع', plants: 'مصانع هواء', panels: 'ألواح شمسية',
    people: 'السكان', food: 'الغذاء', storeAir: 'مخزون الهواء', power: 'الطاقة', save: 'احفظ هذا العالم', share: 'انسخ رابط المشاركة',
    note: 'يتبع ضوء الشمس قانون التربيع العكسي. والحرارة هي حرارة التوازن مع حد دفيئة مبسّط. المناخ الحقيقي يعتمد أيضًا على السحب والمحيطات وطول اليوم.',
  },
}

export default function PlanetForge({ lang }: { lang: 'en' | 'ar' }) {
  const t = T[lang]
  const [planet, setPlanet] = useState<PlanetDesign>(DEFAULT_PLANET)
  const [colony, setColony] = useState<Colony>(startColony)
  const [work, setWork] = useState({ farms: 2, plants: 2, panels: 2 })
  const [copied, setCopied] = useState(false)
  const canvas = useRef<HTMLCanvasElement>(null)
  const verdict = useMemo(() => judge(planet), [planet])

  useEffect(() => {
    const fromUrl = decodePlanet(new URLSearchParams(window.location.search).get('world'))
    if (fromUrl) setPlanet(fromUrl)
    else {
      try {
        const saved = localStorage.getItem(KEY)
        if (saved) setPlanet({ ...DEFAULT_PLANET, ...JSON.parse(saved) })
        const colonySaved = localStorage.getItem(COLONY_KEY)
        if (colonySaved) setColony({ ...startColony(), ...JSON.parse(colonySaved) })
      } catch {
        /* ignore */
      }
    }
  }, [])

  useEffect(() => {
    const element = canvas.current
    const c = element?.getContext('2d')
    if (!element || !c) return
    const W = (element.width = 420)
    const H = (element.height = 240)
    c.fillStyle = '#05071a'
    c.fillRect(0, 0, W, H)
    c.fillStyle = '#fde68a'
    c.beginPath()
    c.arc(36, 40, 16, 0, Math.PI * 2)
    c.fill()
    const hot = verdict.surfaceK > 320
    const frozen = verdict.surfaceK < 260
    const ocean = planet.water > 0.2 && !frozen
    c.beginPath()
    c.fillStyle = frozen ? '#dbeafe' : hot ? '#b45309' : ocean ? '#1d4ed8' : '#a16207'
    c.arc(250, 130, 78, 0, Math.PI * 2)
    c.fill()
    if (!frozen && planet.water < 0.85) {
      c.fillStyle = hot ? '#78350f' : '#3f6212'
      c.beginPath()
      c.ellipse(230, 120, 28, 18, 0.4, 0, Math.PI * 2)
      c.fill()
      c.beginPath()
      c.ellipse(275, 155, 22, 14, -0.3, 0, Math.PI * 2)
      c.fill()
    }
    if (planet.pressureBar > 0.2) {
      c.strokeStyle = `rgba(186, 230, 253, ${Math.min(0.7, planet.pressureBar / 4)})`
      c.lineWidth = 8
      c.beginPath()
      c.arc(250, 130, 84, 0, Math.PI * 2)
      c.stroke()
    }
    c.fillStyle = '#e5e7eb'
    c.font = '14px sans-serif'
    c.fillText(planet.name, 16, 220)
  }, [planet, verdict.surfaceK])

  const set = (change: Partial<PlanetDesign>) => setPlanet((p) => ({ ...p, ...change }))
  const field = (label: string, key: keyof PlanetDesign, min: number, max: number, step: number) => (
    <label className="text-sm">
      {label}: {typeof planet[key] === 'number' ? Number(planet[key]).toFixed(step < 1 ? 2 : 0) : planet[key]}
      <input className="mt-1 w-full" type="range" min={min} max={max} step={step} value={Number(planet[key])} onChange={(e) => set({ [key]: Number(e.target.value) })} />
    </label>
  )

  return (
    <div>
      <label className="block text-sm">{t.name}
        <input className="mt-1 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2" value={planet.name} onChange={(e) => set({ name: e.target.value.slice(0, 32) })} />
      </label>
      <canvas ref={canvas} className="mt-4 w-full max-w-[420px] rounded-2xl border border-white/10" width={420} height={240} />
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {field(t.mass, 'massEarth', 0.1, 8, 0.1)}
        {field(t.radius, 'radiusEarth', 0.4, 2.5, 0.05)}
        {field(t.dist, 'distanceAu', 0.3, 2.4, 0.05)}
        {field(t.albedo, 'albedo', 0.05, 0.8, 0.01)}
        {field(t.air, 'pressureBar', 0, 8, 0.05)}
        {field(t.green, 'greenhouse', 0, 80, 1)}
        {field(t.water, 'water', 0, 1, 0.05)}
      </div>
      <div className="mt-6 grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 sm:grid-cols-2">
        <div>{t.g}: {verdict.gravity.toFixed(2)} m/s²</div>
        <div>{t.esc}: {(verdict.escape / 1000).toFixed(2)} km/s</div>
        <div>{t.year}: {verdict.yearDays.toFixed(1)} days</div>
        <div>{t.temp}: {(verdict.surfaceK - 273).toFixed(0)} °C</div>
        <div>{t.sun}: {verdict.insolation.toFixed(2)}×</div>
      </div>
      <p className="mt-4 text-lg text-white" role="status">{verdict.habitable ? t.live : t.hard}</p>
      <div className="mt-6 rounded-2xl border border-purple-400/30 p-4">
        <div className="grid gap-3 sm:grid-cols-3">
          {(['farms', 'plants', 'panels'] as const).map((key) => (
            <label key={key} className="text-sm">{t[key]}: {work[key]}
              <input className="mt-1 w-full" type="range" min={0} max={8} value={work[key]} onChange={(e) => setWork({ ...work, [key]: Number(e.target.value) })} />
            </label>
          ))}
        </div>
        <p className="mt-3 text-sm">{t.people}: {colony.people} · {t.food}: {colony.food.toFixed(0)} · {t.storeAir}: {colony.air.toFixed(0)} · {t.power}: {colony.power.toFixed(0)} · day {colony.day}</p>
        <button className="mt-3 rounded-lg bg-purple-600 px-4 py-2" onClick={() => {
          const next = colonyDay(colony, verdict, work)
          setColony(next)
          try { localStorage.setItem(COLONY_KEY, JSON.stringify(next)) } catch { /* ignore */ }
          if (next.people >= 20) stamp('planet', planet.name)
        }}>{t.grow}</button>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button className="rounded-lg border border-white/15 px-3 py-2" onClick={() => { localStorage.setItem(KEY, JSON.stringify(planet)); stamp('planet', planet.name) }}>{t.save}</button>
        <button className="rounded-lg border border-white/15 px-3 py-2" onClick={async () => {
          const url = `${location.origin}${location.pathname}?world=${encodePlanet(planet)}`
          await navigator.clipboard.writeText(url)
          setCopied(true)
        }}>{copied ? (lang === 'ar' ? 'نُسخ الرابط' : 'Link copied') : t.share}</button>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-gray-400">{t.note}</p>
    </div>
  )
}
