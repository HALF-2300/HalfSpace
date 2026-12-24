'use client'

import { useEffect, useState } from 'react'
import { ecliptic } from '@/lib/sky/astro'
import type { QuestionLang } from '@/data/questions'

const NAMES = {
  en: { mars: 'Mars', moon: 'the Moon', sun: 'the Sun', venus: 'Venus' },
  ar: { mars: 'المريخ', moon: 'القمر', sun: 'الشمس', venus: 'الزهرة' },
  es: { mars: 'Marte', moon: 'la Luna', sun: 'el Sol', venus: 'Venus' },
  zh: { mars: '火星', moon: '月球', sun: '太阳', venus: '金星' },
}

const COPY = {
  en: { now: (name: string) => `Distance to ${name} right now`, unit: 'km', light: (time: string) => `Light takes ${time}. Computed for this moment, from Earth’s centre.`, minutes: (m: number, s: number) => `${m} min ${s} s`, seconds: (s: string) => `${s} seconds` },
  ar: { now: (name: string) => `المسافة إلى ${name} الآن`, unit: 'كم', light: (time: string) => `يقطعها الضوء في ${time}. محسوبة من مركز الأرض لهذه اللحظة.`, minutes: (m: number, s: number) => `${m} دقيقة و${s} ثانية`, seconds: (s: string) => `${s} ثانية` },
  es: { now: (name: string) => `Distancia a ${name} ahora mismo`, unit: 'km', light: (time: string) => `La luz tarda ${time}. Calculado para este momento, desde el centro de la Tierra.`, minutes: (m: number, s: number) => `${m} min ${s} s`, seconds: (s: string) => `${s} segundos` },
  zh: { now: (name: string) => `此刻到${name}的距离`, unit: '千米', light: (time: string) => `光需要 ${time}。按此刻从地球中心计算。`, minutes: (m: number, s: number) => `${m} 分 ${s} 秒`, seconds: (s: string) => `${s} 秒` },
}

/** The distance right now, from the site's own ephemeris: a figure that a fixed article can't give. */
export default function LiveDistance({ body, lang }: { body: keyof (typeof NAMES)['en']; lang: QuestionLang }) {
  const [km, setKm] = useState<number | null>(null)
  useEffect(() => {
    const update = () => setKm(ecliptic(body, Date.now()).km)
    update()
    const timer = setInterval(update, 1000)
    return () => clearInterval(timer)
  }, [body])

  const t = COPY[lang]
  const seconds = km === null ? 0 : km / 299_792.458
  const minutes = Math.floor(seconds / 60)
  const distance = km === null ? '…' : Math.round(body === 'moon' ? km : km / 100 * 100).toLocaleString('en-US')
  const light = minutes ? t.minutes(minutes, Math.round(seconds % 60)) : t.seconds(seconds.toFixed(2))
  return (
    <p className="mt-6 rounded-2xl border border-purple-400/30 bg-purple-900/20 p-5 text-base">
      <span className="block text-sm text-purple-200">{t.now(NAMES[lang][body])}</span>
      <strong className="mt-1 block text-3xl font-bold tabular-nums text-white">
        {distance} {t.unit}
      </strong>
      <span className="mt-1 block text-sm text-gray-300">{km === null ? ' ' : t.light(light)}</span>
    </p>
  )
}
