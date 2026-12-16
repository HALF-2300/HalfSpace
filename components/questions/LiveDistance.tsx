'use client'

import { useEffect, useState } from 'react'
import { ecliptic } from '@/lib/sky/astro'

const NAMES = {
  en: { mars: 'Mars', moon: 'the Moon', sun: 'the Sun', venus: 'Venus' },
  ar: { mars: 'المريخ', moon: 'القمر', sun: 'الشمس', venus: 'الزهرة' },
}

/** The distance right now, from the site's own ephemeris: a figure that a fixed article can't give. */
export default function LiveDistance({ body, lang }: { body: keyof (typeof NAMES)['en']; lang: 'en' | 'ar' }) {
  const [km, setKm] = useState<number | null>(null)
  useEffect(() => {
    const update = () => setKm(ecliptic(body, Date.now()).km)
    update()
    const timer = setInterval(update, 1000)
    return () => clearInterval(timer)
  }, [body])

  const seconds = km === null ? 0 : km / 299_792.458
  const minutes = Math.floor(seconds / 60)
  const distance = km === null ? '…' : Math.round(body === 'moon' ? km : km / 100 * 100).toLocaleString('en-US')
  const light =
    lang === 'ar'
      ? minutes ? `${minutes} دقيقة و${Math.round(seconds % 60)} ثانية` : `${seconds.toFixed(2)} ثانية`
      : minutes ? `${minutes} min ${Math.round(seconds % 60)} s` : `${seconds.toFixed(2)} seconds`
  return (
    <p className="mt-6 rounded-2xl border border-purple-400/30 bg-purple-900/20 p-5 text-base">
      <span className="block text-sm text-purple-200">
        {lang === 'ar' ? `المسافة إلى ${NAMES.ar[body]} الآن` : `Distance to ${NAMES.en[body]} right now`}
      </span>
      <strong className="mt-1 block text-3xl font-bold tabular-nums text-white">
        {distance} {lang === 'ar' ? 'كم' : 'km'}
      </strong>
      <span className="mt-1 block text-sm text-gray-300">
        {km === null ? ' ' : lang === 'ar' ? `يقطعها الضوء في ${light}. محسوبة من مركز الأرض لهذه اللحظة.` : `Light takes ${light}. Computed for this moment, from Earth’s centre.`}
      </span>
    </p>
  )
}
