'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { arabicHref } from '@/lib/arabicHref'
import { loadPassport, savePassport, STAMPS, type Passport } from '@/lib/play/passport'

export default function PassportBook({ lang }: { lang: 'en' | 'ar' }) {
  const [book, setBook] = useState<Passport | null>(null)
  useEffect(() => setBook(loadPassport()), [])
  if (!book) return <p>{lang === 'ar' ? 'جارٍ فتح الجواز…' : 'Opening the passport…'}</p>
  return (
    <div>
      <label className="text-sm">{lang === 'ar' ? 'اسم المستكشف' : 'Explorer name'}
        <input
          className="mt-1 block w-full max-w-sm rounded-lg border border-white/15 bg-black/40 px-3 py-2"
          value={book.name}
          onChange={(e) => {
            const next = { ...book, name: e.target.value.slice(0, 24) }
            setBook(next)
            savePassport(next)
          }}
        />
      </label>
      <p className="mt-4 text-gray-300">{book.stamps.length} / {STAMPS.length} {lang === 'ar' ? 'أختام' : 'stamps'}</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {STAMPS.map((stamp) => {
          const got = book.stamps.find((s) => s.id === stamp.id)
          return (
            <li key={stamp.id} className={`rounded-2xl border p-4 ${got ? 'border-purple-300/50 bg-purple-900/30' : 'border-white/10 bg-white/5'}`}>
              <Link href={lang === 'ar' ? arabicHref(stamp.href) : stamp.href} className="font-semibold text-white">{lang === 'ar' ? stamp.ar : stamp.en}</Link>
              <p className="mt-1 text-sm text-gray-400">{got ? new Date(got.at).toLocaleString() : lang === 'ar' ? 'لم يُختم بعد' : 'Not stamped yet'}</p>
            </li>
          )
        })}
      </ul>
      <h2 className="mt-10 text-2xl font-bold text-white">{lang === 'ar' ? 'آخر الزيارات' : 'Recent visits'}</h2>
      <ul className="mt-3 space-y-1 text-sm text-gray-300">
        {book.visits.length === 0 && <li>{lang === 'ar' ? 'لا زيارات محفوظة بعد.' : 'No visits saved yet.'}</li>}
        {[...book.visits].reverse().map((visit) => (
          <li key={visit.href + visit.at}><Link href={visit.href} className="text-purple-300">{visit.href}</Link> · {new Date(visit.at).toLocaleString()}</li>
        ))}
      </ul>
    </div>
  )
}
