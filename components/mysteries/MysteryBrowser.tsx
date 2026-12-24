'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import type { Lang } from '@/data/reference/types'
import { MYSTERIES, ROOMS, type MysteryRoom, type MysteryStatus } from '@/data/mysteries'
import { GUIDES } from '@/data/mysteryGuide'
import { prefixFor } from '@/lib/locale'

const T = {
  en: { room: 'Room', status: 'Status', all: 'All', debate: 'Active debate', narrowing: 'Narrowing down', longstanding: 'Long-standing puzzle', empty: 'No mystery matches those filters.' },
  ar: { room: 'الغرفة', status: 'الحالة', all: 'الكل', debate: 'نقاش نشط', narrowing: 'يتضيّق', longstanding: 'لغز قديم', empty: 'لا لغز يوافق هذه المرشحات.' },
  es: { room: 'Sala', status: 'Estado', all: 'Todas', debate: 'Debate activo', narrowing: 'Se está acotando', longstanding: 'Enigma de larga data', empty: 'Ningún misterio coincide con esos filtros.' },
  zh: { room: '展厅', status: '状态', all: '全部', debate: '仍在争论', narrowing: '范围在缩小', longstanding: '长期未解', empty: '没有谜题符合这些筛选。' },
}

const ROOMS_ORDER = Object.keys(ROOMS) as MysteryRoom[]
const STATUSES: MysteryStatus[] = ['debate', 'narrowing', 'longstanding']

export default function MysteryBrowser({ lang }: { lang: Lang }) {
  const t = T[lang]
  const [room, setRoom] = useState<MysteryRoom | 'all'>('all')
  const [status, setStatus] = useState<MysteryStatus | 'all'>('all')
  const base = `${prefixFor(lang)}/mysteries`
  const shown = useMemo(() => ROOMS_ORDER.filter((id) => room === 'all' || id === room), [room])
  const button = (on: boolean) => `min-h-11 rounded-full border px-4 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 ${on ? 'border-purple-300/60 bg-purple-600/50 text-white' : 'border-white/20 text-gray-300'}`

  return (
    <>
      <div className="mt-8 flex flex-col gap-3">
        <div role="group" aria-label={t.room} className="flex flex-wrap gap-2">
          <button type="button" className={button(room === 'all')} aria-pressed={room === 'all'} onClick={() => setRoom('all')}>{t.all}</button>
          {ROOMS_ORDER.map((id) => <button key={id} type="button" className={button(room === id)} aria-pressed={room === id} onClick={() => setRoom(id)}>{ROOMS[id][lang]}</button>)}
        </div>
        <div role="group" aria-label={t.status} className="flex flex-wrap gap-2">
          <button type="button" className={button(status === 'all')} aria-pressed={status === 'all'} onClick={() => setStatus('all')}>{t.all}</button>
          {STATUSES.map((id) => <button key={id} type="button" className={button(status === id)} aria-pressed={status === id} onClick={() => setStatus(id)}>{t[id]}</button>)}
        </div>
      </div>
      {shown.map((id) => {
        const items = MYSTERIES.filter((mystery) => mystery.room === id && (status === 'all' || GUIDES[mystery.slug]?.status === status))
        if (!items.length) return null
        return (
          <section key={id} aria-labelledby={id} className="mt-12">
            <h2 id={id} className="text-2xl font-bold text-white">{ROOMS[id][lang]} <span className="text-base font-normal text-gray-400">{items.length}</span></h2>
            <ul className="mt-4 grid gap-4 md:grid-cols-2">
              {items.map((mystery) => (
                <li key={mystery.slug}>
                  <Link href={`${base}/${mystery.slug}`} className="grid h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition-colors hover:border-purple-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 sm:grid-cols-[140px_1fr]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={mystery.picture.src} alt="" className="h-36 w-full object-cover sm:h-full" />
                    <span className="block p-5">
                      <span className="block text-lg font-semibold text-white">{mystery.text[lang].title}</span>
                      <span className="mt-1 block text-sm text-purple-200">{mystery.text[lang].question}</span>
                      <span className="mt-2 block text-sm leading-relaxed text-gray-300">{mystery.text[lang].answer}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
      {shown.every((id) => !MYSTERIES.some((mystery) => mystery.room === id && (status === 'all' || GUIDES[mystery.slug]?.status === status))) && <p className="mt-10 text-gray-300">{t.empty}</p>}
    </>
  )
}
