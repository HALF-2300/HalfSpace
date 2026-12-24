'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { localeFromPath } from '@/lib/locale'
import { emptyProgress, readProgress, type ProgressState } from '@/lib/progress'
import { MYSTERIES, ROOMS } from '@/data/mysteries'

const T = {
  en: { title: 'Your progress', mysteries: 'Mysteries read', rooms: 'Rooms completed', missions: 'Missions saved', quiz: 'Quizzes finished' },
  ar: { title: 'تقدّمك', mysteries: 'ألغاز قُرئت', rooms: 'غرف اكتملت', missions: 'مهمات محفوظة', quiz: 'اختبارات اكتملت' },
  es: { title: 'Tu progreso', mysteries: 'Misterios leídos', rooms: 'Salas completadas', missions: 'Misiones guardadas', quiz: 'Cuestionarios terminados' },
  zh: { title: '你的进度', mysteries: '已读谜题', rooms: '已完成展厅', missions: '已收藏任务', quiz: '已完成测验' },
}

export default function ProgressTracker() {
  const lang = localeFromPath(usePathname())
  const t = T[lang]
  const [state, setState] = useState<ProgressState>(emptyProgress)
  useEffect(() => {
    const sync = () => setState(readProgress())
    sync()
    window.addEventListener('halfspace-progress', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('halfspace-progress', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])
  const rooms = Object.keys(ROOMS)
  const completed = rooms.filter((room) => MYSTERIES.filter((mystery) => mystery.room === room).every((mystery) => state.mysteriesRead.includes(mystery.slug))).length
  return (
    <aside aria-label={t.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm text-gray-200">
      <p className="font-semibold text-white">{t.title}</p>
      <ul className="mt-2 space-y-1">
        <li>{t.mysteries}: <span dir="ltr">{state.mysteriesRead.length}/{MYSTERIES.length}</span></li>
        <li>{t.rooms}: <span dir="ltr">{completed}/{rooms.length}</span></li>
        <li>{t.missions}: <span dir="ltr">{state.missionsBookmarked.length}</span></li>
        <li>{t.quiz}: <span dir="ltr">{state.quizzesFinished}</span></li>
      </ul>
    </aside>
  )
}
