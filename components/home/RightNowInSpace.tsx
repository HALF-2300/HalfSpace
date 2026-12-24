'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { Locale } from '@/lib/locale'
import { pageHref } from '@/lib/locale'
import { MISSIONS, skyEntries } from '@/lib/content'
import Countdown from '@/components/platform/Countdown'
import Ltr from '@/components/platform/Ltr'

const T = {
  en: { title: 'Right now in space', sky: 'Next sky event', mission: 'Next mission milestone', fallback: 'No live date is set, so the saved label is shown.', open: 'Open' },
  ar: { title: 'الآن في الفضاء', sky: 'حدث السماء التالي', mission: 'المحطة التالية للمهمة', fallback: 'لا يوجد تاريخ حي، لذلك تظهر التسمية المحفوظة.', open: 'افتح' },
  es: { title: 'Ahora mismo en el espacio', sky: 'Próximo evento del cielo', mission: 'Próximo hito de la misión', fallback: 'No hay una fecha en vivo, así que se muestra la etiqueta guardada.', open: 'Abrir' },
  zh: { title: '太空此刻', sky: '下一个天象', mission: '任务的下一个节点', fallback: '没有实时日期，因此显示已保存的说明。', open: '打开' },
}

/** Countdown strip driven by the sky and mission JSON. Missing dates fall back to the saved labels. */
export default function RightNowInSpace({ locale }: { locale: Locale }) {
  const t = T[locale]
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => setNow(Date.now()), [])
  const sky = now === null ? undefined : skyEntries().filter((event) => event.dateUtc && Date.parse(event.dateUtc) > now).sort((a, b) => Date.parse(a.dateUtc) - Date.parse(b.dateUtc))[0]
  const missions = MISSIONS.filter((mission) => mission.status !== 'completed').slice(0, 3)
  return (
    <section aria-labelledby="right-now-space" className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <h2 id="right-now-space" className="text-2xl font-bold text-white sm:text-3xl">{t.title}</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <p className="text-sm text-purple-200">{t.sky}</p>
          {sky ? (
            <>
              <h3 className="mt-2 font-semibold text-white">{sky.title[locale]}</h3>
              <p className="mt-1 text-sm text-gray-300"><Ltr>{sky.dateUtc}</Ltr></p>
              <Countdown iso={sky.dateUtc} lang={locale} />
              <Link href={pageHref(`/sky/${sky.slug}`, locale)} className="mt-2 inline-block text-sm text-purple-300 underline">{t.open}</Link>
            </>
          ) : (
            <p className="mt-2 text-sm text-gray-300">{now === null ? '…' : t.fallback}</p>
          )}
        </article>
        {missions.map((mission) => {
          const iso = mission.nextMilestoneDate ?? mission.launchDate
          return (
            <article key={mission.id} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-sm text-purple-200">{t.mission}</p>
              <h3 className="mt-2 font-semibold text-white">{mission.name[locale]}</h3>
              <p className="mt-1 text-sm text-gray-300">{mission.nextMilestoneLabel[locale]}</p>
              {iso ? <Countdown iso={iso} lang={locale} /> : <p className="mt-2 text-xs text-amber-100">{t.fallback}</p>}
              <Link href={pageHref(`/missions/${mission.slug}`, locale)} className="mt-2 inline-block text-sm text-purple-300 underline">{t.open}</Link>
            </article>
          )
        })}
      </div>
    </section>
  )
}
