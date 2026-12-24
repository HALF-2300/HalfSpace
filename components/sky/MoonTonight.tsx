'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { CITIES, cityLabel, cityName, findCity, guessCity, type Location } from '@/lib/sky/cities'
import { calendarStamp, clockLabel, dateLabel, moonGuide, type MoonGuide } from '@/lib/sky/moonGuide'
import { record } from '@/lib/measure'

const CITY_KEY = 'halfspace_sky_city'
const REMEMBER_KEY = 'halfspace_sky_city_remember'
const JOURNAL_KEY = 'halfspace_moon_journal'

type Lang = 'en' | 'ar'
type JournalEntry = { at: number; city: string; result: 'saw' | 'cloudy'; date: string }

const PHASE_AR: Record<string, string> = {
  'New Moon': 'محاق',
  'Waxing crescent': 'هلال متزايد',
  'First quarter': 'تربيع أول',
  'Waxing gibbous': 'أحدب متزايد',
  'Full Moon': 'بدر',
  'Waning gibbous': 'أحدب متناقص',
  'Last quarter': 'تربيع أخير',
  'Waning crescent': 'هلال متناقص',
}

const DIRECTION_AR: Record<string, string> = {
  north: 'الشمال',
  'north-east': 'الشمال الشرقي',
  east: 'الشرق',
  'south-east': 'الجنوب الشرقي',
  south: 'الجنوب',
  'south-west': 'الجنوب الغربي',
  west: 'الغرب',
  'north-west': 'الشمال الغربي',
}

const COPY = {
  en: {
    title: 'When can I see the Moon here, and what will change tomorrow?',
    lead: 'Choose a city. No account and no precise GPS. Times are local. Clouds are not included.',
    city: 'City',
    remember: 'Remember this city on this device',
    guessed: 'Guessed from your time zone. Choose your city for exact times.',
    unavailable: 'Moon times are unavailable right now. The phase guide below still works.',
    noRise: 'The Moon does not rise here on this date.',
    alwaysUp: 'The Moon stays above the horizon here all day.',
    alwaysDown: 'The Moon stays below the horizon here all day.',
    daylight: 'Moonrise is in daylight. A better look is after sunset, if the Moon is still up.',
    evening: 'Evening viewing',
    noEvening: 'No useful evening view on this date.',
    tomorrow: 'Tomorrow',
    full: 'Next full Moon',
    rise: 'Moonrise',
    direction: 'Direction at rise',
    phase: 'Phase',
    lit: 'lit',
    skies: 'This is where the Moon is, not a promise of clear skies.',
    saw: 'I saw it',
    cloudy: 'Cloudy',
    remind: 'Remind me',
    compare: 'Compare with a friend',
    saved: 'Saved in your private journal on this device.',
    next: 'Next opportunity',
    shareLead: 'This is the exact message that will be shared. It does not include your journal or precise location.',
    share: 'Share this link',
    copied: 'Link copied.',
    otherCity: 'Friend’s city',
    twoDates: 'One Moon, two dates',
    twoDatesLead: 'The same full Moon can fall on two calendar dates. Both are correct: the clock time depends on the time zone.',
    reveal: 'Show the time-zone explanation',
    journal: 'Private journal',
    emptyJournal: 'No observations saved yet.',
    tonightSky: 'Tonight’s full sky',
    calendar: 'Astronomy calendar',
  },
  ar: {
    title: 'متى أرى القمر هنا، وما الذي سيتغير غدًا؟',
    lead: 'اختر مدينة. بلا حساب وبلا موقع دقيق. الأوقات محلية. الغيوم غير مشمولة.',
    city: 'المدينة',
    remember: 'تذكّر هذه المدينة على هذا الجهاز',
    guessed: 'مُقترحة من منطقتك الزمنية. اختر مدينتك لأوقات أدق.',
    unavailable: 'أوقات القمر غير متاحة الآن. دليل الأطوار أدناه ما زال يعمل.',
    noRise: 'القمر لا يشرق هنا في هذا التاريخ.',
    alwaysUp: 'يبقى القمر فوق الأفق هنا طوال اليوم.',
    alwaysDown: 'يبقى القمر تحت الأفق هنا طوال اليوم.',
    daylight: 'شروق القمر في وضح النهار. النظرة الأفضل بعد الغروب إن بقي القمر ظاهرًا.',
    evening: 'رصد مسائي',
    noEvening: 'لا رصد مسائي مفيد في هذا التاريخ.',
    tomorrow: 'غدًا',
    full: 'البدر التالي',
    rise: 'شروق القمر',
    direction: 'الاتجاه عند الشروق',
    phase: 'الطور',
    lit: 'مضاء',
    skies: 'هذا موقع القمر، وليس وعدًا بسماء صافية.',
    saw: 'رأيته',
    cloudy: 'غائم',
    remind: 'ذكّرني',
    compare: 'قارن مع صديق',
    saved: 'حُفظ في يومياتك الخاصة على هذا الجهاز.',
    next: 'الفرصة التالية',
    shareLead: 'هذه الرسالة التي ستُشارك كما هي. لا تتضمن يومياتك ولا موقعك الدقيق.',
    share: 'شارك هذا الرابط',
    copied: 'نُسخ الرابط.',
    otherCity: 'مدينة الصديق',
    twoDates: 'قمر واحد، تاريخان',
    twoDatesLead: 'قد يقع البدر نفسه في تاريخين تقويميين. كلاهما صحيح: وقت الساعة يعتمد على المنطقة الزمنية.',
    reveal: 'أظهر تفسير المنطقة الزمنية',
    journal: 'يوميات خاصة',
    emptyJournal: 'لا ملاحظات محفوظة بعد.',
    tonightSky: 'سماء الليلة كاملة',
    calendar: 'التقويم الفلكي',
  },
}

function readJournal(): JournalEntry[] {
  try {
    return JSON.parse(localStorage.getItem(JOURNAL_KEY) || '[]') as JournalEntry[]
  } catch {
    return []
  }
}

export default function MoonTonight({ lang = 'en', path = '/moon-phases', heading = 'h1', padTop = true }: { lang?: Lang; path?: string; heading?: 'h1' | 'h2'; padTop?: boolean }) {
  const t = COPY[lang]
  const locale = lang === 'ar' ? 'ar' : 'en-GB'
  const [location, setLocation] = useState<Location | null>(null)
  const [guessed, setGuessed] = useState(false)
  const [remember, setRemember] = useState(false)
  const [now, setNow] = useState(0)
  const [note, setNote] = useState('')
  const [journal, setJournal] = useState<JournalEntry[]>([])
  const [friend, setFriend] = useState('')
  const [shareOpen, setShareOpen] = useState(false)
  const [revealDates, setRevealDates] = useState(false)

  useEffect(() => {
    setNow(Date.now())
    const params = new URLSearchParams(window.location.search)
    let saved: string | null = null
    let keep = false
    try {
      keep = localStorage.getItem(REMEMBER_KEY) === '1'
      saved = keep ? localStorage.getItem(CITY_KEY) : null
      setJournal(readJournal())
    } catch {
      // Storage blocked: the city stays on this visit only.
    }
    setRemember(keep)
    const fromLink = findCity(params.get('city'))
    const known = fromLink ?? findCity(saved)
    setLocation(known ?? guessCity())
    setGuessed(!known)
    record('moon_guide_open', { city: (known ?? guessCity()).slug, fromLink: Boolean(fromLink) })
    setFriend(params.get('with') ?? '')
    const timer = setInterval(() => setNow(Date.now()), 60_000)
    return () => clearInterval(timer)
  }, [])

  const guide = useMemo<MoonGuide | null>(() => (location && now ? moonGuide(now, location, location.zone) : null), [location, now])
  const friendCity = findCity(friend)
  const friendGuide = useMemo(() => (friendCity && now ? moonGuide(now, friendCity, friendCity.zone) : null), [friendCity, now])

  const choose = (next: Location, persist = remember) => {
    setLocation(next)
    setGuessed(false)
    setNote('')
    const url = new URL(window.location.href)
    url.searchParams.set('city', next.slug)
    if (friend) url.searchParams.set('with', friend)
    window.history.replaceState(window.history.state, '', url)
    try {
      if (persist) {
        localStorage.setItem(REMEMBER_KEY, '1')
        localStorage.setItem(CITY_KEY, next.slug)
      }
    } catch {
      // Not remembered.
    }
  }

  const toggleRemember = (on: boolean) => {
    setRemember(on)
    try {
      localStorage.setItem(REMEMBER_KEY, on ? '1' : '0')
      if (on && location) localStorage.setItem(CITY_KEY, location.slug)
      if (!on) localStorage.removeItem(CITY_KEY)
    } catch {
      // Permission without storage cannot persist.
    }
  }

  const saveJournal = (result: 'saw' | 'cloudy') => {
    if (!location || !guide?.today) return
    const entry = { at: Date.now(), city: location.slug, result, date: guide.today.dateLabel }
    const next = [entry, ...journal].slice(0, 40)
    setJournal(next)
    try {
      localStorage.setItem(JOURNAL_KEY, JSON.stringify(next))
    } catch {
      // Journal stays in this visit.
    }
    setNote(result === 'cloudy' && guide.nextEvening ? `${t.next}: ${dateLabel(guide.nextEvening, location.zone, locale)}, ${clockLabel(guide.nextEvening, location.zone, locale)}` : t.saved)
    record(result === 'saw' ? 'moon_saw' : 'moon_cloudy', { city: location.slug })
  }

  const downloadReminder = () => {
    if (!location || !guide?.nextEvening) return
    const start = guide.nextEvening
    const end = start + 45 * 60_000
    const url = `${window.location.origin}${path}?city=${location.slug}`
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//HalfSPACE//Moon guide//EN',
      'BEGIN:VEVENT',
      `DTSTAMP:${calendarStamp(Date.now())}`,
      `DTSTART:${calendarStamp(start)}`,
      `DTEND:${calendarStamp(end)}`,
      `SUMMARY:${lang === 'ar' ? `ابحث عن القمر من ${cityName(location, lang)}` : `Look for the Moon from ${location.name}`}`,
      `DESCRIPTION:Local Moon guide. Check cloud cover separately. ${url}`,
      `URL:${url}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n')
    const blob = new Blob([ics], { type: 'text/calendar' })
    const href = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = href
    a.download = `halfspace-moon-${location.slug}.ics`
    a.click()
    URL.revokeObjectURL(href)
    record('moon_calendar_export', { city: location.slug })
  }

  const shareUrl = location ? `${typeof window === 'undefined' ? '' : window.location.origin}${path}?city=${location.slug}${friend ? `&with=${friend}` : ''}` : ''
  const shareText = location
    ? friendCity
      ? lang === 'ar'
        ? `متى نرى القمر من ${cityName(location, lang)} و${cityName(friendCity, lang)}؟`
        : `When can we see the Moon from ${location.name} and ${friendCity.name}?`
      : lang === 'ar'
        ? `متى أرى القمر من ${cityName(location, lang)}، وما الذي سيتغير غدًا؟`
        : `When can I see the Moon from ${location.name}, and what will change tomorrow?`
    : ''

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: 'HalfSPACE Moon', text: shareText, url: shareUrl })
      else {
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`)
        setNote(t.copied)
      }
      record('moon_share', { city: location?.slug ?? '', withFriend: Boolean(friendCity) })
    } catch {
      // Closed without sharing.
    }
  }

  if (!location || !guide) {
    return (
      <section className={`relative z-10 mx-auto max-w-5xl px-4 pb-8 sm:px-6 ${padTop ? 'pt-28' : 'pt-4'}`} aria-labelledby="moon-tonight-title" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-300">HalfSPACE</p>
        {heading === 'h1' ? (
          <h1 id="moon-tonight-title" className="mt-3 text-3xl font-bold text-white sm:text-4xl">{t.title}</h1>
        ) : (
          <h2 id="moon-tonight-title" className="mt-3 text-3xl font-bold text-white sm:text-4xl">{t.title}</h2>
        )}
        <p className="mt-3 max-w-3xl text-lg text-gray-300">{t.lead}</p>
        <p className="mt-6 text-gray-300" role="status">{lang === 'ar' ? 'جارٍ حساب مواعيد القمر…' : 'Working out the Moon…'}</p>
      </section>
    )
  }

  const clock = (time: number | null) => clockLabel(time, location.zone, locale) ?? '—'
  const phaseName = (phase: string) => (lang === 'ar' ? PHASE_AR[phase] ?? phase : phase)
  const today = guide.today
  const portland = findCity('portland')
  const riyadh = findCity('riyadh')
  const campaignFullMoon = guide.nextFullMoon

  const card = 'rounded-2xl border border-white/10 bg-[#0a0e27]/80 p-5'
  const button = 'inline-flex min-h-11 items-center rounded-xl border border-white/20 px-4 text-sm font-medium text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300'

  return (
    <section className={`relative z-10 mx-auto max-w-5xl px-4 pb-8 sm:px-6 ${padTop ? 'pt-28' : 'pt-4'}`} aria-labelledby="moon-tonight-title" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-300">HalfSPACE</p>
      {heading === 'h1' ? (
        <h1 id="moon-tonight-title" className="mt-3 text-3xl font-bold text-white sm:text-4xl">
          {t.title}
        </h1>
      ) : (
        <h2 id="moon-tonight-title" className="mt-3 text-3xl font-bold text-white sm:text-4xl">
          {t.title}
        </h2>
      )}
      <p className="mt-3 max-w-3xl text-lg text-gray-300">{t.lead}</p>

      <div className="mt-6 flex flex-wrap items-end gap-4">
        <label className="min-w-[16rem] flex-1">
          <span className="mb-1 block text-sm text-gray-300">{t.city}</span>
          <select
            value={location.slug}
            onChange={(e) => {
              const next = findCity(e.target.value)
              if (next) choose(next)
            }}
            className="h-11 w-full rounded-xl border border-white/20 bg-[#10153a] px-3 text-sm text-white"
          >
            {CITIES.map((city) => (
              <option key={city.slug} value={city.slug}>
                {cityLabel(city, lang)}
              </option>
            ))}
          </select>
        </label>
        <label className="flex min-h-11 items-center gap-2 text-sm text-gray-200">
          <input type="checkbox" checked={remember} onChange={(e) => toggleRemember(e.target.checked)} />
          {t.remember}
        </label>
      </div>
      <p className="mt-2 text-sm text-gray-400">
        {dateLabel(now, location.zone, locale)} · {location.zone}
        {guessed ? ` · ${t.guessed}` : ''}
      </p>

      {!guide.available || !today ? (
        <p className={`${card} mt-6 text-amber-50`}>{t.unavailable}</p>
      ) : (
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <article className={card}>
            <h2 className="text-xl font-bold text-white">{phaseName(today.phase)}</h2>
            <p className="mt-1 text-gray-300">
              {Math.round(today.illuminated * 100)}% {t.lit}
            </p>
            <dl className="mt-4 space-y-2 text-gray-100">
              <div>
                <dt className="text-sm text-gray-400">{t.rise}</dt>
                <dd className="text-lg font-semibold">{today.rise ? clock(today.rise) : today.alwaysUp ? t.alwaysUp : today.alwaysDown ? t.alwaysDown : t.noRise}</dd>
              </div>
              {today.riseDirection && (
                <div>
                  <dt className="text-sm text-gray-400">{t.direction}</dt>
                  <dd className="text-lg font-semibold">{lang === 'ar' ? DIRECTION_AR[today.riseDirection] ?? today.riseDirection : today.riseDirection}</dd>
                </div>
              )}
              <div>
                <dt className="text-sm text-gray-400">{t.evening}</dt>
                <dd className="text-lg font-semibold">
                  {today.eveningOpportunity ? `${clock(today.eveningStart)} – ${clock(today.eveningEnd)}` : t.noEvening}
                </dd>
              </div>
            </dl>
            {today.daylightRise && <p className="mt-3 text-sm text-amber-100">{t.daylight}</p>}
            <p className="mt-3 text-sm text-gray-400">{t.skies}</p>
          </article>

          <article className={card}>
            <h2 className="text-xl font-bold text-white">{t.tomorrow}</h2>
            {guide.tomorrow && (
              <dl className="mt-4 space-y-2 text-gray-100">
                <div>
                  <dt className="text-sm text-gray-400">{t.phase}</dt>
                  <dd className="text-lg font-semibold">
                    {phaseName(guide.tomorrow.phase)} · {Math.round(guide.tomorrow.illuminated * 100)}% {t.lit}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-400">{t.rise}</dt>
                  <dd className="text-lg font-semibold">{guide.tomorrow.rise ? clockLabel(guide.tomorrow.rise, location.zone, locale) : guide.tomorrow.alwaysUp ? t.alwaysUp : guide.tomorrow.alwaysDown ? t.alwaysDown : t.noRise}</dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-400">{t.evening}</dt>
                  <dd className="text-lg font-semibold">
                    {guide.tomorrow.eveningOpportunity
                      ? `${clockLabel(guide.tomorrow.eveningStart, location.zone, locale)} – ${clockLabel(guide.tomorrow.eveningEnd, location.zone, locale)}`
                      : t.noEvening}
                  </dd>
                </div>
              </dl>
            )}
            <p className="mt-4 text-sm text-gray-400">{t.full}</p>
            <p className="text-lg font-semibold text-white">
              {guide.nextFullMoon ? `${dateLabel(guide.nextFullMoon, location.zone, locale)}, ${clock(guide.nextFullMoon)}` : '—'}
            </p>
          </article>
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className={button} onClick={() => saveJournal('saw')}>
          {t.saw}
        </button>
        <button type="button" className={button} onClick={() => saveJournal('cloudy')}>
          {t.cloudy}
        </button>
        <button type="button" className={button} onClick={downloadReminder} disabled={!guide.nextEvening}>
          {t.remind}
        </button>
        <button type="button" className={button} onClick={() => setShareOpen((v) => !v)}>
          {t.compare}
        </button>
      </div>
      {note && (
        <p className="mt-3 text-sm text-purple-200" role="status">
          {note}
        </p>
      )}

      {shareOpen && (
        <div className={`${card} mt-4`}>
          <label className="block">
            <span className="mb-1 block text-sm text-gray-300">{t.otherCity}</span>
            <select
              value={friend}
              onChange={(e) => {
                setFriend(e.target.value)
                const url = new URL(window.location.href)
                if (e.target.value) url.searchParams.set('with', e.target.value)
                else url.searchParams.delete('with')
                window.history.replaceState(window.history.state, '', url)
              }}
              className="h-11 w-full rounded-xl border border-white/20 bg-[#10153a] px-3 text-sm text-white"
            >
              <option value="">{t.otherCity}</option>
              {CITIES.map((city) => (
                <option key={city.slug} value={city.slug}>
                  {cityLabel(city, lang)}
                </option>
              ))}
            </select>
          </label>
          {friendGuide?.today && friendCity && (
            <p className="mt-3 text-gray-100">
              {cityName(friendCity, lang)}: {phaseName(friendGuide.today.phase)}. {t.rise} {clockLabel(friendGuide.today.rise, friendCity.zone, locale) ?? t.noRise}. {t.full}{' '}
              {friendGuide.nextFullMoon ? `${dateLabel(friendGuide.nextFullMoon, friendCity.zone, locale)}, ${clockLabel(friendGuide.nextFullMoon, friendCity.zone, locale)}` : '—'}.
            </p>
          )}
          <p className="mt-3 text-sm text-gray-300">{t.shareLead}</p>
          <p className="mt-2 rounded-xl bg-black/30 p-3 text-sm text-white">
            {shareText} {shareUrl}
          </p>
          <button type="button" className={`${button} mt-3`} onClick={share}>
            {t.share}
          </button>
        </div>
      )}

      {campaignFullMoon && portland && riyadh && (
        <aside className={`${card} mt-6`}>
          <h2 className="text-xl font-bold text-white">{t.twoDates}</h2>
          <p className="mt-2 text-gray-300">{t.twoDatesLead}</p>
          <p className="mt-3 text-gray-100">
            {cityName(portland, lang)}: {dateLabel(campaignFullMoon, portland.zone, locale)}, {clockLabel(campaignFullMoon, portland.zone, locale)}. {cityName(riyadh, lang)}:{' '}
            {dateLabel(campaignFullMoon, riyadh.zone, locale)}, {clockLabel(campaignFullMoon, riyadh.zone, locale)}.
          </p>
          <button type="button" className={`${button} mt-3`} onClick={() => setRevealDates(true)}>
            {t.reveal}
          </button>
          {revealDates && (
            <p className="mt-3 text-gray-100">
              {lang === 'ar'
                ? 'البدر لحظة واحدة. بورتلاند متأخرة ثماني ساعات عن التوقيت العالمي في ديسمبر، والرياض متقدمة ثلاث ساعات، لذلك قد تقع الساعات المحلية في تاريخين. بعد ذلك استخدم شروق القمر الليلة من مدينتك.'
                : 'The full Moon is one instant. Portland is eight hours behind UTC in December, and Riyadh is three hours ahead, so the local clocks can land on different dates. After that, use tonight’s moonrise for your own city.'}
            </p>
          )}
        </aside>
      )}

      <section className="mt-6">
        <h2 className="text-lg font-bold text-white">{t.journal}</h2>
        {journal.length === 0 ? (
          <p className="mt-2 text-sm text-gray-400">{t.emptyJournal}</p>
        ) : (
          <ul className="mt-2 space-y-1 text-sm text-gray-200">
            {journal.slice(0, 5).map((entry) => (
              <li key={entry.at}>
                {entry.date} · {cityName(findCity(entry.city) ?? { slug: entry.city, name: entry.city, country: '', lat: 0, lon: 0, zone: 'UTC' }, lang)} · {entry.result === 'saw' ? t.saw : t.cloudy}
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className="mt-6 flex flex-wrap gap-4 text-sm font-semibold text-purple-300">
        <Link href={lang === 'ar' ? '/tonight' : '/tonight'}>{t.tonightSky}</Link>
        <Link href="/calendar">{t.calendar}</Link>
        <Link href={lang === 'ar' ? '/ar/moon' : '/moon'}>{lang === 'ar' ? 'القمر' : 'The Moon'}</Link>
      </p>
    </section>
  )
}
