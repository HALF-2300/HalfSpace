'use client'

import { useEffect, useState } from 'react'
import { stamp } from '@/lib/play/passport'
import { completeModule, ISS, MODULES, readStation, type ModuleId, type StationSave } from '@/lib/play/station'

const KEY = 'halfspace_station'

const COPY = {
  en: {
    sunrise: 'Watch a sunrise',
    watched: 'The Sun cleared the limb. The station sees about 16 of these a day.',
    drop: 'Release both balls',
    floated: 'Both balls stayed together. They and the station are falling around Earth.',
    strap: 'Clip into the sleep bag',
    strapped: 'The bag is clipped to the wall.',
    exercise: 'Start a compressed session',
    exercising: 'Working…',
    exercised: 'Session finished. On the station this would take about 20 minutes.',
    pressure: 'Check suit pressure',
    oxygen: 'Check oxygen',
    tether: 'Clip the tether',
    water: 'Release a drop of water',
    watered: 'The water formed a floating bead. Surface tension holds it together.',
    need: 'Do the task in this module first.',
    finish: 'Finish this task',
    done: 'Done',
    tasks: 'tasks',
  },
  ar: {
    sunrise: 'راقب شروقًا',
    watched: 'تجاوزت الشمس حافة الأرض. ترى المحطة نحو 16 شروقًا في اليوم.',
    drop: 'أطلق الكرتين',
    floated: 'بقيت الكرتان معًا. هما والمحطة تسقطان حول الأرض.',
    strap: 'اربط كيس النوم',
    strapped: 'الكيس مربوط إلى الجدار.',
    exercise: 'ابدأ حصة مضغوطة',
    exercising: 'جارٍ التمرين…',
    exercised: 'انتهت الحصة. على المحطة تستغرق نحو عشرين دقيقة.',
    pressure: 'افحص ضغط البدلة',
    oxygen: 'افحص الأكسجين',
    tether: 'اربط حبل الأمان',
    water: 'أطلق قطرة ماء',
    watered: 'تكوّن الماء خرزة طافية. يمسكها التوتر السطحي.',
    need: 'أنجز مهمة هذه الوحدة أولًا.',
    finish: 'أنجز المهمة',
    done: 'أُنجزت',
    tasks: 'مهام',
  },
}

export default function StationWalk({ lang }: { lang: 'en' | 'ar' }) {
  const t = COPY[lang]
  const [save, setSave] = useState<StationSave>({ done: [], started: '' })
  const [open, setOpen] = useState<ModuleId>('cupola')
  const [ready, setReady] = useState<Partial<Record<ModuleId, boolean>>>({})
  const [note, setNote] = useState('')
  const [checks, setChecks] = useState({ pressure: false, oxygen: false, tether: false })
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    try {
      setSave(readStation(localStorage.getItem(KEY)))
    } catch {
      setSave(readStation(null))
    }
  }, [])

  const module = MODULES.find((m) => m.id === open)!
  const mark = (id: ModuleId, text: string) => {
    setReady((before) => ({ ...before, [id]: true }))
    setNote(text)
  }

  const finish = () => {
    if (!save.done.includes(open) && !ready[open]) {
      setNote(t.need)
      return
    }
    const next = completeModule(save, open)
    setSave(next)
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      /* ignore */
    }
    if (next.done.length === MODULES.length) stamp('station', 'tour')
  }

  return (
    <div>
      <p className="text-gray-300">
        {lang === 'ar'
          ? `المحطة على ارتفاع نحو ${ISS.altitudeKm} كم، وتدور بسرعة ${ISS.speedKmS} كم/ث، وتكمل دورة كل ${ISS.periodMin} دقيقة.`
          : `The station is about ${ISS.altitudeKm} km up, moving at ${ISS.speedKmS} km/s, and circles Earth every ${ISS.periodMin} minutes.`}
      </p>
      <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#07101f] p-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {MODULES.map((m, i) => (
            <button
              key={m.id}
              className={`min-w-[7.5rem] rounded-xl border px-3 py-4 text-sm ${open === m.id ? 'border-cyan-300 bg-cyan-900/40' : 'border-white/15 bg-white/5'}`}
              onClick={() => { setOpen(m.id); setNote('') }}
            >
              {save.done.includes(m.id) ? '✓ ' : ''}{lang === 'ar' ? m.nameAr : m.name}
              <span className="mt-1 block text-xs text-gray-400">{i + 1}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
        <h2 className="text-2xl font-bold text-white">{lang === 'ar' ? module.nameAr : module.name}</h2>
        <p className="mt-3 leading-relaxed">{lang === 'ar' ? module.factAr : module.fact}</p>
        <p className="mt-3 text-purple-200">{lang === 'ar' ? module.taskAr : module.task}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {open === 'cupola' && (
            <button className="rounded-lg bg-purple-600 px-3 py-2" disabled={busy} onClick={() => {
              setBusy(true)
              setNote(lang === 'ar' ? 'الأرض تدور تحت النافذة…' : 'Earth is turning under the window…')
              window.setTimeout(() => { setBusy(false); mark('cupola', t.watched) }, 2500)
            }}>{t.sunrise}</button>
          )}
          {open === 'lab' && <button className="rounded-lg bg-purple-600 px-3 py-2" onClick={() => mark('lab', t.floated)}>{t.drop}</button>}
          {open === 'sleep' && <button className="rounded-lg bg-purple-600 px-3 py-2" onClick={() => mark('sleep', t.strapped)}>{t.strap}</button>}
          {open === 'exercise' && (
            <button className="rounded-lg bg-purple-600 px-3 py-2" disabled={busy} onClick={() => {
              setBusy(true)
              setNote(t.exercising)
              window.setTimeout(() => { setBusy(false); mark('exercise', t.exercised) }, 4000)
            }}>{t.exercise}</button>
          )}
          {open === 'airlock' && (
            <>
              <button className="rounded-lg border border-white/15 px-3 py-2" onClick={() => setChecks((c) => ({ ...c, pressure: true }))}>{checks.pressure ? '✓ ' : ''}{t.pressure}</button>
              <button className="rounded-lg border border-white/15 px-3 py-2" disabled={!checks.pressure} onClick={() => setChecks((c) => ({ ...c, oxygen: true }))}>{checks.oxygen ? '✓ ' : ''}{t.oxygen}</button>
              <button className="rounded-lg border border-white/15 px-3 py-2" disabled={!checks.oxygen} onClick={() => { setChecks((c) => ({ ...c, tether: true })); mark('airlock', lang === 'ar' ? 'البدلة جاهزة.' : 'The suit is ready.') }}>{checks.tether ? '✓ ' : ''}{t.tether}</button>
            </>
          )}
          {open === 'garden' && <button className="rounded-lg bg-purple-600 px-3 py-2" onClick={() => mark('garden', t.watered)}>{t.water}</button>}
        </div>
        {note && <p className="mt-3 text-sm text-cyan-100" role="status">{note}</p>}
        <button className="mt-4 rounded-lg bg-white px-4 py-2 font-semibold text-purple-900" onClick={finish}>
          {save.done.includes(open) ? t.done : t.finish}
        </button>
      </div>
      <p className="mt-4" role="status">{save.done.length} / {MODULES.length} {t.tasks}</p>
    </div>
  )
}
