'use client'

import { useEffect, useRef, useState } from 'react'
import { ages, birthMoon, fullMoonBirthdays, parseBirthDate, phaseName, weights, type Lang } from '@/lib/tools/personal'

const T = {
  en: {
    birth: 'Your date of birth', invalid: 'Enter a real date between 1900 and today.', private: 'Your date stays on this page. It is not sent or saved.', years: 'years old', next: (n: number, d: string) => `You turn ${n} on ${d}`,
    weight: 'Your weight on Earth', badWeight: 'Enter a weight between 1 and 1,000.', jump: (cm: string) => `A 45 cm jump becomes ${cm}`, share: 'Share', copied: 'Copied',
    moonOn: 'The Moon on', lit: 'lit', away: 'km away', save: 'Save the picture', full: 'Your next full Moon birthdays', none: 'None of your next 80 birthdays falls on a full Moon. That is rare!',
    ageShare: (a: string) => `I’m ${a}. How old are you on other planets?`, weightShare: (a: string) => `My weight: ${a}. What’s yours?`, moonShare: (p: string, l: number) => `The Moon when I was born: ${p.toLowerCase()}, ${l}% lit. What was yours?`,
  },
  ar: {
    birth: 'تاريخ ميلادك', invalid: 'أدخل تاريخًا صحيحًا بين عام 1900 واليوم.', private: 'يبقى تاريخك في هذه الصفحة، ولا يُرسل ولا يُحفظ.', years: 'سنة', next: (n: number, d: string) => `تتم ${n} في ${d}`,
    weight: 'وزنك على الأرض', badWeight: 'أدخل وزنًا بين 1 و1,000.', jump: (cm: string) => `قفزة 45 سم تصبح ${cm}`, share: 'مشاركة', copied: 'تم النسخ',
    moonOn: 'القمر يوم', lit: 'مضاء', away: 'كم عن الأرض', save: 'احفظ الصورة', full: 'أعياد ميلادك القادمة مع البدر', none: 'لا يوافق أي من أعياد ميلادك الثمانين القادمة بدرًا. هذا نادر!',
    ageShare: (a: string) => `عمري ${a}. كم عمرك على الكواكب الأخرى؟`, weightShare: (a: string) => `وزني ${a}. وأنت؟`, moonShare: (p: string, l: number) => `القمر يوم ولادتي: ${p}، مضاء بنسبة ${l}%. وكيف كان يوم ولادتك؟`,
  },
}
const START = '2000-01-01'
const field = 'mt-1 block h-14 w-full rounded-xl border border-white/25 bg-black/40 px-4 text-xl text-white [color-scheme:dark] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300'
const button = 'min-h-11 rounded-xl border border-white/25 px-5 font-semibold text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white'
const dateText = (t: number, lang: Lang) => new Intl.DateTimeFormat(lang === 'ar' ? 'ar-u-nu-latn-ca-gregory' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(t)
/** Rounded down, so that nobody is shown an age they have not reached. */
const years = (n: number) => (Math.floor(n * 10) / 10).toLocaleString('en-US')
const short = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: n < 1 ? 2 : n < 100 ? 1 : 0 })

function Share({ text, lang }: { text: string; lang: Lang }) {
  const [copied, setCopied] = useState(false)
  const share = async () => {
    const full = `${text}\n${window.location.origin}${window.location.pathname}`
    try {
      if (navigator.share && /android|iphone|ipad/i.test(navigator.userAgent)) await navigator.share({ text: full })
      else {
        await navigator.clipboard.writeText(full)
        setCopied(true)
        setTimeout(() => setCopied(false), 3000)
      }
    } catch {
      // Closed.
    }
  }
  return <button type="button" onClick={share} className={button}><span role="status">{copied ? T[lang].copied : T[lang].share}</span></button>
}

const Ball = ({ color, ring }: { color: string; ring?: boolean }) => (
  <span aria-hidden="true" className="relative inline-block h-12 w-12 shrink-0 rounded-full" style={{ background: `radial-gradient(circle at 32% 30%, #fff, ${color} 32%, #0a0a20 100%)` }}>
    {ring && <span className="absolute left-1/2 top-1/2 h-4 w-[76px] -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-[50%] border-[3px] border-[#f0d79a]/70" />}
  </span>
)

/** The date field starts empty on the server: "today" is only known in the visitor's browser. */
function useBirthDate() {
  const [text, setText] = useState(START)
  const [now, setNow] = useState(0)
  useEffect(() => setNow(Date.now()), [])
  return { text, setText, now, birth: now ? parseBirthDate(text, now) : null }
}

function BirthField({ lang, text, setText, bad }: { lang: Lang; text: string; setText: (text: string) => void; bad: boolean }) {
  return (
    <div className="max-w-sm">
      <label className="text-gray-200">{T[lang].birth}
        <input type="date" min="1900-01-01" value={text} aria-invalid={bad} onChange={(e) => setText(e.target.value)} className={field} />
      </label>
      <p role={bad ? 'alert' : undefined} className={`mt-2 text-sm ${bad ? 'text-amber-200' : 'text-gray-400'}`}>{bad ? T[lang].invalid : T[lang].private}</p>
    </div>
  )
}

export function AgeTool({ lang }: { lang: Lang }) {
  const t = T[lang]
  const { text, setText, now, birth } = useBirthDate()
  const list = birth === null ? [] : ages(birth, now)
  const say = (id: string) => {
    const found = list.find((a) => a.world.id === id)!
    return lang === 'ar' ? `${years(found.age)} على ${found.world.name.ar}` : `${years(found.age)} on ${found.world.name.en}`
  }
  return (
    <div>
      <BirthField lang={lang} text={text} setText={setText} bad={!!now && birth === null} />
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map(({ world, age, next, nextAge }) => (
          <li key={world.id} className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
            <Ball color={world.color} ring={world.id === 'saturn'} />
            <div>
              <h3 className="text-sm text-gray-300">{world.name[lang]}</h3>
              <p className="text-2xl font-bold text-white">{years(age)} <span className="text-base font-medium">{t.years}</span></p>
              <p className="text-sm text-purple-200">{t.next(nextAge, dateText(next, lang))}</p>
            </div>
          </li>
        ))}
      </ul>
      {list.length > 0 && <div className="mt-5"><Share lang={lang} text={t.ageShare([say('mercury'), say('mars')].join(lang === 'ar' ? ' و' : ' and '))} /></div>}
    </div>
  )
}

export function WeightTool({ lang }: { lang: Lang }) {
  const t = T[lang]
  const [text, setText] = useState('70')
  const [unit, setUnit] = useState<'kg' | 'lb'>('kg')
  const value = Number(text)
  const good = text.trim() !== '' && value >= 1 && value <= 1000
  const units = unit === 'lb' ? (lang === 'ar' ? 'رطل' : 'lb') : lang === 'ar' ? 'كغ' : 'kg'
  const list = good ? weights(value) : []
  const say = (id: string) => `${short(list.find((w) => w.world.id === id)!.weight)} ${units}`
  return (
    <div>
      <div className="flex max-w-sm items-end gap-3">
        <label className="min-w-0 flex-1 text-gray-200">{t.weight}
          <input inputMode="decimal" value={text} maxLength={7} aria-invalid={!good} onChange={(e) => setText(e.target.value)} className={field} />
        </label>
        <div role="group" aria-label="kg / lb" className="flex">
          {(['kg', 'lb'] as const).map((u) => (
            <button key={u} type="button" aria-pressed={unit === u} onClick={() => setUnit(u)} className={`h-14 w-14 border border-white/25 font-semibold first:rounded-s-xl last:rounded-e-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${unit === u ? 'bg-purple-600 text-white' : 'text-gray-300 hover:bg-white/10'}`}>
              {lang === 'ar' ? (u === 'kg' ? 'كغ' : 'رطل') : u}
            </button>
          ))}
        </div>
      </div>
      {!good && <p role="alert" className="mt-2 text-sm text-amber-200">{t.badWeight}</p>}
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map(({ world, weight, jumpCm }) => (
          <li key={world.id} className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
            <Ball color={world.color} ring={world.id === 'saturn'} />
            <div>
              <h3 className="text-sm text-gray-300">{world.name[lang]}</h3>
              <p className="text-2xl font-bold text-white">{short(weight)} <span className="text-base font-medium">{units}</span></p>
              {world.id !== 'earth' && <p className="text-sm text-purple-200">{t.jump(jumpCm >= 100 ? `${short(jumpCm / 100)} ${lang === 'ar' ? 'م' : 'm'}` : `${Math.round(jumpCm)} ${lang === 'ar' ? 'سم' : 'cm'}`)}</p>}
            </div>
          </li>
        ))}
      </ul>
      {good && (
        <div className="mt-5">
          <Share lang={lang} text={t.weightShare(lang === 'ar' ? `${say('moon')} على القمر و${say('jupiter')} على المشتري` : `${say('moon')} on the Moon, ${say('jupiter')} on Jupiter`)} />
        </div>
      )}
    </div>
  )
}

/** Shades the near side of the Moon for a phase. The Sun's direction comes from the Moon's elongation. */
function drawMoon(canvas: HTMLCanvasElement, image: HTMLImageElement, elongation: number) {
  const size = image.naturalWidth
  canvas.width = canvas.height = size
  const c = canvas.getContext('2d', { willReadFrequently: true })
  if (!c) return
  c.drawImage(image, 0, 0)
  const pixels = c.getImageData(0, 0, size, size)
  const angle = (elongation * Math.PI) / 180
  // In the Moon's frame, x to the right (its east, sunlit while waxing) and z towards Earth.
  const [sx, sz] = [Math.sin(angle), -Math.cos(angle)]
  for (let j = 0; j < size; j++) {
    for (let i = 0; i < size; i++) {
      const [x, y] = [((i + 0.5) / size) * 2 - 1, ((j + 0.5) / size) * 2 - 1]
      const r2 = x * x + y * y
      const at = (j * size + i) * 4
      if (r2 >= 1) {
        pixels.data[at + 3] = 0
        continue
      }
      const sun = x * sx + Math.sqrt(1 - r2) * sz
      // Sunlight with a soft edge, plus a little earthshine so that the dark part can just be seen.
      const light = 0.045 + 2.1 * Math.min(1, Math.max(0, sun * 3.2)) ** 0.7
      const edge = Math.min(1, (1 - Math.sqrt(r2)) * size * 0.5)
      for (let k = 0; k < 3; k++) pixels.data[at + k] = Math.min(255, pixels.data[at + k] * light)
      pixels.data[at + 3] = 255 * edge
    }
  }
  c.putImageData(pixels, 0, 0)
}

export function BirthMoonTool({ lang }: { lang: Lang }) {
  const t = T[lang]
  const { text, setText, now, birth } = useBirthDate()
  const canvas = useRef<HTMLCanvasElement>(null)
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  useEffect(() => {
    const picture = new Image()
    picture.onload = () => setImage(picture)
    picture.src = '/images/moon-near-side.jpg'
  }, [])
  const moon = birth === null ? null : birthMoon(birth)
  const elongation = moon?.elongation
  useEffect(() => {
    if (canvas.current && image && elongation !== undefined) drawMoon(canvas.current, image, elongation)
  }, [image, elongation])

  const phase = moon ? phaseName(moon.elongation, lang) : ''
  const lit = moon ? Math.round(moon.illuminated * 100) : 0
  const birthdays = birth === null ? [] : fullMoonBirthdays(birth, now)

  const save = () => {
    if (!canvas.current || !moon || birth === null) return
    const card = document.createElement('canvas')
    card.width = card.height = 1080
    const c = card.getContext('2d')
    if (!c) return
    const sky = c.createRadialGradient(540, 430, 100, 540, 540, 800)
    sky.addColorStop(0, '#1d1746')
    sky.addColorStop(1, '#04051a')
    c.fillStyle = sky
    c.fillRect(0, 0, 1080, 1080)
    for (let i = 0; i < 170; i++) {
      c.fillStyle = `rgba(225, 230, 255, ${0.2 + ((i * 37) % 60) / 100})`
      c.fillRect((i * 397) % 1080, (i * 613) % 1080, 1 + (i % 3), 1 + (i % 3))
    }
    c.drawImage(canvas.current, 220, 110, 640, 640)
    c.textAlign = 'center'
    c.direction = lang === 'ar' ? 'rtl' : 'ltr'
    c.fillStyle = '#fff'
    c.font = '700 66px system-ui, sans-serif'
    c.fillText(phase, 540, 862)
    c.font = '400 38px system-ui, sans-serif'
    c.fillStyle = '#d8d2ff'
    c.fillText(`${dateText(birth, lang)} · ${lit}% ${t.lit}`, 540, 924)
    c.font = '600 32px system-ui, sans-serif'
    c.fillStyle = '#a99bff'
    c.direction = 'ltr'
    c.fillText('HalfSPACE · halfspeace.space', 540, 1020)
    card.toBlob((blob) => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'my-birthday-moon.png'
      link.click()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    }, 'image/png')
  }

  return (
    <div className="grid gap-8 md:grid-cols-2 md:items-center">
      <div className="order-2 md:order-1">
        <BirthField lang={lang} text={text} setText={setText} bad={!!now && birth === null} />
        {moon && birth !== null && (
          <>
            <p className="mt-7 text-gray-300">{t.moonOn} {dateText(birth, lang)}</p>
            <p aria-live="polite" className="text-4xl font-bold text-white">{phase}</p>
            <p className="mt-1 text-lg text-purple-200">{lit}% {t.lit} · {(Math.round(moon.km / 100) * 100).toLocaleString('en-US')} {t.away}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" onClick={save} className="min-h-11 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 font-bold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white">{t.save}</button>
              <Share lang={lang} text={t.moonShare(phase, lit)} />
            </div>
            <h3 className="mt-8 font-semibold text-white">{t.full}</h3>
            <p className="mt-1 text-gray-200">{birthdays.length ? birthdays.map((d) => dateText(d, lang)).join(lang === 'ar' ? '، ' : ', ') : t.none}</p>
          </>
        )}
      </div>
      <div className="order-1 flex aspect-square items-center justify-center rounded-3xl bg-[radial-gradient(circle,#1d1746,#04051a_75%)] p-[9%] md:order-2">
        <canvas ref={canvas} role="img" aria-label={moon ? `${phase}, ${lit}% ${t.lit}` : undefined} className="h-full w-full" />
      </div>
    </div>
  )
}
