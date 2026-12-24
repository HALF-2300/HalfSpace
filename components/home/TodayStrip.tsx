'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import type { TodaySnapshot } from '@/data/content/types'
import type { Locale } from '@/lib/locale'
import { pageHref } from '@/lib/locale'
import { MISSIONS } from '@/lib/content'
import Countdown from '@/components/platform/Countdown'
import Ltr from '@/components/platform/Ltr'

const T = {
  en: { title: 'Today in Space', apod: 'NASA picture of the day', neo: 'Closest approach this week', weather: 'Space weather', missions: 'Mission countdowns', fallback: 'Using a saved snapshot.', open: 'Open source' },
  ar: { title: 'اليوم في الفضاء', apod: 'صورة ناسا لليوم', neo: 'أقرب اقتراب هذا الأسبوع', weather: 'طقس الفضاء', missions: 'عدّ تنازلي للمهمات', fallback: 'تُستخدم لقطة محفوظة.', open: 'المصدر' },
  es: { title: 'Hoy en el espacio', apod: 'Imagen NASA del día', neo: 'Máximo acercamiento de la semana', weather: 'Tiempo espacial', missions: 'Cuentas atrás de misiones', fallback: 'Se usa una instantánea guardada.', open: 'Fuente' },
  zh: { title: '今日太空', apod: 'NASA 每日一图', neo: '本周最近接近', weather: '空间天气', missions: '任务倒计时', fallback: '正在使用已保存的快照。', open: '来源' },
}

export default function TodayStrip({ locale }: { locale: Locale }) {
  const t = T[locale]
  const [data, setData] = useState<TodaySnapshot | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const ctrl = new AbortController()
    const timer = window.setTimeout(() => ctrl.abort(), 8000)
    fetch('/data/today.json', { signal: ctrl.signal })
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status))
        return response.json()
      })
      .then(setData)
      .catch(() => {
        setFailed(true)
        setData(null)
      })
      .finally(() => window.clearTimeout(timer))
    return () => {
      ctrl.abort()
      window.clearTimeout(timer)
    }
  }, [])
  const upcoming = MISSIONS.filter((mission) => mission.status !== 'completed').slice(0, 3)
  return (
    <section aria-labelledby="today-strip" className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <h2 id="today-strip" className="text-2xl font-bold text-white sm:text-3xl">{t.title}</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <p className="text-sm text-purple-200">{t.apod}</p>
          {data?.apod.imageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={data.apod.imageUrl} alt={data.apod.title} className="mt-3 h-36 w-full rounded-xl object-cover" />
          )}
          <h3 className="mt-3 font-semibold text-white">{data?.apod.title ?? (failed ? t.fallback : '…')}</h3>
          {(failed || data?.apod.fallback) && <p className="mt-1 text-xs text-amber-100">{t.fallback}</p>}
          {data?.apod.pageUrl && <a href={data.apod.pageUrl} className="mt-2 inline-block text-sm text-purple-300 underline" target="_blank" rel="noopener">{t.open}</a>}
        </article>
        <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <p className="text-sm text-purple-200">{t.neo}</p>
          <h3 className="mt-3 font-semibold text-white"><Ltr>{data?.neo.name ?? (failed ? t.fallback : '…')}</Ltr></h3>
          {data?.neo.approachUtc && <p className="mt-1 text-sm text-gray-300"><Ltr>{data.neo.approachUtc}</Ltr></p>}
          {data?.neo.missKm != null && <p className="mt-1 text-sm text-gray-300"><Ltr>{Math.round(data.neo.missKm).toLocaleString('en-US')} km</Ltr></p>}
          {(failed || data?.neo.fallback) && <p className="mt-1 text-xs text-amber-100">{t.fallback}</p>}
          <a href={data?.neo.sourceUrl ?? 'https://cneos.jpl.nasa.gov/'} className="mt-2 inline-block text-sm text-purple-300 underline" target="_blank" rel="noopener">{t.open}</a>
        </article>
        <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <p className="text-sm text-purple-200">{t.weather}</p>
          <p className="mt-3 text-white">FLR <Ltr>{data?.weather.flares.length ?? 0}</Ltr> · CME <Ltr>{data?.weather.cmes.length ?? 0}</Ltr></p>
          {data?.weather.flares[0] && <p className="mt-1 text-sm text-gray-300"><Ltr>{data.weather.flares[0].classType}</Ltr></p>}
          {(failed || data?.weather.fallback) && <p className="mt-1 text-xs text-amber-100">{t.fallback}</p>}
          <a href={data?.weather.sourceUrl ?? 'https://kauai.ccmc.gsfc.nasa.gov/DONKI/'} className="mt-2 inline-block text-sm text-purple-300 underline" target="_blank" rel="noopener">{t.open}</a>
        </article>
        <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <p className="text-sm text-purple-200">{t.missions}</p>
          <ul className="mt-3 space-y-3">
            {upcoming.map((mission) => (
              <li key={mission.id}>
                <Link href={pageHref(`/missions/${mission.slug}`, locale)} className="font-semibold text-white underline-offset-4 hover:underline"><Ltr>{mission.name[locale]}</Ltr></Link>
                <p className="text-sm text-gray-300">{mission.nextMilestoneLabel[locale]}</p>
                <Countdown iso={mission.nextMilestoneDate} lang={locale} />
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}
