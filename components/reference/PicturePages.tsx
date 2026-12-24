import Link from 'next/link'
import QuietPage from '@/components/QuietPage'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { GALLERY, PHOTOGRAPHS } from '@/data/reference/photographs'
import type { Lang } from '@/data/reference/types'
import TopicPicture from './TopicPicture'

const T = {
  en: { all: 'All topics', home: '/explore', gallery: 'Space pictures', galleryPath: '/space/gallery', galleryIntro: 'Planets, stars and galaxies, with what each picture shows and how it was made. Many space pictures have colours added, or are drawings of things nobody can photograph. Here it always says so.', famous: 'Famous space photographs', famousPath: '/historical-images', famousIntro: 'Ten pictures that changed how people see the universe, and the stories behind them.', other: ['See the famous photographs', 'See the whole gallery'], use: 'Credits are under each picture. Tap one for NASA’s own page about it.' },
  ar: { all: 'كل الموضوعات', home: '/ar/explore', gallery: 'صور الفضاء', galleryPath: '/space/gallery', galleryIntro: 'كواكب ونجوم ومجرات، مع شرح ما تُظهره كل صورة وكيف صُنعت. كثير من صور الفضاء أُضيفت إليها الألوان، أو هي رسوم لأشياء لا يستطيع أحد تصويرها. وهنا نذكر ذلك دائمًا.', famous: 'أشهر صور الفضاء', famousPath: '/ar/historic-images', famousIntro: 'عشر صور غيّرت نظرة الناس إلى الكون، والقصص التي وراءها.', other: ['شاهد أشهر الصور', 'شاهد المعرض كله'], use: 'المصدر مذكور تحت كل صورة. اضغط عليه لصفحة ناسا عنها.' },
}

function Frame({ lang, title, intro, path, children }: { lang: Lang; title: string; intro: string; path: string; children: React.ReactNode }) {
  const t = T[lang]
  return (
    <article dir={lang === 'ar' ? 'rtl' : 'ltr'} className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6">
      <QuietPage />
      <Breadcrumbs lang={lang} items={[[t.all, t.home], [title, path]]} />
      <h1 className="mt-6 text-4xl font-bold text-white sm:text-6xl">{title}</h1>
      <p className="mt-5 max-w-3xl text-xl leading-relaxed text-gray-100">{intro}</p>
      {children}
      <p className="mt-12 text-sm text-gray-300">{t.use}</p>
    </article>
  )
}
const next = 'mt-12 inline-flex min-h-12 items-center rounded-xl border border-white/25 px-5 font-semibold text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white'

export function GalleryPage({ lang }: { lang: Lang }) {
  const t = T[lang]
  return (
    <Frame lang={lang} title={t.gallery} intro={t.galleryIntro} path={t.galleryPath}>
      {GALLERY.map((group, i) => (
        <section key={group.title.en} className="mt-12">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">{group.title[lang]}</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">{group.pictures.map((picture) => <TopicPicture key={picture.id} picture={picture} lang={lang} first={i === 0} />)}</div>
        </section>
      ))}
      <Link href={t.famousPath} className={next}>{t.other[0]}</Link>
    </Frame>
  )
}

export function FamousPage({ lang }: { lang: Lang }) {
  const t = T[lang]
  return (
    <Frame lang={lang} title={t.famous} intro={t.famousIntro} path={t.famousPath}>
      <ol className="mt-12 space-y-14">
        {PHOTOGRAPHS.map((photo, i) => (
          <li key={photo.picture.id} className="grid items-center gap-6 lg:grid-cols-2">
            <TopicPicture picture={photo.picture} lang={lang} first={i < 2} />
            <div>
              <p className="text-lg text-purple-200">{photo.year}</p>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">{photo.title[lang]}</h2>
              <p className="mt-3 text-lg leading-relaxed text-gray-100">{photo.story[lang]}</p>
            </div>
          </li>
        ))}
      </ol>
      <Link href={t.galleryPath} className={next}>{t.other[1]}</Link>
    </Frame>
  )
}
