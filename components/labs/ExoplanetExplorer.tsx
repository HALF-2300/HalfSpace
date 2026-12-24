'use client'

import { useEffect, useMemo, useState } from 'react'
import type { Lang } from '@/data/reference/types'
import type { ExoplanetSnapshot } from '@/data/content/types'
import Ltr from '@/components/platform/Ltr'

const T = {
  en: { title: 'Exoplanet Explorer', search: 'Search planets or host stars', empty: 'No cached planets yet. Run the snapshot script, or try again later.', year: 'Year', radius: 'Radius (Earth)', host: 'Host', fallback: 'Showing the fallback snapshot.' },
  ar: { title: 'مستكشف الكواكب الخارجية', search: 'ابحث عن كوكب أو نجم مضيف', empty: 'لا لقطة محفوظة بعد.', year: 'السنة', radius: 'نصف القطر (أرض)', host: 'النجم', fallback: 'تُعرض اللقطة الاحتياطية.' },
  es: { title: 'Explorador de exoplanetas', search: 'Busca planetas o estrellas', empty: 'Aún no hay planetas en caché.', year: 'Año', radius: 'Radio (Tierra)', host: 'Estrella', fallback: 'Se muestra la instantánea de reserva.' },
  zh: { title: '系外行星浏览器', search: '搜索行星或宿主恒星', empty: '还没有缓存的行星。', year: '年份', radius: '半径（地球）', host: '宿主星', fallback: '正在显示备用快照。' },
}

export default function ExoplanetExplorer({ lang }: { lang: Lang }) {
  const t = T[lang]
  const [data, setData] = useState<ExoplanetSnapshot | null>(null)
  const [query, setQuery] = useState('')
  useEffect(() => {
    fetch('/data/exoplanets.json').then((response) => response.json()).then(setData).catch(() => setData({ fetchedAt: '', sourceUrl: 'https://exoplanetarchive.ipac.caltech.edu/', fallback: true, planets: [] }))
  }, [])
  const rows = useMemo(() => {
    const list = data?.planets ?? []
    const q = query.trim().toLowerCase()
    return (q ? list.filter((planet) => planet.name.toLowerCase().includes(q) || planet.host.toLowerCase().includes(q)) : list).slice(0, 40)
  }, [data, query])
  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-5" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <h2 className="text-2xl font-bold text-white">{t.title}</h2>
      {data?.fallback && <p className="mt-2 text-sm text-amber-100">{t.fallback}</p>}
      <label className="mt-4 block text-sm text-gray-200">{t.search}
        <input value={query} onChange={(e) => setQuery(e.target.value)} className="mt-2 w-full rounded-xl border border-white/15 bg-[#0a0e27] px-3 py-3 text-white" />
      </label>
      {!rows.length ? <p className="mt-4 text-gray-300">{t.empty}</p> : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-start text-sm text-gray-100">
            <thead><tr className="text-purple-200"><th className="py-2">{t.title}</th><th>{t.host}</th><th>{t.year}</th><th>{t.radius}</th></tr></thead>
            <tbody>
              {rows.map((planet) => (
                <tr key={planet.name} className="border-t border-white/10">
                  <td className="py-2"><Ltr>{planet.name}</Ltr></td>
                  <td><Ltr>{planet.host}</Ltr></td>
                  <td><Ltr>{planet.year ?? '—'}</Ltr></td>
                  <td><Ltr>{planet.radiusEarth ?? '—'}</Ltr></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <a href={data?.sourceUrl ?? 'https://exoplanetarchive.ipac.caltech.edu/'} className="mt-3 inline-block text-sm text-purple-300 underline" target="_blank" rel="noopener">NASA Exoplanet Archive</a>
    </section>
  )
}
