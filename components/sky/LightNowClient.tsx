'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { formatLookback, lightArrivingNow } from '@/lib/sky/lightNow'
import { ANDROMEDA, NAMED_STARS } from '@/lib/sky/namedStars'
import { skyPlanet } from '@/lib/sky/skyCopy'
import type { Locale } from '@/lib/locale'
import { pageHref } from '@/lib/locale'

const COPY = {
  en: {
    loading: 'Timing the light that is arriving now…',
    lead: 'Look at the Moon and you see it as it was about a second ago. Look at the Sun and you see it eight minutes ago. The farther the object, the older the news.',
    when: 'The light reaching you left',
    live: 'Planet distances are computed for this moment. Star distances are catalogue values, so those ages stay almost the same from night to night.',
    half: 'Your half of the sky',
    here: 'You are here',
  },
  ar: {
    loading: 'جارٍ قياس عمر الضوء الذي يصل الآن…',
    lead: 'انظر إلى القمر تره كما كان قبل نحو ثانية. وانظر إلى الشمس ترها كما كانت قبل ثماني دقائق. وكلما بعُد الجرم، قدُم الخبر.',
    when: 'الضوء الذي يصلك غادر',
    live: 'أبعاد الكواكب محسوبة لهذه اللحظة. وأبعاد النجوم قيم فهرسية، فعمر ضوئها يكاد لا يتغير من ليلة إلى أخرى.',
    half: 'نصف سمائك',
    here: 'أنت هنا',
  },
  es: {
    loading: 'Midiendo la luz que llega ahora…',
    lead: 'Mira la Luna y la ves como era hace un segundo. Mira el Sol y lo ves como era hace ocho minutos. Cuanto más lejos está el objeto, más antigua es la noticia.',
    when: 'La luz que te llega salió',
    live: 'Las distancias de los planetas se calculan para este momento. Las de las estrellas son valores de catálogo, así que esas edades casi no cambian de una noche a otra.',
    half: 'Tu mitad del cielo',
    here: 'Estás aquí',
  },
  zh: {
    loading: '正在计算此刻到达的光…',
    lead: '看月亮，你看到的是大约一秒前的它。看太阳，你看到的是八分钟前的它。天体越远，消息越旧。',
    when: '到达你的光离开于',
    live: '行星距离按此刻计算。恒星距离来自星表，所以那些光的年龄几乎夜夜相同。',
    half: '你的半边天空',
    here: '你在这里',
  },
} as const

function nameOf(id: string, kind: string, lang: Locale) {
  if (kind === 'body') return skyPlanet(id as 'sun', lang)
  if (id === 'andromeda') return ANDROMEDA.names[lang]
  return NAMED_STARS.find((star) => star.id === id)?.names[lang] ?? id
}

export default function LightNowClient({ lang = 'en' }: { lang?: Locale }) {
  const t = COPY[lang]
  const [now, setNow] = useState(0)
  useEffect(() => {
    setNow(Date.now())
    const timer = setInterval(() => setNow(Date.now()), 30_000)
    return () => clearInterval(timer)
  }, [])
  const rows = useMemo(() => (now ? lightArrivingNow(now) : []), [now])

  if (!now) return <div className="flex min-h-[50vh] items-center justify-center text-gray-300" role="status">{t.loading}</div>

  return (
    <div className="relative z-10 mx-auto max-w-4xl px-4 pb-16 pt-28 sm:px-6" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-300">HalfSPACE</p>
      <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">{lang === 'ar' ? 'الضوء الذي يصل الآن' : lang === 'es' ? 'La luz que llega ahora' : lang === 'zh' ? '此刻到达的光' : 'The light arriving now'}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-300">{t.lead}</p>
      <ol className="mt-8 space-y-3">
        {rows.map((row) => (
          <li key={row.id} className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-lg font-semibold text-white">{nameOf(row.id, row.kind, lang)}</span>
              <span className="font-mono text-purple-200">{formatLookback(row.seconds, lang)}</span>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-8 max-w-3xl leading-relaxed text-gray-300">{t.live}</p>
      <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-purple-300">
        <Link href={pageHref('/half', lang)} className="hover:text-purple-200">{t.half}</Link>
        <Link href={pageHref('/you-are-here', lang)} className="hover:text-purple-200">{t.here}</Link>
      </p>
    </div>
  )
}
