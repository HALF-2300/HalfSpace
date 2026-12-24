'use client'

import { useEffect, useState } from 'react'
import { CITIES, findCity, guessCity, type Location } from '@/lib/sky/cities'

const SAVED_KEY = 'halfspace_sky_city'

export function useSkyPlace() {
  const [location, setLocation] = useState<Location | null>(null)
  const [guessed, setGuessed] = useState(false)
  const [now, setNow] = useState(0)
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
    const timer = setInterval(() => setNow(Date.now()), 30_000)
    return () => clearInterval(timer)
  }, [])

  const choose = (next: Location) => {
    setLocation(next)
    setGuessed(false)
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

  const useMyLocation = (copy: { noGeo: string; finding: string; noPlace: string; here: string }) => {
    if (!navigator.geolocation) return setMessage(copy.noGeo)
    setMessage(copy.finding)
    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        choose({
          slug: 'here',
          name: copy.here,
          country: '',
          zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          lat: Math.round(coords.latitude * 100) / 100,
          lon: Math.round(coords.longitude * 100) / 100,
        }),
      () => setMessage(copy.noPlace),
      { maximumAge: 3_600_000, timeout: 15_000 },
    )
  }

  return { location, guessed, now, message, choose, useMyLocation, cities: CITIES }
}
