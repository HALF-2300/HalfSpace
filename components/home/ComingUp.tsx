import Link from 'next/link'
import type { Locale } from '@/data/sitemap'
import { pageHref } from '@/lib/locale'
import { SHOWERS, showerPeaks } from '@/lib/sky/events'
import { localizedSkyHref } from '@/lib/sky/skyCopy'

const DAY = 86_400_000

/** Upcoming sky event, rendered on the server so search engines and no-JS visits still see it. */
export default function ComingUp({ locale }: { locale: Locale }) {
  const ar = locale === 'ar'
  const es = locale === 'es'
  const zh = locale === 'zh'
  const shower = SHOWERS.find((item) => item.slug === 'quadrantids')
  if (!shower) return null
  const now = Date.now()
  const [peak] = showerPeaks(shower, now - 2 * DAY, now + 40 * DAY)
  if (!peak || peak <= now - 2 * DAY || peak >= now + 21 * DAY) return null

  const when = new Intl.DateTimeFormat(ar ? 'ar' : es ? 'es' : zh ? 'zh-CN' : 'en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
    timeZoneName: 'short',
  }).format(peak)

  const copy = ar
    ? { soon: 'قريب في السماء', title: 'زخة الرباعيات، 3–4 يناير', body: `الذروة المتوقعة حوالي ${when}. النافذة قصيرة، نحو ست ساعات، وأفضل رؤية في نصف الكرة الشمالي. ضوء القمر ضعيف هذا العام. لا نعد بسماء صافية.`, guide: 'دليل الرباعيات (بالإنجليزية)', tonight: 'سماء الليلة', source: 'المصدر: الجمعية الأمريكية للشهب' }
    : es
      ? { soon: 'Próximo en el cielo', title: 'Cuadrántidas, 3–4 de enero', body: `El máximo previsto es hacia ${when}. La ventana fuerte dura solo unas seis horas, y la lluvia favorece el hemisferio norte. La luz de la Luna es débil este año. Nunca se promete un cielo despejado.`, guide: 'Guía de las Cuadrántidas (en inglés)', tonight: 'El cielo de esta noche', source: 'Fuente: American Meteor Society' }
      : zh
        ? { soon: '天空即将发生', title: '象限仪座流星雨，1月3–4日', body: `预计峰值约在 ${when}。较强的观测窗口只有大约六小时，而且更利于北半球。今年月光较弱。晴空从来无法保证。`, guide: '象限仪座观测指南（英文）', tonight: '今夜星空', source: '来源：美国流星协会' }
        : { soon: 'Coming up in the sky', title: 'Quadrantids, 3–4 January', body: `The predicted peak is around ${when}. The strong window lasts only about six hours, and the shower favours the northern hemisphere. Moonlight is weak this year. Clear skies are never promised.`, guide: 'Quadrantids viewing guide', tonight: 'Tonight’s sky', source: 'Source: American Meteor Society' }

  return (
    <aside className="relative z-10 mx-auto mt-2 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-purple-400/30 bg-purple-950/30 p-6 sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-300">{copy.soon}</p>
        <h2 className="mt-2 text-2xl font-bold text-white">{copy.title}</h2>
        <p className="mt-3 max-w-3xl text-gray-200">{copy.body}</p>
        <p className="mt-4 flex flex-wrap gap-4 text-sm font-semibold text-purple-200">
          <Link href={localizedSkyHref('/calendar/quadrantids', locale) ?? '/calendar/quadrantids'} className="underline-offset-4 hover:underline">
            {copy.guide}
          </Link>
          <Link href={pageHref('/tonight', locale)} className="underline-offset-4 hover:underline">
            {copy.tonight}
          </Link>
          <a href="https://www.amsmeteors.org/calendar/" target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
            {copy.source}
          </a>
        </p>
      </div>
    </aside>
  )
}
