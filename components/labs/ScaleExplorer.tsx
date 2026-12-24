'use client'

import { useMemo, useState } from 'react'
import type { Lang } from '@/data/reference/types'
import { SCALE } from '@/lib/content'
import Ltr from '@/components/platform/Ltr'

const T = {
  en: { title: 'Scale and travel time', stop: 'Destination', ride: 'How you travel', time: 'Travel time', note: 'Times assume a straight line at a constant speed. Real flights follow curved paths and take longer.', years: 'years', days: 'days', hours: 'hours' },
  ar: { title: 'المقياس وزمن السفر', stop: 'الوجهة', ride: 'كيف تسافر', time: 'زمن السفر', note: 'الأزمنة تفترض خطًا مستقيمًا وسرعة ثابتة. الرحلات الحقيقية منحنية وأطول.', years: 'سنة', days: 'يوم', hours: 'ساعة' },
  es: { title: 'Escala y tiempo de viaje', stop: 'Destino', ride: 'Cómo viajas', time: 'Tiempo de viaje', note: 'Los tiempos suponen una línea recta a velocidad constante. Los vuelos reales siguen curvas y tardan más.', years: 'años', days: 'días', hours: 'horas' },
  zh: { title: '尺度与旅行时间', stop: '目的地', ride: '出行方式', time: '旅行时间', note: '时间按直线匀速计算。真实飞行沿弯曲路径，用时更长。', years: '年', days: '天', hours: '小时' },
}

function formatTime(hours: number, t: (typeof T)['en']) {
  if (hours < 48) return `${hours.toFixed(1)} ${t.hours}`
  const days = hours / 24
  if (days < 800) return `${days.toFixed(1)} ${t.days}`
  return `${(days / 365.25).toExponential(3)} ${t.years}`
}

export default function ScaleExplorer({ lang }: { lang: Lang }) {
  const t = T[lang]
  const [stopId, setStopId] = useState(SCALE.stops[0].id)
  const [rideId, setRideId] = useState(SCALE.rides[0].id)
  const stop = SCALE.stops.find((item) => item.id === stopId) ?? SCALE.stops[0]
  const ride = SCALE.rides.find((item) => item.id === rideId) ?? SCALE.rides[0]
  const hours = useMemo(() => stop.km / ride.kmh, [stop, ride])
  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-5" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <h2 className="text-2xl font-bold text-white">{t.title}</h2>
      <p className="mt-2 text-sm text-gray-300">{t.note}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm text-gray-200">{t.stop}
          <select className="mt-2 w-full rounded-xl border border-white/15 bg-[#0a0e27] px-3 py-3 text-white" value={stopId} onChange={(e) => setStopId(e.target.value)}>
            {SCALE.stops.map((item) => <option key={item.id} value={item.id}>{item.label[lang]}</option>)}
          </select>
        </label>
        <label className="block text-sm text-gray-200">{t.ride}
          <select className="mt-2 w-full rounded-xl border border-white/15 bg-[#0a0e27] px-3 py-3 text-white" value={rideId} onChange={(e) => setRideId(e.target.value)}>
            {SCALE.rides.map((item) => <option key={item.id} value={item.id}>{item.label[lang]}</option>)}
          </select>
        </label>
      </div>
      <p className="mt-6 text-sm text-purple-200">{t.time}</p>
      <p className="mt-1 text-3xl font-bold text-white"><Ltr>{formatTime(hours, t)}</Ltr></p>
      <p className="mt-2 text-sm text-gray-300"><Ltr>{stop.km.toExponential(3)} km</Ltr></p>
      <a href={stop.source} className="mt-3 inline-block text-sm text-purple-300 underline" target="_blank" rel="noopener">Source</a>
    </section>
  )
}
