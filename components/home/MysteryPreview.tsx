import Link from 'next/link'
import { MYSTERIES } from '@/data/mysteries'
import { pageHref, type Locale } from '@/lib/locale'

const COPY: Record<Locale, { title: string; lead: string; all: string }> = {
  en: { title: 'Space mysteries', lead: 'Twenty-four open questions in five rooms: what is known, what is still open, and a picture with its source.', all: 'All mysteries →' },
  ar: { title: 'ألغاز الفضاء', lead: 'أربعة وعشرون سؤالًا مفتوحًا في خمس غرف: ما هو معروف، وما زال مفتوحًا، وصورة مع مصدرها.', all: 'كل الألغاز ←' },
  es: { title: 'Misterios del espacio', lead: 'Veinticuatro preguntas abiertas en cinco salas: qué se sabe, qué sigue abierto, y una imagen con su fuente.', all: 'Todos los misterios →' },
  zh: { title: '太空之谜', lead: '五个展厅里的二十四个未解问题：已知什么、仍未解决什么，以及附有来源的图片。', all: '全部谜题 →' },
}

const FEATURED = ['dark-matter', 'fast-radio-bursts', 'oumuamua', 'mars-methane']

export default function MysteryPreview({ locale }: { locale: Locale }) {
  const t = COPY[locale]
  const cards = FEATURED.map((slug) => MYSTERIES.find((mystery) => mystery.slug === slug)!)
  return (
    <section aria-labelledby="mysteries-heading" className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="mysteries-heading" className="text-2xl font-bold text-white sm:text-3xl">{t.title}</h2>
          <p className="mt-2 max-w-2xl text-gray-300">{t.lead}</p>
        </div>
        <Link href={pageHref('/mysteries', locale)} className="text-sm font-semibold text-purple-300 hover:text-purple-200">{t.all}</Link>
      </div>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((mystery) => (
          <li key={mystery.slug}>
            <Link href={pageHref(`/mysteries/${mystery.slug}`, locale)} className="block h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition-colors hover:border-purple-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={mystery.picture.src} alt="" className="h-36 w-full object-cover" />
              <span className="block p-4">
                <span className="block font-semibold text-white">{mystery.text[locale].title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-gray-300">{mystery.text[locale].question}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
