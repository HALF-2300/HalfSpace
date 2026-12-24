'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import type { Locale } from '@/data/sitemap'
import { pageHref } from '@/lib/locale'
import { arabicHref } from '@/lib/arabicHref'
import { cityName, findCity } from '@/lib/sky/cities'
import { clockLabel, dateLabel, moonGuide } from '@/lib/sky/moonGuide'
import { zonedParts } from '@/lib/sky/moonGuide'

const COPY = {
  en: {
    kicker: 'One Moon, two dates',
    title: 'Why can the same full Moon fall on two calendar days?',
    lead: 'The full Moon is one instant. Local clocks can land on different dates. Ask the question, then check tonight’s moonrise for your own city.',
    reveal: 'Show the time-zone explanation',
    explain: 'Portland is eight hours behind UTC in December, and Riyadh is three hours ahead, so the same instant can be evening in one city and the next morning in the other. Both dates are correct.',
    open: 'Open the Moon guide',
  },
  ar: {
    kicker: 'قمر واحد، تاريخان',
    title: 'لماذا قد يقع البدر نفسه في يومين تقويميين؟',
    lead: 'البدر لحظة واحدة. قد تقع الساعات المحلية في تاريخين. اسأل السؤال، ثم راجع شروق القمر الليلة من مدينتك.',
    reveal: 'أظهر تفسير المنطقة الزمنية',
    explain: 'بورتلاند متأخرة ثماني ساعات عن التوقيت العالمي في ديسمبر، والرياض متقدمة ثلاث ساعات، لذلك قد تكون اللحظة نفسها مساءً في مدينة وصباح اليوم التالي في الأخرى. كلا التاريخين صحيح.',
    open: 'افتح دليل القمر',
  },
  es: {
    kicker: 'Una Luna, dos fechas',
    title: '¿Por qué la misma luna llena puede caer en dos días?',
    lead: 'La luna llena es un solo instante. Los relojes locales pueden caer en fechas distintas. Haz la pregunta y luego mira la salida de la Luna de esta noche en tu ciudad.',
    reveal: 'Mostrar la explicación de la zona horaria',
    explain: 'En diciembre, Portland va ocho horas por detrás de UTC y Riad tres horas por delante, así que el mismo instante puede ser tarde en una ciudad y la madrugada siguiente en la otra. Ambas fechas son correctas.',
    open: 'Abrir la guía de la Luna',
  },
  zh: {
    kicker: '一轮月亮，两个日期',
    title: '为什么同一次满月会落在两个日历日？',
    lead: '满月是同一个瞬间。各地时钟可能落在不同日期。先想这个问题，再查看你所在城市今晚的月出。',
    reveal: '显示时区解释',
    explain: '十二月时，波特兰比世界时晚八小时，利雅得早三小时，所以同一瞬间可能在一座城市是傍晚，在另一座已是次日清晨。两个日期都正确。',
    open: '打开月亮指南',
  },
}

function hrefFor(path: string, locale: Locale) {
  if (locale === 'ar') return arabicHref(path)
  return pageHref(path, locale)
}

export default function TwoDates({ locale }: { locale: Locale }) {
  const t = COPY[locale] ?? COPY.en
  const lang = locale === 'ar' ? 'ar' : 'en'
  const clockLocale = locale === 'ar' ? 'ar' : locale === 'es' ? 'es' : locale === 'zh' ? 'zh-CN' : 'en-GB'
  const [now, setNow] = useState(0)
  const [open, setOpen] = useState(false)
  const portland = findCity('portland')
  const riyadh = findCity('riyadh')

  useEffect(() => {
    setNow(Date.now())
  }, [])

  const fullMoon = useMemo(() => {
    if (!now || !portland) return null
    return moonGuide(now, portland, portland.zone).nextFullMoon
  }, [now, portland])

  if (!portland || !riyadh || !fullMoon) return null
  const portlandDay = zonedParts(fullMoon, portland.zone)
  const riyadhDay = zonedParts(fullMoon, riyadh.zone)
  if (portlandDay.day === riyadhDay.day && portlandDay.month === riyadhDay.month) return null

  return (
    <section aria-labelledby="two-dates-title" className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-amber-200/20 bg-amber-950/20 p-6 sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-200">{t.kicker}</p>
        <h2 id="two-dates-title" className="mt-2 text-2xl font-bold text-white sm:text-3xl">
          {t.title}
        </h2>
        <p className="mt-3 max-w-3xl text-gray-200">{t.lead}</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <p className="rounded-2xl border border-white/10 bg-black/25 p-4 text-white">
            <span className="block text-sm text-amber-100">{cityName(portland, lang)}</span>
            {dateLabel(fullMoon, portland.zone, clockLocale)}, {clockLabel(fullMoon, portland.zone, clockLocale)}
          </p>
          <p className="rounded-2xl border border-white/10 bg-black/25 p-4 text-white">
            <span className="block text-sm text-amber-100">{cityName(riyadh, lang)}</span>
            {dateLabel(fullMoon, riyadh.zone, clockLocale)}, {clockLabel(fullMoon, riyadh.zone, clockLocale)}
          </p>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-xl border border-amber-200/30 px-4 py-3 text-sm font-semibold text-amber-50 hover:border-amber-100"
          >
            {t.reveal}
          </button>
          <Link href={hrefFor('/moon-phases', locale)} className="rounded-xl px-4 py-3 text-sm font-semibold text-amber-100 underline-offset-4 hover:underline">
            {t.open}
          </Link>
        </div>
        {open && <p className="mt-4 max-w-3xl text-gray-100">{t.explain}</p>}
      </div>
    </section>
  )
}
