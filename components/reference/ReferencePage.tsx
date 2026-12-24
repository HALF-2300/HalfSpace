import Link from 'next/link'
import { notFound } from 'next/navigation'
import QuietPage from '@/components/QuietPage'
import ShareButton from '@/components/ShareButton'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { findReference, GROUPS } from '@/data/reference'
import { PICTURE_OF, SECOND_PICTURE } from '@/data/reference/pictures'
import type { Lang } from '@/data/reference/types'
import { pageHref, prefixFor } from '@/lib/locale'
import { pageLink } from '@/lib/pageName'
import Lab from './labs'
import { main, plain } from './styles'
import TopicPicture from './TopicPicture'

const T = {
  en: { glance: 'At a glance', tryIt: 'Try it', how: 'How we know', measured: 'Measured', inferred: 'Worked out', open: 'Not known yet', measuredNote: 'Seen or recorded directly', inferredNote: 'From models that fit the measurements', openNote: 'Questions still being studied', maths: 'The maths and the limits', more: 'Where this leads', sources: 'Sources', checked: 'Facts checked against these sources on', see: 'See it in 3D', play: 'Try the experiment', share: 'Share this page' },
  ar: { glance: 'لمحة سريعة', tryIt: 'جرّب بنفسك', how: 'كيف نعرف ذلك؟', measured: 'مقيس', inferred: 'مستنتج', open: 'لم يُعرف بعد', measuredNote: 'رُئي أو سُجّل مباشرة', inferredNote: 'من نماذج توافق القياسات', openNote: 'أسئلة ما زالت قيد الدراسة', maths: 'الرياضيات وحدود النموذج', more: 'إلى أين يقودك هذا؟', sources: 'المصادر', checked: 'رُوجعت الحقائق على هذه المصادر في', see: 'شاهده بالأبعاد الثلاثية', play: 'جرّب التجربة', share: 'شارك هذه الصفحة' },
  es: { glance: 'De un vistazo', tryIt: 'Pruébalo', how: 'Cómo lo sabemos', measured: 'Medido', inferred: 'Deducido', open: 'Aún no se sabe', measuredNote: 'Visto o registrado directamente', inferredNote: 'A partir de modelos que encajan con las medidas', openNote: 'Preguntas que aún se estudian', maths: 'Las cuentas y los límites', more: 'Adónde lleva esto', sources: 'Fuentes', checked: 'Datos contrastados con estas fuentes el', see: 'Verlo en 3D', play: 'Probar el experimento', share: 'Compartir esta página' },
  zh: { glance: '概览', tryIt: '试一试', how: '我们如何知道', measured: '测量', inferred: '推算', open: '尚未知晓', measuredNote: '直接看到或记录到的', inferredNote: '来自符合测量的模型', openNote: '仍在研究的问题', maths: '计算与限度', more: '接下来可以看', sources: '来源', checked: '这些事实已于下列日期对照来源核对：', see: '在三维中查看', play: '试试这个实验', share: '分享此页' },
}

/** One object or phenomenon. Everything except the experiment is plain HTML, readable without scripts. */
export default function ReferencePage({ slug, lang, titleAs = 'h1' }: { slug: string; lang: Lang; titleAs?: 'h1' | 'h2' }) {
  const entry = findReference(slug)
  if (!entry) notFound()
  const t = T[lang]
  const text = entry[lang] ?? entry.en
  const group = GROUPS[entry.group]
  const picture = PICTURE_OF[slug]
  const second = SECOND_PICTURE[slug]
  const date = new Date(`${entry.checked}T12:00:00Z`).toLocaleDateString(lang === 'ar' ? 'ar-u-nu-latn' : lang === 'es' ? 'es' : lang === 'zh' ? 'zh-CN' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  const heading = 'scroll-mt-28 text-3xl font-bold text-white sm:text-4xl'
  return (
    <article dir={lang === 'ar' ? 'rtl' : 'ltr'} className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6">
      <QuietPage />
      <Breadcrumbs lang={lang} items={[[group[lang] ?? group.en, pageHref(group.href, lang)], [text.title, `${prefixFor(lang)}/${slug}`]]} />

      <header className="mt-6 grid items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="text-lg text-purple-200">{text.kind}</p>
          {titleAs === 'h2' ? <h2 className="mt-1 text-5xl font-bold text-white sm:text-6xl">{text.title}</h2> : <h1 className="mt-1 text-5xl font-bold text-white sm:text-6xl">{text.title}</h1>}
          <p className="mt-5 text-xl leading-relaxed text-gray-100">{text.summary}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {entry.lab && <a href="#try" className={`${main} inline-flex items-center`}>{t.play}</a>}
            {entry.explore && <Link href={`/universe#${entry.explore}`} className={`${plain} inline-flex items-center`}>{t.see}</Link>}
          </div>
        </div>
        {picture && <TopicPicture picture={picture} lang={lang} first />}
      </header>

      <section aria-labelledby="glance" className="mt-14">
        <h2 id="glance" className={heading}>{t.glance}</h2>
        <dl className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {entry.facts.map((fact) => (
            <div key={fact.label.en} className="rounded-xl border border-white/10 bg-[#0a0e27]/70 p-4">
              <dt className="text-sm text-gray-300">{fact.label[lang] ?? fact.label.en}</dt>
              <dd className="mt-0.5 text-xl font-bold text-white"><bdi>{fact.value[lang] ?? fact.value.en}</bdi></dd>
              {fact.note && <dd className="mt-0.5 text-sm leading-relaxed text-gray-300">{fact.note[lang] ?? fact.note.en}</dd>}
            </div>
          ))}
        </dl>
      </section>

      {entry.lab && (
        <section id="try" aria-labelledby="try-title" className="mt-14 scroll-mt-28 rounded-3xl border border-purple-300/30 bg-gradient-to-br from-purple-900/60 to-blue-950/70 p-4 sm:p-8">
          <h2 id="try-title" className={heading}>{t.tryIt}</h2>
          <div className="mt-5"><Lab id={entry.lab} lang={lang} slug={slug} /></div>
        </section>
      )}

      <div className="mt-14 grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="space-y-10">
          {text.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">{section.title}</h2>
              {section.body.map((paragraph) => <p key={paragraph} className="mt-3 text-lg leading-relaxed text-gray-100">{paragraph}</p>)}
            </section>
          ))}
          {second && <TopicPicture picture={second} lang={lang} />}
        </div>

        <aside aria-labelledby="leads" className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="leads" className="text-xl font-bold text-white">{t.more}</h2>
          <ul className="mt-3 space-y-2">
            {entry.leads.map((href) => {
              const link = pageLink(href, lang)
              return <li key={href}><Link href={link.href} className="flex min-h-11 items-center rounded-xl border border-white/15 bg-[#0a0e27]/70 px-4 py-2 font-medium text-white hover:border-purple-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">{link.name}</Link></li>
            })}
          </ul>
        </aside>
      </div>

      <section aria-labelledby="how" className="mt-16">
        <h2 id="how" className={heading}>{t.how}</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {([['measured', 'border-emerald-300/60'], ['inferred', 'border-sky-300/60'], ['open', 'border-amber-300/60']] as const).map(([key, border]) => (
            <div key={key} className={`rounded-2xl border-t-4 bg-[#0a0e27]/70 p-5 ${border}`}>
              <h3 className="text-xl font-bold text-white">{t[key]}</h3>
              <p className="text-sm text-gray-300">{t[`${key}Note`]}</p>
              <ul className="mt-3 space-y-2 text-gray-100">{text[key].map((item) => <li key={item} className="leading-relaxed">{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <details className="mt-10 rounded-2xl border border-white/15 bg-[#0a0e27]/70 p-5">
        <summary className="cursor-pointer text-xl font-bold text-white">{t.maths}</summary>
        {text.maths.map((item) => <p key={item} className="mt-3 max-w-3xl leading-relaxed text-gray-100">{item}</p>)}
      </details>

      <footer className="mt-12">
        <h2 className="text-xl font-bold text-white">{t.sources}</h2>
        <ul className="mt-2 space-y-1">
          {entry.sources.map(([name, url]) => <li key={url}><a href={url} target="_blank" rel="noopener" dir="ltr" className="inline-block py-1 text-gray-200 underline underline-offset-4 hover:text-white">{name}</a></li>)}
        </ul>
        <p className="mt-3 text-sm text-gray-300">{t.checked} <time dateTime={entry.checked}>{date}</time>.</p>
        <div className="mt-5"><ShareButton title={text.title} label={t.share} /></div>
      </footer>
    </article>
  )
}
