'use client'

import { useState } from 'react'
import { WORLDS, type World, type WorldId } from '@/data/reference/solarData'
import type { Lang } from '@/data/reference/types'
import { chip, say } from './parts'

const PLANETS: WorldId[] = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune']
const MEASURES: { id: string; en: string; ar: string; es: string; zh: string; of: (w: World) => number; unit: Record<Lang, string> }[] = [
  { id: 'width', en: 'Width', ar: 'العرض', es: 'Anchura', zh: '宽度', of: (w) => w.diameterKm, unit: { en: 'km', ar: 'كم', es: 'km', zh: '千米' } },
  { id: 'mass', en: 'Mass', ar: 'الكتلة', es: 'Masa', zh: '质量', of: (w) => w.mass / WORLDS.earth.mass, unit: { en: 'Earths', ar: 'أرض', es: 'Tierras', zh: '地球' } },
  { id: 'gravity', en: 'Gravity', ar: 'الجاذبية', es: 'Gravedad', zh: '重力', of: (w) => w.gravity, unit: { en: 'm/s²', ar: 'م/ث²', es: 'm/s²', zh: '米/秒²' } },
  { id: 'distance', en: 'Distance from the Sun', ar: 'البعد عن الشمس', es: 'Distancia al Sol', zh: '到太阳的距离', of: (w) => w.distance, unit: { en: 'million km', ar: 'مليون كم', es: 'millones de km', zh: '百万千米' } },
  { id: 'year', en: 'Length of year', ar: 'طول السنة', es: 'Duración del año', zh: '一年的长度', of: (w) => w.orbitDays / 365.25, unit: { en: 'Earth years', ar: 'سنة أرضية', es: 'años terrestres', zh: '地球年' } },
  { id: 'day', en: 'Length of day', ar: 'طول اليوم', es: 'Duración del día', zh: '一天的长度', of: (w) => w.dayHours, unit: { en: 'hours', ar: 'ساعة', es: 'horas', zh: '小时' } },
  { id: 'temperature', en: 'Temperature', ar: 'الحرارة', es: 'Temperatura', zh: '温度', of: (w) => w.temperature, unit: { en: '°C', ar: '°م', es: '°C', zh: '°C' } },
  { id: 'moons', en: 'Known moons', ar: 'الأقمار المعروفة', es: 'Lunas conocidas', zh: '已知卫星', of: (w) => w.moons, unit: { en: '', ar: '', es: '', zh: '' } },
]

/** The eight planets measured against each other, one quantity at a time. */
export default function PlanetMeasures({ lang }: { lang: Lang }) {
  const ar = lang === 'ar'
  const [measure, setMeasure] = useState(MEASURES[0])
  const [sorted, setSorted] = useState(false)
  const values = PLANETS.map((id) => ({ id, value: measure.of(WORLDS[id]) }))
  if (sorted) values.sort((a, b) => b.value - a.value)
  const low = Math.min(0, ...values.map((v) => v.value))
  const range = Math.max(...values.map((v) => v.value)) - low
  const unit = measure.unit[lang]
  return (
    <div>
      <div role="group" aria-label={lang === 'ar' ? 'ماذا تقارن؟' : lang === 'es' ? 'Qué comparar' : lang === 'zh' ? '比较什么' : 'What to compare'} className="flex flex-wrap gap-2">
        {MEASURES.map((item) => <button key={item.id} type="button" aria-pressed={item === measure} onClick={() => setMeasure(item)} className={chip(item === measure)}>{item[lang]}</button>)}
      </div>
      <ol aria-label={measure[lang]} className="mt-5 space-y-2">
        {values.map(({ id, value }) => (
          <li key={id} className="grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-x-3 sm:grid-cols-[6rem_minmax(0,1fr)_11rem]">
            <span className="font-semibold text-white">{WORLDS[id][lang]}</span>
            <span aria-hidden="true" className="relative h-6 overflow-hidden rounded bg-white/10">
              <span className="absolute inset-y-0 rounded transition-all duration-300 motion-reduce:transition-none" style={{ insetInlineStart: `${((Math.min(0, value) - low) / range) * 100}%`, width: `${Math.max(0.4, (Math.abs(value) / range) * 100)}%`, background: WORLDS[id].color }} />
            </span>
            <span className="col-start-2 tabular-nums text-gray-100 sm:col-start-3"><bdi>{`${say(value, ar)} ${unit}`}</bdi></span>
          </li>
        ))}
      </ol>
      <label className="mt-4 inline-flex min-h-11 cursor-pointer items-center gap-3 text-gray-100">
        <input type="checkbox" checked={sorted} onChange={(e) => setSorted(e.target.checked)} className="h-5 w-5 accent-purple-400" />
        {lang === 'ar' ? 'رتّب من الأكبر إلى الأصغر بدل البعد عن الشمس' : lang === 'es' ? 'Ordenar de mayor a menor, no por distancia al Sol' : lang === 'zh' ? '按从大到小排列，而不是按离太阳的距离' : 'Order from most to least, not by distance from the Sun'}
      </label>
    </div>
  )
}
