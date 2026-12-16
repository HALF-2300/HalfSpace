'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { Locale } from '@/data/sitemap'
import styles from './Opening.module.css'

/**
 * The site's opening: a launch from the edge of the observable universe down to Earth, then the home
 * page. It launches by itself, can be skipped at any moment, and plays at most once a day. Visitors
 * who prefer reduced motion never get it, and without JavaScript the home page simply shows.
 */
const SEEN_KEY = 'halfspace_opening_seen'
/** Dispatched on window by the home page's replay button. */
export const REPLAY_EVENT = 'halfspace:replay-opening'

const AUTO_LAUNCH_MS = 3500
const FLIGHT_MS = 7600
const FADE_MS = 700

// Runs while the page is still being parsed, so the home page never flashes before the opening.
const DECIDE = `try{if(+localStorage.getItem('${SEEN_KEY}')<Date.now()-864e5&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&self===top&&!location.hash)document.documentElement.setAttribute('data-opening','')}catch(e){}`

const STOPS = {
  en: [
    { image: 'observable-universe', name: 'The observable universe', scale: '93 billion light-years' },
    { image: 'cosmic-web', name: 'The cosmic web', scale: '2 billion light-years' },
    { image: 'milky-way', name: 'The Milky Way', scale: '100,000 light-years' },
    { image: 'saturn', name: 'The planets', scale: 'Light-hours away' },
    { image: 'earth', name: 'Home', scale: '12,756 km' },
  ],
  ar: [
    { image: 'observable-universe', name: 'الكون المرئي', scale: '93 مليار سنة ضوئية' },
    { image: 'cosmic-web', name: 'الشبكة الكونية', scale: '2 مليار سنة ضوئية' },
    { image: 'milky-way', name: 'درب التبانة', scale: '100,000 سنة ضوئية' },
    { image: 'saturn', name: 'الكواكب', scale: 'على بُعد ساعات ضوئية' },
    { image: 'earth', name: 'الوطن', scale: '12,756 كم' },
  ],
}

const COPY = {
  en: { label: 'Opening', tagline: 'Journey through the cosmos', launch: 'Launch into space', skip: 'Skip' },
  ar: { label: 'الافتتاحية', tagline: 'رحلة عبر الكون', launch: 'انطلق إلى الفضاء', skip: 'تخطٍّ' },
}

type Phase = 'ready' | 'flying' | 'leaving' | 'done'
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export default function Opening({ locale }: { locale: Locale }) {
  const [phase, setPhase] = useState<Phase>('ready')
  const [run, setRun] = useState(0)
  const wanted = useRef<boolean | null>(null)
  const launchButton = useRef<HTMLButtonElement>(null)
  const t = locale === 'ar' ? COPY.ar : COPY.en
  const stops = locale === 'ar' ? STOPS.ar : STOPS.en

  // The script above has decided on a full page load; after moving within the site it hasn't run.
  useBrowserLayoutEffect(() => {
    const html = document.documentElement
    // Decided once: React's development mode runs this twice, with the cleanup below in between.
    wanted.current ??= html.hasAttribute('data-opening')
    if (wanted.current) html.setAttribute('data-opening', '')
    else setPhase('done')
    const replay = () => {
      window.scrollTo(0, 0)
      html.setAttribute('data-opening', '')
      setRun((n) => n + 1)
      setPhase('ready')
    }
    window.addEventListener(REPLAY_EVENT, replay)
    return () => {
      window.removeEventListener(REPLAY_EVENT, replay)
      html.removeAttribute('data-opening')
    }
  }, [])

  const launch = useCallback(() => setPhase((p) => (p === 'ready' ? 'flying' : p)), [])
  const leave = useCallback(() => setPhase((p) => (p === 'done' ? p : 'leaving')), [])

  useEffect(() => {
    if (phase === 'done') return
    if (phase === 'ready') launchButton.current?.focus({ preventScroll: true })
    if (phase === 'leaving') {
      try {
        localStorage.setItem(SEEN_KEY, String(Date.now()))
        // This replaces the older step-by-step intro, so don't show that one on the next page.
        localStorage.setItem('halfspace_onboarding_complete', 'true')
      } catch {
        // Without storage it plays again next time.
      }
    }
    const [wait, next] =
      phase === 'ready' ? [AUTO_LAUNCH_MS, launch] : phase === 'flying' ? [FLIGHT_MS, leave] : [FADE_MS, () => setPhase('done')]
    const timer = setTimeout(next, wait)
    return () => clearTimeout(timer)
  }, [phase, run, launch, leave])

  useEffect(() => {
    if (phase === 'done') document.documentElement.removeAttribute('data-opening')
  }, [phase])

  // J has always launched the intro; Escape, or scrolling, skips it.
  useEffect(() => {
    if (phase === 'done') return
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'j') launch()
      else if (event.key === 'Escape') leave()
      else return
      event.preventDefault()
      event.stopImmediatePropagation()
    }
    window.addEventListener('keydown', onKey, true)
    window.addEventListener('wheel', leave, { passive: true, once: true })
    return () => {
      window.removeEventListener('keydown', onKey, true)
      window.removeEventListener('wheel', leave)
    }
  }, [phase, launch, leave])

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: DECIDE }} />
      {phase !== 'done' && (
        <div className={`${styles.opening} ${phase === 'ready' ? '' : styles.flying} ${phase === 'leaving' ? styles.leaving : ''}`} role="dialog" aria-label={t.label}>
          <Warp fast={phase !== 'ready'} />
          <div className={styles.journey} aria-hidden="true">
            {stops.map((stop, i) => (
              <div key={`${run}-${stop.image}`} className={i === stops.length - 1 ? `${styles.stop} ${styles.last}` : styles.stop} style={{ animationDelay: `${i * 1.35}s` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/explorer/${stop.image}.jpg`} alt="" loading="lazy" />
              </div>
            ))}
            {stops.map((stop, i) => (
              <p key={`${run}-${stop.name}`} className={styles.caption} style={{ animationDelay: `${i * 1.35 + 0.65}s` }}>
                <strong>{stop.name}</strong>
                <span>{stop.scale}</span>
              </p>
            ))}
          </div>
          <div className={styles.title}>
            <p className={styles.name}>HalfSPACE</p>
            <p className={styles.tagline}>{t.tagline}</p>
            <button ref={launchButton} type="button" className={styles.launch} onClick={launch} tabIndex={phase === 'ready' ? 0 : -1}>
              <span aria-hidden="true">🚀</span> {t.launch}
            </button>
          </div>
          <button type="button" className={styles.skip} onClick={leave}>
            {t.skip}
          </button>
        </div>
      )}
    </>
  )
}

/** Stars streaming past: a slow drift before the launch, streaks during it. */
function Warp({ fast }: { fast: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const target = useRef(0)
  target.current = fast ? 1 : 0.04

  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext('2d')
    if (!element || !context) return
    const stars = Array.from({ length: 420 }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() }))
    let speed = 0.04
    let request = 0
    let before = performance.now()
    const draw = (now: number) => {
      const step = Math.min(50, now - before) / 1000
      before = now
      speed += (target.current - speed) * Math.min(1, step * 1.6)
      const ratio = Math.min(1.5, window.devicePixelRatio || 1)
      const width = Math.round(element.clientWidth * ratio)
      const height = Math.round(element.clientHeight * ratio)
      if (element.width !== width || element.height !== height) {
        element.width = width
        element.height = height
      }
      context.clearRect(0, 0, width, height)
      const size = Math.max(width, height) * 0.5
      context.lineCap = 'round'
      for (const star of stars) {
        star.z -= step * speed * 0.75
        if (star.z <= 0.02) {
          star.x = Math.random() * 2 - 1
          star.y = Math.random() * 2 - 1
          star.z = 1
        }
        const tail = star.z + speed * 0.045
        const x = width / 2 + (star.x / star.z) * size
        const y = height / 2 + (star.y / star.z) * size
        if (x < 0 || x > width || y < 0 || y > height) continue
        context.strokeStyle = `rgba(214, 222, 255, ${Math.min(1, (1 - star.z) * 1.2)})`
        context.lineWidth = Math.max(0.6, (1 - star.z) * 2.2 * ratio)
        context.beginPath()
        context.moveTo(width / 2 + (star.x / tail) * size, height / 2 + (star.y / tail) * size)
        context.lineTo(x + 0.1, y)
        context.stroke()
      }
      request = requestAnimationFrame(draw)
    }
    request = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(request)
  }, [])

  return <canvas ref={canvas} className={styles.warp} aria-hidden="true" />
}
