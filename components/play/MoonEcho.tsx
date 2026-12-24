'use client'

import { useEffect, useState } from 'react'
import { stamp } from '@/lib/play/passport'
import { distanceFromEcho, EARTH_MOON_LIGHT_S, MOON_KM, scoreEcho } from '@/lib/play/echo'

export default function MoonEcho({ lang }: { lang: 'en' | 'ar' }) {
  const [sent, setSent] = useState<number | null>(null)
  const [heard, setHeard] = useState<number | null>(null)
  const [guess, setGuess] = useState(300_000)
  const [stars, setStars] = useState<number | null>(null)
  const [best, setBest] = useState(0)
  useEffect(() => {
    try {
      setBest(Number(localStorage.getItem('halfspace_echo') ?? 0) || 0)
    } catch {
      /* ignore */
    }
  }, [])
  const ping = () => {
    const start = performance.now()
    setSent(start)
    setHeard(null)
    setStars(null)
    window.setTimeout(() => setHeard(performance.now()), EARTH_MOON_LIGHT_S * 1000)
  }
  const measured = sent && heard ? (heard - sent) / 1000 : null
  return (
    <div>
      <p className="text-gray-300">
        {lang === 'ar'
          ? 'أرسل نبضة راديو إلى القمر وانتظر صداها. الضوء يقطع نحو 300 ألف كيلومتر في الثانية، فالمسافة هي نصف زمن الذهاب والإياب.'
          : 'Send a radio ping to the Moon and wait for the echo. Light covers about 300,000 km each second, so the distance is half the round-trip time.'}
      </p>
      <button className="mt-4 rounded-lg bg-purple-600 px-4 py-2" onClick={ping}>{lang === 'ar' ? 'أرسل النبضة' : 'Send the ping'}</button>
      <p className="mt-4 text-lg text-white" role="status">
        {!sent ? (lang === 'ar' ? 'جاهز' : 'Ready') : !heard ? (lang === 'ar' ? 'في الطريق…' : 'On its way…') : `${lang === 'ar' ? 'عاد الصدى بعد' : 'Echo returned after'} ${measured!.toFixed(2)} s`}
      </p>
      {measured && (
        <div className="mt-4">
          <label className="text-sm">{lang === 'ar' ? 'تخمينك للمسافة، كم' : 'Your distance, km'}: {guess.toLocaleString()}
            <input className="mt-1 w-full" type="range" min={200000} max={450000} step={1000} value={guess} onChange={(e) => setGuess(Number(e.target.value))} />
          </label>
          <button className="mt-3 rounded-lg border border-white/15 px-3 py-2" onClick={() => {
            const fromTime = distanceFromEcho(measured)
            const n = scoreEcho(guess, fromTime)
            setStars(n)
            if (n > best) {
              setBest(n)
              try { localStorage.setItem('halfspace_echo', String(n)) } catch { /* ignore */ }
            }
            if (n >= 2) stamp('echo', `${Math.round(guess)} km`)
          }}>{lang === 'ar' ? 'تحقق' : 'Check'}</button>
        </div>
      )}
      {best > 0 && <p className="mt-2 text-sm text-gray-400">{lang === 'ar' ? 'أفضل نتيجة' : 'Best so far'}: {'★'.repeat(best)}{'☆'.repeat(3 - best)}</p>}
      {stars !== null && (
        <p className="mt-3">{'★'.repeat(stars)}{'☆'.repeat(3 - stars)} · {lang === 'ar' ? 'المسافة المتوسطة الحقيقية نحو' : 'The real average distance is about'} {MOON_KM.toLocaleString()} km. {lang === 'ar' ? 'قياسك من الزمن' : 'Your clock gives'} {Math.round(distanceFromEcho(measured!)).toLocaleString()} km.</p>
      )}
      <p className="mt-4 text-sm text-gray-400">
        {lang === 'ar'
          ? 'في الحقيقة يتغير بعد القمر بين نحو 363 ألف و405 آلاف كيلومتر. هذه التجربة تستخدم المتوسط وتفترض أن ساعتك دقيقة.'
          : 'In reality the Moon’s distance changes between about 363,000 and 405,000 km. This lab uses the average and treats your clock as exact.'}
      </p>
    </div>
  )
}
