'use client'

import { useEffect, useMemo, useState } from 'react'
import { stamp } from '@/lib/play/passport'
import { distanceMly, ELEMENTS, type ElementId, gradient, judge, LEVELS, observed, position, shifted, type Verdict, velocityKmS, VISIBLE, Z_MAX, Z_MIN, Z_STEP } from '@/lib/play/spectrum'

type L = 'en' | 'ar'
const KEY = 'halfspace_spectrum'

const NAMES: Record<string, Record<L, string>> = {
  vega: { en: 'A white star like Vega', ar: 'نجم أبيض مثل النسر الواقع' },
  blue: { en: 'A hot blue star, like those in Orion’s Belt', ar: 'نجم أزرق حار، مثل نجوم حزام الجبار' },
  sun: { en: 'A yellow star like the Sun', ar: 'نجم أصفر مثل الشمس' },
  coma: { en: 'A galaxy in the Coma Cluster', ar: 'مجرة في عنقود الهلبة' },
  far: { en: 'A more distant galaxy', ar: 'مجرة أبعد' },
}

const AFTER: Record<string, Record<L, string>> = {
  vega: {
    en: 'White stars near 10,000 kelvin show hydrogen lines more strongly than any other kind of star. This set of four is called the Balmer series.',
    ar: 'النجوم البيضاء التي حرارتها قرب 10 آلاف كلفن تُظهر خطوط الهيدروجين أقوى من أي نوع آخر من النجوم. وتُسمى هذه المجموعة الرباعية سلسلة بالمر.',
  },
  blue: {
    en: 'Only stars hotter than about 10,000 kelvin show helium lines. Look at the helium line at 587.6 nm, right beside sodium’s pair at 589. In 1868 that yellow line was seen in the Sun’s outer layers during an eclipse. It matched no known element, so helium was found in the Sun before it was found on Earth.',
    ar: 'النجوم الأحرّ من نحو 10 آلاف كلفن وحدها تُظهر خطوط الهيليوم. انظر إلى خط الهيليوم عند 587.6 نانومتر، بجوار خطَّي الصوديوم عند 589. في عام 1868 شوهد ذلك الخط الأصفر في الطبقات الخارجية للشمس أثناء كسوف. ولم يوافق أي عنصر معروف، فاكتُشف الهيليوم في الشمس قبل أن يُعثر عليه على الأرض.',
  },
  sun: {
    en: 'These are some of the dark lines Joseph von Fraunhofer mapped in sunlight in 1814. Calcium, sodium, magnesium and iron show strongly, yet together they are a tiny share of the Sun. About 73 percent of its mass is hydrogen and about 25 percent is helium. Helium leaves no dark lines here because the Sun’s surface is too cool to excite it.',
    ar: 'هذه بعض الخطوط الداكنة التي رسمها يوزف فون فراونهوفر في ضوء الشمس عام 1814. يظهر الكالسيوم والصوديوم والمغنيسيوم والحديد بقوة، لكنها معًا حصة ضئيلة من الشمس. فنحو 73 بالمئة من كتلتها هيدروجين ونحو 25 بالمئة هيليوم. والهيليوم لا يترك هنا خطوطًا داكنة لأن سطح الشمس أبرد من أن يثيره.',
  },
  coma: {
    en: 'The light left this galaxy when its lines were where the laboratory puts them. Space has stretched since then, and the light with it.',
    ar: 'غادر الضوء هذه المجرة وخطوطه في مواضعها المخبرية. ومنذ ذلك الحين تمدد الفضاء وتمدد الضوء معه.',
  },
  far: {
    en: 'The farther a galaxy is, the faster it moves away. Edwin Hubble showed this in 1929, and it is the main evidence that the universe is expanding.',
    ar: 'كلما كانت المجرة أبعد، ابتعدت أسرع. بيّن إدوين هابل ذلك عام 1929، وهو الدليل الرئيسي على أن الكون يتمدد.',
  },
}

const T = {
  en: {
    how: 'Every element absorbs light at its own fixed colours. Switch elements on until every dark line has a coloured mark under it, and no mark is left without a line. For a galaxy, slide the whole pattern toward red until it fits.',
    target: 'Target', spectrum: 'Light from the target, split into colours', marks: 'Your marks', none: 'Switch on an element to see where its lines fall.',
    elements: 'Elements', shift: 'Shift of the pattern', red: 'toward red', blue: 'toward blue', noShift: 'no shift',
    check: 'Check', next: 'Next target', again: 'Clear and try again', dark: 'Dark lines at', lab: 'Laboratory lines', nm: 'nm',
    missing: 'Some dark lines have no mark under them yet.', extra: 'One of your elements puts marks where there is no dark line.', off: 'The pattern is not lined up yet. Move the shift.',
    right: 'Every line is explained.', best: 'Best', done: 'All five targets read. The stamp is in your passport.',
    speed: (z: string, v: string, d: string) => `Every line sits ${z} percent farther toward red. The galaxy is moving away at about ${v} km/s. Hubble’s law puts it about ${d} million light-years away.`,
    note: 'Simplified. A real spectrum holds thousands of lines, and their strengths depend on temperature as well as on what is there. The speed uses redshift × the speed of light, which is good only for small shifts. The distance uses 70 km/s per megaparsec; measured values run from about 67 to 73.',
  },
  ar: {
    how: 'كل عنصر يمتص الضوء عند ألوان ثابتة خاصة به. شغّل العناصر حتى يصير تحت كل خط داكن علامة ملوّنة، ولا تبقى علامة بلا خط. وللمجرة، حرّك النمط كله نحو الأحمر حتى ينطبق.',
    target: 'الهدف', spectrum: 'ضوء الهدف، مفرَّقًا إلى ألوانه', marks: 'علاماتك', none: 'شغّل عنصرًا لترى أين تقع خطوطه.',
    elements: 'العناصر', shift: 'إزاحة النمط', red: 'نحو الأحمر', blue: 'نحو الأزرق', noShift: 'بلا إزاحة',
    check: 'تحقق', next: 'الهدف التالي', again: 'امسح وحاول من جديد', dark: 'الخطوط الداكنة عند', lab: 'الخطوط المخبرية', nm: 'نانومتر',
    missing: 'بعض الخطوط الداكنة ليس تحتها علامة بعد.', extra: 'أحد عناصرك يضع علامات حيث لا يوجد خط داكن.', off: 'النمط لم ينطبق بعد. حرّك الإزاحة.',
    right: 'كل الخطوط مفسَّرة.', best: 'الأفضل', done: 'قرأت الأهداف الخمسة كلها. الختم في جوازك.',
    speed: (z: string, v: string, d: string) => `كل خط يقع أبعد نحو الأحمر بنسبة ${z} بالمئة. المجرة تبتعد بنحو ${v} كم/ث. وقانون هابل يضعها على بعد نحو ${d} مليون سنة ضوئية.`,
    note: 'هذا تبسيط. في الطيف الحقيقي آلاف الخطوط، وقوتها تعتمد على الحرارة كما تعتمد على ما هو موجود. والسرعة هنا هي الانزياح الأحمر × سرعة الضوء، وهذا يصح للإزاحات الصغيرة فقط. والمسافة محسوبة بقيمة 70 كم/ث لكل ميغافرسخ، والقيم المقيسة بين نحو 67 و73.',
  },
}

const stars = (n: number) => '★'.repeat(n) + '☆'.repeat(3 - n)
const pct = (nm: number) => `${(100 * position(nm)).toFixed(2)}%`

export default function StarlightDetective({ lang }: { lang: L }) {
  const t = T[lang]
  const [index, setIndex] = useState(0)
  const [chosen, setChosen] = useState<ElementId[]>([])
  const [z, setZ] = useState(0)
  const [verdict, setVerdict] = useState<Verdict | null>(null)
  const [best, setBest] = useState<number[]>(LEVELS.map(() => 0))
  const level = LEVELS[index]
  const dark = useMemo(() => observed(level), [level])
  const strip = useMemo(() => gradient(), [])

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null')
      if (Array.isArray(saved)) setBest(LEVELS.map((_, i) => Math.max(0, Math.min(3, Number(saved[i]) || 0))))
    } catch {
      /* A fresh start is fine. */
    }
  }, [])

  const open = (i: number) => {
    setIndex(i)
    setChosen([])
    setZ(0)
    setVerdict(null)
  }
  const toggle = (id: ElementId) => {
    setVerdict(null)
    setChosen((now) => (now.includes(id) ? now.filter((other) => other !== id) : [...now, id]))
  }
  const check = () => {
    const result = judge(level, chosen, z)
    setVerdict(result)
    if (result.stars > best[index]) {
      const updated = best.map((value, i) => (i === index ? result.stars : value))
      setBest(updated)
      try {
        localStorage.setItem(KEY, JSON.stringify(updated))
      } catch {
        /* The result still shows on this page. */
      }
      const read = updated.filter((value) => value >= 2).length
      if (read) stamp('spectrum', `${read} / ${LEVELS.length}`)
    }
  }

  const number = (value: number, digits = 0) => value.toLocaleString(lang === 'ar' ? 'ar' : 'en', { maximumFractionDigits: digits, minimumFractionDigits: digits })
  const shiftText = Math.abs(z) < Z_STEP / 2 ? t.noShift : `${number(Math.abs(z) * 100, 1)}% ${z > 0 ? t.red : t.blue}`
  const solved = verdict && verdict.stars >= 2
  const allRead = best.every((value) => value >= 2)

  return (
    <div>
      <p className="max-w-3xl text-gray-300">{t.how}</p>

      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label={t.target}>
        {LEVELS.map((item, i) => (
          <button key={item.id} role="tab" aria-selected={i === index} onClick={() => open(i)} className={`rounded-lg border px-3 py-2 text-sm ${i === index ? 'border-purple-300 bg-purple-600/40 text-white' : 'border-white/15 text-gray-300 hover:border-purple-400/60'}`}>
            {number(i + 1)} <span aria-hidden="true" className="text-amber-300">{stars(best[i])}</span>
          </button>
        ))}
      </div>

      <h2 className="mt-6 text-2xl font-bold text-white">{t.target} {number(index + 1)}: {NAMES[level.id][lang]}</h2>

      <div dir="ltr" className="mt-4">
        <p className="mb-1 text-sm text-gray-400" dir={lang === 'ar' ? 'rtl' : 'ltr'}>{t.spectrum}</p>
        <div className="relative h-20 overflow-hidden rounded-lg border border-white/15" style={{ background: strip }} role="img" aria-label={`${t.dark}: ${dark.map((nm) => nm.toFixed(1)).join(', ')} ${t.nm}`}>
          {dark.map((nm, i) => (
            <span key={i} className="absolute top-0 h-full w-[2px] -translate-x-1/2 bg-black/90" style={{ left: pct(nm) }} />
          ))}
        </div>
        <p className="mb-1 mt-3 text-sm text-gray-400" dir={lang === 'ar' ? 'rtl' : 'ltr'}>{t.marks}</p>
        <div className="relative h-12 overflow-hidden rounded-lg border border-white/15 bg-black/60">
          {!chosen.length && <span className="absolute inset-0 flex items-center justify-center px-3 text-center text-sm text-gray-500" dir={lang === 'ar' ? 'rtl' : 'ltr'}>{t.none}</span>}
          {ELEMENTS.filter((element) => chosen.includes(element.id)).flatMap((element) =>
            element.lines.map((nm) => {
              const at = shifted(nm, z)
              return at >= VISIBLE[0] && at <= VISIBLE[1] ? <span key={`${element.id}${nm}`} className="absolute top-0 h-full w-[3px] -translate-x-1/2" style={{ left: pct(at), background: element.color }} /> : null
            }),
          )}
        </div>
        <div className="mt-1 flex justify-between text-xs text-gray-500">
          <span>380 nm</span><span>460</span><span>540</span><span>620</span><span>700 nm</span>
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="text-sm font-semibold text-gray-200">{t.elements}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {ELEMENTS.map((element) => {
            const on = chosen.includes(element.id)
            return (
              <button key={element.id} aria-pressed={on} onClick={() => toggle(element.id)} className={`flex items-center gap-2 rounded-lg border px-3 py-2 ${on ? 'border-white/60 bg-white/15 text-white' : 'border-white/15 text-gray-300 hover:border-purple-400/60'}`}>
                <span aria-hidden="true" className="inline-block h-3 w-3 rounded-full" style={{ background: element.color }} />
                {element[lang]} <span className="text-xs text-gray-400">{element.id}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      <label className="mt-5 block text-sm font-semibold text-gray-200">
        {t.shift}: <span className="font-normal text-white">{shiftText}</span>
        <input dir="ltr" className="mt-2 block w-full" type="range" min={Z_MIN} max={Z_MAX} step={Z_STEP} value={z} onChange={(e) => { setZ(Number(e.target.value)); setVerdict(null) }} />
      </label>

      <div className="mt-5 flex flex-wrap gap-3">
        <button onClick={check} className="rounded-lg bg-purple-600 px-5 py-2 font-semibold text-white hover:bg-purple-500">{t.check}</button>
        <button onClick={() => open(index)} className="rounded-lg border border-white/15 px-4 py-2 text-gray-200 hover:border-purple-400/60">{t.again}</button>
        {solved && index < LEVELS.length - 1 && <button onClick={() => open(index + 1)} className="rounded-lg border border-purple-300/60 px-4 py-2 font-semibold text-purple-100 hover:bg-purple-600/30">{t.next}</button>}
      </div>

      <div className="mt-4 min-h-[3rem]" role="status" aria-live="polite">
        {verdict && (
          <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4">
            <p className="text-lg text-white"><span className="text-amber-300">{stars(verdict.stars)}</span> {verdict.stars === 3 && t.right}</p>
            {verdict.missing.length > 0 && <p className="mt-1 text-gray-300">{t.missing}</p>}
            {verdict.extra.length > 0 && <p className="mt-1 text-gray-300">{t.extra}</p>}
            {!verdict.shiftRight && <p className="mt-1 text-gray-300">{t.off}</p>}
            {solved && level.z > 0 && <p className="mt-3 text-gray-100">{t.speed(number(level.z * 100, 1), number(Math.round(velocityKmS(level.z) / 100) * 100), number(Math.round(distanceMly(level.z) / 10) * 10))}</p>}
            {solved && <p className="mt-3 leading-relaxed text-gray-200">{AFTER[level.id][lang]}</p>}
            {solved && allRead && <p className="mt-3 font-semibold text-purple-200">{t.done}</p>}
          </div>
        )}
      </div>

      <details className="mt-6 rounded-xl border border-white/10 p-4">
        <summary className="cursor-pointer font-semibold text-gray-200">{t.lab}</summary>
        <p className="mt-3 text-sm text-gray-300">{t.dark}: <span dir="ltr">{dark.map((nm) => nm.toFixed(1)).join(' · ')}</span> {t.nm}</p>
        <ul className="mt-3 grid gap-1 text-sm text-gray-300 sm:grid-cols-2">
          {ELEMENTS.map((element) => (
            <li key={element.id}>
              <span className="font-semibold text-white">{element[lang]}</span>: <span dir="ltr">{element.lines.map((nm) => nm.toFixed(1)).join(' · ')}</span> {t.nm}
            </li>
          ))}
        </ul>
      </details>

      <p className="mt-4 max-w-3xl text-sm text-gray-400">{t.note}</p>
    </div>
  )
}
