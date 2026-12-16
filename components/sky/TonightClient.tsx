'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { bodyHorizontal, compass, DAY, moonPhaseName, moonState, planNight, type Horizontal, type SkyBody } from '@/lib/sky/astro'
import { CITIES, findCity, guessCity, type Location } from '@/lib/sky/cities'
import { calendar, planetName } from '@/lib/sky/events'
import SkyView from './SkyView'

const SAVED_KEY = 'halfspace_sky_city'
const HOW: Partial<Record<SkyBody, string>> = {
  mercury: 'Low in twilight. Clear horizon needed.',
  venus: 'The brightest of all. Hard to miss.',
  mars: 'Look for a steady orange point.',
  jupiter: 'Very bright. Binoculars show its moons.',
  saturn: 'Steady and yellowish. A small telescope shows the rings.',
  uranus: 'Binoculars and a star chart needed.',
  neptune: 'Telescope needed.',
}
const height = (alt: number) => (alt < 15 ? 'very low' : alt < 35 ? 'low' : alt < 60 ? 'halfway up' : 'high up')

export default function TonightClient() {
  // Everything depends on the visitor's clock and place, so it is worked out in the browser.
  const [location, setLocation] = useState<Location | null>(null)
  const [guessed, setGuessed] = useState(false)
  const [now, setNow] = useState(0)
  const [chosen, setChosen] = useState<number | null>(null)
  const [look, setLook] = useState<Horizontal | null>(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    setNow(Date.now())
    let saved: string | null = null
    try {
      saved = localStorage.getItem(SAVED_KEY)
    } catch {
      // No storage: start from the time zone.
    }
    const known = findCity(new URLSearchParams(window.location.search).get('city')) ?? findCity(saved)
    setLocation(known ?? guessCity())
    setGuessed(!known)
    const timer = setInterval(() => setNow(Date.now()), 60_000)
    return () => clearInterval(timer)
  }, [])

  const place = useMemo(() => (location ? { lat: location.lat, lon: location.lon } : null), [location])
  // Recomputed every ten minutes at most; the night itself doesn't change by the minute.
  const tick = Math.floor(now / 600_000) * 600_000
  const night = useMemo(() => (place && tick ? planNight(tick, place) : null), [place, tick])
  const upcoming = useMemo(() => (tick ? calendar(tick, tick + 45 * DAY).slice(0, 6) : []), [tick])

  const isDark = place && now ? bodyHorizontal('sun', now, place).alt < -8 : false
  const evening = night?.sunset ? night.sunset + 80 * 60_000 : night ? (night.start + night.end) / 2 : 0
  const time = chosen ?? (isDark ? now : evening)

  const visible = night?.sightings.filter((s) => s.visible && s.body !== 'moon') ?? []
  const startLook = useMemo<Horizontal>(() => {
    if (look || !place || !night) return look ?? { az: 180, alt: 30 }
    // Start facing the highest bright planet, or the Moon, or south (north below the equator).
    const up = (['venus', 'jupiter', 'moon', 'saturn', 'mars'] as const).map((b) => bodyHorizontal(b, time, place)).filter((h) => h.alt > 8)
    // Level with the horizon, so it is clear which way is which.
    return { az: up.sort((a, b) => b.alt - a.alt)[0]?.az ?? (place.lat >= 0 ? 180 : 0), alt: 32 }
    // Only when the place changes: the view shouldn't jump while the visitor looks around.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [look, place, night === null])

  if (!location || !place || !night) {
    return (
      <div className="flex h-[70vh] min-h-[460px] items-center justify-center bg-[#05071a] text-gray-300" role="status">
        Working out your sky…
      </div>
    )
  }

  const clock = (t: number | null) => (t === null ? '–' : new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: location.zone }).format(t))
  const day = (t: number) => new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: location.zone }).format(t)
  const moon = moonState(time)
  const moonSighting = night.sightings.find((s) => s.body === 'moon')!
  const [from, to] = night.sunset && night.sunrise ? [night.sunset - 1_800_000, night.sunrise + 1_800_000] : [night.start, night.end]

  const choose = (next: Location) => {
    setLocation(next)
    setGuessed(false)
    setChosen(null)
    setLook(null)
    setMessage('')
    const url = new URL(window.location.href)
    if (next.slug === 'here') url.searchParams.delete('city')
    else url.searchParams.set('city', next.slug)
    window.history.replaceState(window.history.state, '', url)
    try {
      if (next.slug !== 'here') localStorage.setItem(SAVED_KEY, next.slug)
    } catch {
      // Not remembered, that's all.
    }
  }
  const useMyLocation = () => {
    if (!navigator.geolocation) return setMessage('This browser can’t share a location. Please choose a city.')
    setMessage('Finding your location…')
    navigator.geolocation.getCurrentPosition(
      // Two decimals (about 1 km) is plenty for the sky. It stays in this page: never sent or saved.
      ({ coords }) =>
        choose({
          slug: 'here', name: 'Your location', country: '', zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          lat: Math.round(coords.latitude * 100) / 100, lon: Math.round(coords.longitude * 100) / 100,
        }),
      () => setMessage('Your location isn’t available. Please choose a city instead.'),
      { maximumAge: 3_600_000, timeout: 15_000 },
    )
  }
  const share = async () => {
    const url = `${window.location.origin}/tonight${location.slug === 'here' ? '' : `?city=${location.slug}`}`
    const planets = visible.map((s) => planetName(s.body))
    const text = location.slug === 'here' ? 'See what’s in your night sky tonight' : `Tonight over ${location.name}: ${planets.length ? planets.join(', ') : moonPhaseName(moon.elongation)}`
    try {
      if (navigator.share) await navigator.share({ title: 'Tonight’s sky', text, url })
      else {
        await navigator.clipboard.writeText(`${text} ${url}`)
        setMessage('Link copied.')
      }
    } catch {
      // Closed without sharing.
    }
  }
  const show = (body: SkyBody, at: number | null) => {
    const t = at ?? time
    setChosen(t)
    setLook({ ...bodyHorizontal(body, t, place) })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const button = 'min-h-11 rounded-xl border border-white/20 px-4 text-sm font-medium text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300'
  return (
    <>
      <div className="h-[calc(100svh-5rem)] max-h-[860px] min-h-[520px]">
        <SkyView time={time} place={place} look={startLook} inset={180}>
          <div className="absolute inset-x-3 bottom-3 mx-auto max-w-3xl rounded-2xl border border-white/15 bg-[#0a0e27]/90 p-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <label className="min-w-0 flex-1 basis-48">
                <span className="sr-only">City</span>
                <select
                  value={location.slug}
                  onChange={(e) => choose(findCity(e.target.value) ?? location)}
                  className="h-11 w-full rounded-xl border border-white/20 bg-[#10153a] px-3 text-sm text-white"
                >
                  {location.slug === 'here' && <option value="here">Your location</option>}
                  {CITIES.map((city) => (
                    <option key={city.slug} value={city.slug}>
                      {city.name}, {city.country}
                    </option>
                  ))}
                </select>
              </label>
              <button type="button" onClick={useMyLocation} className={button}>
                Use my location
              </button>
              <button type="button" onClick={share} className={button}>
                Share
              </button>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <output className="w-28 shrink-0 text-sm text-white">
                <strong className="text-lg tabular-nums">{clock(time)}</strong>
                <span className="block text-xs text-gray-300">{day(time)}</span>
              </output>
              <input
                type="range"
                aria-label="Time of night"
                aria-valuetext={clock(time)}
                min={from}
                max={to}
                step={300_000}
                value={Math.max(from, Math.min(to, time))}
                onChange={(e) => setChosen(Number(e.target.value))}
                className="h-11 min-w-0 flex-1 accent-purple-400"
              />
              <button type="button" onClick={() => setChosen(Date.now())} className={button}>
                Now
              </button>
            </div>
            <p role="status" className="text-xs text-gray-300">
              {message || (guessed ? `Showing ${location.name}, guessed from your time zone. Choose your city for exact times.` : '')}
            </p>
          </div>
        </SkyView>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 text-white sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold sm:text-3xl">
          {location.slug === 'here' ? 'What you can see tonight' : `What you can see from ${location.name} tonight`}
        </h2>
        <p className="mt-2 text-gray-300">
          {night.sunset && night.sunrise
            ? `Night of ${day(night.sunset)}. Sunset ${clock(night.sunset)}, sunrise ${clock(night.sunrise)}. ${night.darkFrom && night.darkTo ? `Fully dark from ${clock(night.darkFrom)} to ${clock(night.darkTo)}.` : 'It does not get fully dark.'} Times are local.`
            : bodyHorizontal('sun', (night.start + night.end) / 2, place).alt > -0.833
              ? 'The Sun does not set here today.'
              : 'The Sun does not rise here today.'}
        </p>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <li className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <h3 className="text-lg font-semibold">
              Moon: {moonPhaseName(moon.elongation).toLowerCase()}, {Math.round(moon.illuminated * 100)}% lit
            </h3>
            <p className="mt-1 text-sm text-gray-300">
              {moonSighting.rise ? `Rises ${clock(moonSighting.rise)}. ` : ''}
              {moonSighting.set ? `Sets ${clock(moonSighting.set)}. ` : ''}
              {moon.illuminated > 0.7 ? 'Its light hides faint stars.' : moon.illuminated < 0.3 ? 'Good for seeing faint stars.' : ''}
            </p>
            {moonSighting.best && (
              <button type="button" onClick={() => show('moon', moonSighting.best)} className="mt-3 min-h-11 text-sm font-semibold text-purple-300 hover:text-purple-200">
                Show in the sky
              </button>
            )}
          </li>
          {visible.map((s) => (
            <li key={s.body} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <h3 className="text-lg font-semibold">{planetName(s.body)}</h3>
              <p className="mt-1 text-sm text-gray-300">
                Visible {clock(s.from)} to {clock(s.to)}. Best at {clock(s.best)}: look {compass(s.az)}, {height(s.alt)}.
              </p>
              <p className="mt-1 text-sm text-gray-400">{HOW[s.body]}</p>
              <button type="button" onClick={() => show(s.body, s.best)} className="mt-3 min-h-11 text-sm font-semibold text-purple-300 hover:text-purple-200">
                Show in the sky
              </button>
            </li>
          ))}
        </ul>
        {night.sightings.some((s) => !s.visible && s.body !== 'moon') && (
          <p className="mt-4 text-sm text-gray-400">
            Not visible tonight (too close to the Sun, too low, or below the horizon while it is dark):{' '}
            {night.sightings
              .filter((s) => !s.visible && s.body !== 'moon')
              .map((s) => planetName(s.body))
              .join(', ')}
            .
          </p>
        )}

        <div className="mt-12 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-2xl font-bold sm:text-3xl">Coming up</h2>
          <Link href="/calendar" className="text-sm font-semibold text-purple-300 hover:text-purple-200">
            Full calendar →
          </Link>
        </div>
        <ul className="mt-4 divide-y divide-white/10">
          {upcoming.map((event) => (
            <li key={`${event.time}${event.title}`} className="grid gap-1 py-4 sm:grid-cols-[140px_1fr]">
              <time dateTime={new Date(event.time).toISOString()} className="text-sm font-medium text-purple-200">
                {day(event.time)}
              </time>
              <div>
                <p className="font-semibold">
                  {event.href ? (
                    <Link href={event.href} className="underline-offset-4 hover:underline">
                      {event.title}
                    </Link>
                  ) : (
                    event.title
                  )}
                </p>
                <p className="text-sm text-gray-300">{event.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
