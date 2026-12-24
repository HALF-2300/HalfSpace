'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { localeFromPath, pageHref, stripLocale } from '@/lib/locale'
import { findMystery, MYSTERIES, ROOMS, type MysteryRoom } from '@/data/mysteries'
import { GUIDES } from '@/data/mysteryGuide'
import { MYSTERY_EXITS } from '@/lib/mysteryExits'
import { findQuizForMystery, MISSIONS, skyEntries } from '@/lib/content'

const T = {
  en: { deeper: 'Go Deeper', play: 'Play With It', look: 'Look Up', lab: 'Open a lab', quiz: 'Check your instinct', sky: 'Coming sky event', mission: 'A mission to follow' },
  ar: { deeper: 'تعمّق أكثر', play: 'جرّب بنفسك', look: 'انظر إلى السماء', lab: 'افتح مختبرًا', quiz: 'اختبر حدسك', sky: 'حدث سماوي قادم', mission: 'مهمة للمتابعة' },
  es: { deeper: 'Profundiza', play: 'Pruébalo', look: 'Mira arriba', lab: 'Abrir un laboratorio', quiz: 'Pon a prueba tu intuición', sky: 'Próximo evento del cielo', mission: 'Una misión para seguir' },
  zh: { deeper: '继续深入', play: '动手试试', look: '抬头看', lab: '打开实验室', quiz: '检验直觉', sky: '即将到来的天象', mission: '一项可关注的任务' },
}

const HIDE = [/^\/universe/, /^\/space\/os/, /^\/halfmap/, /^\/sign-/, /^\/play\//]
const ROOM_ORDER = Object.keys(ROOMS) as MysteryRoom[]
const gallery = () => ROOM_ORDER.flatMap((room) => MYSTERIES.filter((mystery) => mystery.room === room))

export default function ThreePathFooter() {
  const path = usePathname() ?? '/'
  const lang = localeFromPath(path)
  const bare = stripLocale(path)
  if (HIDE.some((rule) => rule.test(bare))) return null
  const t = T[lang]
  const mystery = bare.startsWith('/mysteries/') ? findMystery(bare.slice('/mysteries/'.length)) : undefined
  const pathList = gallery()
  const index = mystery ? pathList.findIndex((item) => item.slug === mystery.slug) : -1
  const nextMystery = index >= 0 ? pathList[index + 1] : undefined
  const related = mystery ? findMystery(GUIDES[mystery.slug]?.related[0] ?? '') : undefined
  const exits = mystery ? MYSTERY_EXITS[mystery.slug] : undefined
  const deeperHref = nextMystery ? `/mysteries/${nextMystery.slug}` : related ? `/mysteries/${related.slug}` : mystery?.more[0] ?? (bare.startsWith('/mysteries') ? '/questions' : '/mysteries')
  const deeperMystery = deeperHref.startsWith('/mysteries/') ? findMystery(deeperHref.slice(11)) : undefined
  const deeperLabel = deeperMystery?.text[lang].title ?? t.deeper
  const quiz = mystery ? findQuizForMystery(mystery.slug) : undefined
  const playHref = quiz ? `${bare}#check` : exits?.play ?? (bare.startsWith('/labs') ? '/play' : '/labs/instinct')
  const nextSky = skyEntries().find((event) => event.dateUtc && Date.parse(event.dateUtc) > Date.now()) ?? skyEntries()[0]
  const mission = MISSIONS.find((item) => item.status !== 'completed') ?? MISSIONS[0]
  const lookHref = exits?.look ?? (nextSky ? `/sky/${nextSky.slug}` : mission ? `/missions/${mission.slug}` : '/sky')
  const lookSky = lookHref.startsWith('/sky/') ? skyEntries().find((event) => event.slug === lookHref.slice(5)) : undefined
  const lookMission = lookHref.startsWith('/missions/') ? MISSIONS.find((item) => item.slug === lookHref.slice(10)) : undefined
  const lookLabel = lookSky?.title[lang] ?? lookMission?.name[lang] ?? (exits ? t.look : nextSky ? nextSky.title[lang] : mission?.name[lang] ?? t.look)
  const playLabel = quiz || playHref === '/labs/instinct' ? t.quiz : playHref === '/labs/scale' ? t.lab : t.play
  const card = 'flex min-h-24 flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-4 hover:border-purple-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400'
  return (
    <nav aria-label={t.deeper} className="relative z-10 mx-auto mt-10 grid max-w-6xl gap-3 px-4 pb-8 sm:grid-cols-3 sm:px-6" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <Link href={pageHref(deeperHref, lang)} className={card}>
        <span className="text-xs font-semibold uppercase tracking-wide text-purple-200">{t.deeper}</span>
        <span className="mt-2 text-white">{deeperLabel}</span>
      </Link>
      <Link href={playHref.startsWith('/play/') && lang === 'ar' && !['/play/daily', '/play/rocket', '/play/planet', '/play/mars', '/play/station', '/play/echo', '/play/spectrum', '/play/telescope'].includes(playHref) ? playHref : pageHref(playHref, lang)} className={card}>
        <span className="text-xs font-semibold uppercase tracking-wide text-purple-200">{t.play}</span>
        <span className="mt-2 text-white">{playLabel}</span>
      </Link>
      <Link href={pageHref(lookHref, lang)} className={card}>
        <span className="text-xs font-semibold uppercase tracking-wide text-purple-200">{t.look}</span>
        <span className="mt-2 text-white">{lookLabel}</span>
      </Link>
    </nav>
  )
}
