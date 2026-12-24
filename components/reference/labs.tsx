'use client'

import { useState } from 'react'
import { WORLDS, type WorldId } from '@/data/reference/solarData'
import type { LabId, Lang } from '@/data/reference/types'
import { balanceKelvin, clockRate, habitableZone, horizonRadius, squeeze, star, starColor, stretch, SUN_M, yearDays } from '@/lib/reference/physics'
import PlanetMeasures from './PlanetMeasures'
import { pick } from '@/lib/locale'
import { chip, say, sayTime, Slider, Stats } from './parts'

const panel = 'overflow-hidden rounded-2xl border border-white/15 bg-[#05071a]'
const log = (value: number) => Math.log10(value)

// ------------------------------------------------------------------ two worlds, side by side

const ORDER = Object.keys(WORLDS) as WorldId[]

function WorldLab({ lang, world }: { lang: Lang; world: WorldId }) {
  const ar = lang === 'ar'
  const [other, setOther] = useState<WorldId>(world === 'earth' ? 'mars' : 'earth')
  const [a, b] = [WORLDS[world], WORLDS[other]]
  const name = (id: WorldId) => WORLDS[id][lang]
  const biggest = Math.max(a.diameterKm, b.diameterKm)
  const [W, H] = [640, 300]
  // Both circles share one scale, set so that the pair fits the picture.
  const scale = Math.min((H - 52) / biggest, (W - 90) / (a.diameterKm + b.diameterKm))
  const [ra, rb] = [(a.diameterKm * scale) / 2, (b.diameterKm * scale) / 2]
  const xa = (W - 2 * ra - 2 * rb - 40) / 2 + ra
  const times = a.diameterKm / b.diameterKm
  const fit = times >= 1 ? times ** 3 : times ** -3
  const dot = (id: WorldId, x: number, r: number) => (
    <g key={id}>
      <circle cx={x} cy={H / 2 - 18} r={Math.max(r, 1.2)} fill={`url(#world-${id})`} />
      {r < 6 && <circle cx={x} cy={H / 2 - 18} r={11} fill="none" stroke="#c4b5fd" strokeDasharray="3 3" />}
      <text x={x} y={H - 8} textAnchor="middle" className="text-[27px] sm:text-[16px]" fill="#fff">{name(id)}</text>
    </g>
  )
  return (
    <div className="space-y-4">
      <p className="text-gray-100">{pick(lang, `Compare ${name(world)} with:`, `قارن ${name(world)} مع:`, `Compara ${name(world)} con:`, `将${name(world)}与谁比较：`)}</p>
      <div role="group" aria-label={pick(lang, 'Compare with', 'قارن مع', 'Comparar con', '比较对象')} className="flex flex-wrap gap-2">
        {ORDER.filter((id) => id !== world).map((id) => <button key={id} type="button" aria-pressed={other === id} onClick={() => setOther(id)} className={chip(other === id)}>{name(id)}</button>)}
      </div>
      <figure className={panel}>
        <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label={ar ? `${name(world)} و${name(other)} بمقياس واحد` : `${name(world)} and ${name(other)} at the same scale`}>
          <defs>
            {[world, other].map((id) => (
              <radialGradient key={id} id={`world-${id}`} cx="35%" cy="32%">
                <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
                <stop offset="0.35" stopColor={WORLDS[id].color} />
                <stop offset="1" stopColor={WORLDS[id].color} stopOpacity={id === 'sun' ? 1 : 0.35} />
              </radialGradient>
            ))}
          </defs>
          {dot(world, xa, ra)}
          {dot(other, xa + ra + 40 + rb, rb)}
        </svg>
        <figcaption className="px-4 pb-3 text-sm text-gray-300">{pick(lang, 'Both sizes share one scale. Colours are approximate.', 'الحجمان بالمقياس نفسه. الألوان تقريبية.', 'Los dos tamaños comparten una escala. Los colores son aproximados.', '两个大小使用同一比例。颜色是近似的。')}</figcaption>
      </figure>
      <p role="status" className="text-lg text-white">
        {pick(
          lang,
          `${times >= 1 ? name(world) : name(other)} has room for about ${say(fit, lang, 2)} of ${times >= 1 ? name(other) : name(world)}, by volume.`,
          `يتسع ${times >= 1 ? name(world) : name(other)} لنحو ${say(fit, true, 2)} من حجم ${times >= 1 ? name(other) : name(world)}.`,
          `${times >= 1 ? name(world) : name(other)} cabe unas ${say(fit, lang, 2)} veces en ${times >= 1 ? name(other) : name(world)}, en volumen.`,
          `${times >= 1 ? name(world) : name(other)}的体积大约能装下 ${say(fit, lang, 2)} 个${times >= 1 ? name(other) : name(world)}。`,
        )}
      </p>
      <Stats
        items={[
          [pick(lang, 'Width', 'العرض', 'Anchura', '宽度'), `× ${say(times, lang)}`, pick(lang, `${name(world)} compared with ${name(other)}`, `${name(world)} مقارنة بـ${name(other)}`, `${name(world)} comparado con ${name(other)}`, `${name(world)}与${name(other)}相比`)],
          [pick(lang, 'Mass', 'الكتلة', 'Masa', '质量'), `× ${say(a.mass / b.mass, lang)}`],
          [pick(lang, 'Gravity', 'الجاذبية', 'Gravedad', '重力'), `× ${say(a.gravity / b.gravity, lang)}`],
          [pick(lang, 'A 10 kg bag feels like', 'حقيبة كتلتها 10 كغ تبدو', 'Una bolsa de 10 kg se siente como', '一个10千克的袋子感觉像'), `${say((10 * a.gravity) / WORLDS.earth.gravity, lang)} ${pick(lang, 'kg', 'كغ', 'kg', '千克')}`, pick(lang, 'here, compared with Earth', 'هنا مقارنة بالأرض', 'aquí, comparado con la Tierra', '在这里，与地球相比')],
        ]}
      />
    </div>
  )
}

// ------------------------------------------------------------------ a star from its mass

const ENDS = {
  helium: { en: 'Fades into a small white dwarf. None is old enough yet.', ar: 'يخفت إلى قزم أبيض صغير. لم يبلغ أي منها هذا العمر بعد.' },
  white: { en: 'Swells into a red giant and leaves a white dwarf.', ar: 'ينتفخ إلى عملاق أحمر ويترك قزمًا أبيض.' },
  neutron: { en: 'Explodes as a supernova and probably leaves a neutron star.', ar: 'ينفجر مستعرًا أعظم ويترك على الأرجح نجمًا نيوترونيًا.' },
  hole: { en: 'Its core collapses, probably into a black hole.', ar: 'ينهار لبّه إلى ثقب أسود على الأرجح.' },
}
const massText = (mass: number, ar: boolean) => `${mass < 1 ? mass.toFixed(2) : mass < 10 ? mass.toFixed(1) : Math.round(mass)} ${ar ? 'شمس' : mass === 1 ? 'Sun' : 'Suns'}`
const massAt = (slider: number) => {
  const mass = 10 ** (slider / 100)
  return mass < 1 ? Math.round(mass * 100) / 100 : mass < 10 ? Math.round(mass * 10) / 10 : Math.round(mass)
}

function StarLab({ lang }: { lang: Lang }) {
  const ar = lang === 'ar'
  const [at, setAt] = useState(0)
  const mass = massAt(at)
  const s = star(mass)
  const [W, H] = [640, 280]
  const unit = 112 / Math.max(s.radius, 1)
  return (
    <div className="space-y-4">
      <figure className={panel}>
        <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label={ar ? `نجم كتلته ${massText(mass, true)} بجانب الشمس` : `A star of ${massText(mass, false)} beside the Sun`}>
          <defs><radialGradient id="star-glow"><stop offset="0.6" stopColor={starColor(s.kelvin)} /><stop offset="1" stopColor={starColor(s.kelvin)} stopOpacity="0.75" /></radialGradient></defs>
          <circle cx={W * 0.36} cy={H / 2 - 16} r={Math.max(2, s.radius * unit)} fill="url(#star-glow)" />
          <circle cx={W * 0.78} cy={H / 2 - 16} r={Math.max(2, unit)} fill={starColor(5772)} />
          <text x={W * 0.36} y={H - 6} textAnchor="middle" className="text-[27px] sm:text-[16px]" fill="#fff">{ar ? 'نجمك' : 'Your star'}</text>
          <text x={W * 0.78} y={H - 6} textAnchor="middle" className="text-[27px] sm:text-[16px]" fill="#fff">{ar ? 'الشمس' : 'The Sun'}</text>
        </svg>
      </figure>
      <Slider label={ar ? 'كتلة النجم عند ولادته' : 'Mass the star is born with'} shown={massText(mass, ar)} value={at} min={-110} max={160} onChange={setAt} />
      <Stats
        items={[
          [ar ? 'حرارة السطح' : 'Surface', `${say(s.kelvin, ar, 2)} ${ar ? 'كلفن' : 'K'}`],
          [ar ? 'السطوع' : 'Brightness', `× ${say(s.luminosity, ar, 2)}`, ar ? 'مقارنة بالشمس' : 'compared with the Sun'],
          [ar ? 'العمر التقريبي' : 'Lives for about', `${say(s.lifeYears, ar, 1)} ${ar ? 'سنة' : 'years'}`],
          [ar ? 'العرض' : 'Width', `× ${say(s.radius, ar, 2)}`, ar ? 'مقارنة بالشمس' : 'compared with the Sun'],
        ]}
      />
      <p role="status" className="min-h-7 text-lg text-white">{ENDS[s.end][lang]}</p>
      <p className="text-sm text-gray-300">{ar ? 'نموذج مبسّط: الأرقام صحيحة في حدود ضعفين أو ثلاثة.' : 'A simplified model: the numbers are right to within a factor of two or three.'}</p>
    </div>
  )
}

// ------------------------------------------------------------------ squeezing the Sun

function SqueezeLab({ lang }: { lang: Lang }) {
  const ar = lang === 'ar'
  const [at, setAt] = useState(0)
  const [from, to] = [log(SUN_M), log(12_000)]
  const radius = 10 ** (from + ((to - from) * at) / 100)
  const s = squeeze(radius)
  const km = radius / 1000
  const stops: [number, string, string][] = [[0, 'The Sun', 'الشمس'], [42, 'Size of Earth: a white dwarf', 'بحجم الأرض: قزم أبيض'], [100, 'Size of a city: a neutron star', 'بحجم مدينة: نجم نيوتروني']]
  const size = 14 + 106 * (1 - at / 100)
  return (
    <div className="space-y-4">
      <div className={`${panel} flex h-64 flex-col items-center justify-center gap-4`}>
        <span aria-hidden="true" className="rounded-full" style={{ width: size * 1.6, height: size * 1.6, background: `radial-gradient(circle at 40% 35%, #fff, ${starColor(5000 + at * 250)} 60%)`, boxShadow: `0 0 ${20 + at / 2}px ${starColor(5000 + at * 250)}` }} />
        <p className="px-4 text-center text-sm text-gray-200">{ar ? 'الرسم يصغر بالتدريج ولا يتبع المقياس: الكرة الأخيرة أصغر من الأولى بنحو 58,000 مرة.' : 'The drawing shrinks but is not to scale: the last ball is 58,000 times narrower than the first.'}</p>
      </div>
      <Slider label={ar ? 'اضغط الشمس حتى يصبح عرضها' : 'Squeeze the Sun until its width is'} shown={`${say(km * 2, ar)} ${ar ? 'كم' : 'km'}`} value={at} min={0} max={100} onChange={setAt} />
      <div className="flex flex-wrap gap-2">
        {stops.map(([value, en, arabic]) => <button key={value} type="button" aria-pressed={at === value} onClick={() => setAt(value)} className={chip(at === value)}>{ar ? arabic : en}</button>)}
      </div>
      <Stats
        items={[
          [ar ? 'الجاذبية عند السطح' : 'Surface gravity', `× ${say(s.gravity / 9.8, ar)}`, ar ? 'مقارنة بالأرض' : 'compared with Earth'],
          [ar ? 'يدور دورة كل' : 'One turn takes', sayTime(s.spinSeconds, ar)],
          [ar ? 'ملعقة صغيرة منه كتلتها' : 'A teaspoon of it has a mass of', s.density * 5e-6 < 1 ? `${say(s.density * 5e-3, ar, 2)} ${ar ? 'غ' : 'g'}` : s.density * 5e-6 < 1000 ? `${say(s.density * 5e-6, ar, 2)} ${ar ? 'كغ' : 'kg'}` : `${say(s.density * 5e-9, ar, 2)} ${ar ? 'طن' : 'tonnes'}`],
          [ar ? 'السرعة اللازمة للإفلات' : 'Speed needed to escape', `${say(s.escape / 1000, ar)} ${ar ? 'كم/ث' : 'km/s'}`, `${say((s.escape / 299_792_458) * 100, ar, 2)}${ar ? '٪ من سرعة الضوء' : '% of light speed'}`],
        ]}
      />
    </div>
  )
}

// ------------------------------------------------------------------ at the edge of a black hole

const YARDSTICKS: [metres: number, en: string, ar: string][] = [
  [9e3, 'about the size of a town', 'بحجم بلدة تقريبًا'],
  [3e5, 'about the size of a large city or small country', 'بحجم مدينة كبيرة أو بلد صغير'],
  [5e6, 'smaller than Earth', 'أصغر من الأرض'],
  [6e7, 'between Earth and Jupiter in size', 'بين الأرض والمشتري حجمًا'],
  [6e8, 'smaller than the Sun', 'أصغر من الشمس'],
  [5.8e10, 'bigger than the Sun, and would fit inside Mercury’s orbit', 'أكبر من الشمس ويتسع له مدار عطارد'],
  [4.5e12, 'bigger than the orbit of Mercury', 'أكبر من مدار عطارد'],
  [Infinity, 'bigger than the orbit of Neptune', 'أكبر من مدار نبتون'],
]

function HorizonLab({ lang }: { lang: Lang }) {
  const ar = lang === 'ar'
  const [at, setAt] = useState(100)
  const [near, setNear] = useState(200)
  const suns = Number((10 ** (at / 100)).toPrecision(2))
  const r = horizonRadius(suns)
  const pull = stretch(suns, r) / 9.8
  const away = near / 100
  const rate = clockRate(suns, r * away)
  const presets: [number, string, string][] = [[100, 'From a dead star', 'من نجم ميت'], [663, 'Centre of our galaxy', 'مركز مجرتنا'], [981, 'M87*, the first pictured', 'M87*، أول ما صُوّر']]
  const ring = 62
  const scale = ring * Math.min(away, 3.2)
  return (
    <div className="space-y-4">
      <div className={panel}>
        <svg viewBox="0 0 640 300" className="block w-full" role="img" aria-label={ar ? 'الثقب الأسود وبعدك عنه' : 'The black hole and your distance from it'}>
          <circle cx="250" cy="150" r={ring + 16} fill="none" stroke="#f59e0b" strokeOpacity="0.25" strokeWidth="26" />
          <circle cx="250" cy="150" r={ring} fill="#000" stroke="#fbbf24" strokeWidth="2" />
          <text x="250" y="155" textAnchor="middle" className="text-[27px] sm:text-[16px]" fill="#e5e7eb">{ar ? 'الأفق' : 'horizon'}</text>
          <line x1={250 + ring} x2={250 + scale} y1="150" y2="150" stroke="#93c5fd" strokeDasharray="5 5" strokeWidth="2" />
          <circle cx={250 + scale} cy="150" r="7" fill="#93c5fd" />
          <text x={250 + scale + 14} y="140" className="text-[27px] sm:text-[16px]" fill="#fff" direction={ar ? 'rtl' : 'ltr'} textAnchor={ar ? 'end' : 'start'}>{ar ? 'أنت' : 'you'}{away > 3.2 ? (ar ? ' (أبعد من الرسم)' : ' (farther than drawn)') : ''}</text>
        </svg>
      </div>
      <Slider label={ar ? 'كتلة الثقب الأسود' : 'Mass of the black hole'} shown={`${say(suns, ar, 2)} ${ar ? 'شمس' : 'Suns'}`} value={at} min={50} max={1000} onChange={setAt} />
      <div className="flex flex-wrap gap-2">{presets.map(([value, en, arabic]) => <button key={value} type="button" aria-pressed={at === value} onClick={() => setAt(value)} className={chip(at === value)}>{ar ? arabic : en}</button>)}</div>
      <p role="status" className="text-lg text-white">
        {ar ? `عرض الأفق ${say((2 * r) / 1000, true)} كم: ` : `The horizon is ${say((2 * r) / 1000)} km across: `}
        {YARDSTICKS.find(([m]) => r < m)![ar ? 2 : 1]}.
      </p>
      <Slider label={ar ? 'بعدك عن المركز' : 'Your distance from the centre'} shown={ar ? `${away.toFixed(2)} من نصف قطر الأفق` : `${away.toFixed(2)} × the horizon radius`} value={near} min={101} max={1000} onChange={setNear} />
      <Stats
        items={[
          [ar ? 'ساعة عندك مقابل ساعة بعيدًا' : 'While an hour passes far away, you age', `${say(rate * 60, ar)} ${ar ? 'دقيقة' : 'minutes'}`, ar ? 'إذا بقيت ثابتًا بمحركات' : 'if engines hold you still'],
          [ar ? 'فرق الشد عند الأفق' : 'Stretch at the horizon', `× ${say(pull, ar, 2)}`, ar ? 'من جاذبية الأرض، بين رأسك وقدميك' : 'Earth’s gravity, between head and feet'],
          [ar ? 'هل تبلغ الأفق سالمًا؟' : 'Would you reach the edge in one piece?', pull > 10 ? (ar ? 'لا' : 'No') : ar ? 'نعم' : 'Yes', pull > 10 ? (ar ? 'يمزقك الشد قبله' : 'the stretch tears you apart first') : ar ? 'لكن لا عودة بعده' : 'but there is no way back'],
        ]}
      />
    </div>
  )
}

// ------------------------------------------------------------------ is a planet in the warm zone?

function ZoneLab({ lang }: { lang: Lang }) {
  const ar = lang === 'ar'
  const [at, setAt] = useState(0)
  const [where, setWhere] = useState(0)
  const mass = massAt(at)
  const s = star(mass)
  const au = 10 ** (where / 100)
  const [inner, outer] = habitableZone(s.luminosity)
  const kelvin = balanceKelvin(s.luminosity, au)
  const verdict = au < inner ? 'hot' : au > outer ? 'cold' : 'good'
  const [W, H] = [640, 150]
  // Distances are drawn on a logarithmic scale, so that close-in and far-out planets both fit.
  const x = (d: number) => 70 + ((log(d) + 2) / 3) * (W - 90)
  const words = {
    hot: { en: 'Too hot: water would probably boil away.', ar: 'حار جدًا: الماء سيتبخر على الأرجح.' },
    good: { en: 'In the habitable zone: water could be liquid, if the planet has the right air.', ar: 'في النطاق الصالح للسكن: قد يكون الماء سائلًا إذا كان للكوكب هواء مناسب.' },
    cold: { en: 'Too cold: water would probably freeze.', ar: 'بارد جدًا: الماء سيتجمد على الأرجح.' },
  }
  const presets: [string, string, number, number][] = [['Earth', 'الأرض', 0, 0], ['Mars', 'المريخ', 0, 18], ['Proxima b', 'بروكسيما b', -91, -131], ['TRAPPIST-1 f', 'ترابيست-1 f', -105, -141]]
  return (
    <div className="space-y-4">
      <figure className={panel}>
        <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label={words[verdict][lang]}>
          <rect x={Math.max(60, x(inner))} width={Math.max(0, Math.min(W, x(outer)) - Math.max(60, x(inner)))} y="14" height="88" rx="10" fill="#34d399" fillOpacity="0.28" stroke="#6ee7b7" />
          <circle cx="26" cy="58" r={10 + 9 * Math.min(1.6, s.radius)} fill={starColor(s.kelvin)} />
          <line x1="60" x2={W - 10} y1="58" y2="58" stroke="rgba(255,255,255,0.3)" />
          <circle cx={x(au)} cy="58" r="10" fill={verdict === 'hot' ? '#fb923c' : verdict === 'cold' ? '#93c5fd' : '#fff'} stroke="#000" strokeWidth="2" />
          {[0.01, 0.1, 1, 10].map((d) => <text key={d} x={Math.min(x(d), W - 16)} y="132" textAnchor="middle" className="text-[27px] sm:text-[16px]" fill="#e5e7eb">{d}</text>)}
        </svg>
        <figcaption className="px-4 pb-3 text-sm text-gray-300">{ar ? 'البعد بالوحدات الفلكية (1 = بعد الأرض عن الشمس)، بمقياس لوغاريتمي. الأخضر هو النطاق الصالح للسكن.' : 'Distance in astronomical units (1 = Earth to Sun), each mark ten times the last. Green is the habitable zone.'}</figcaption>
      </figure>
      <div className="flex flex-wrap gap-2">{presets.map(([en, arabic, m, d]) => <button key={en} type="button" aria-pressed={at === m && where === d} onClick={() => { setAt(m); setWhere(d) }} className={chip(at === m && where === d)}>{ar ? arabic : en}</button>)}</div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label={ar ? 'كتلة النجم' : 'Mass of the star'} shown={massText(mass, ar)} value={at} min={-105} max={25} onChange={setAt} />
        <Slider label={ar ? 'بعد الكوكب' : 'Distance of the planet'} shown={`${say(au, ar, 2)} ${ar ? 'وحدة فلكية' : 'AU'}`} value={where} min={-200} max={100} onChange={setWhere} />
      </div>
      <p role="status" className="min-h-7 text-lg text-white">{words[verdict][lang]}</p>
      <Stats
        items={[
          [ar ? 'الحرارة دون احتباس' : 'Warmth without greenhouse gases', `${say(Math.round(kelvin - 273.15), ar)} ${ar ? '°م' : '°C'}`],
          [ar ? 'السنة' : 'A year lasts', sayTime(yearDays(mass, au) * 86_400, ar)],
          [ar ? 'الضوء الواصل' : 'Light received', `× ${say(s.luminosity / au ** 2, ar, 2)}`, ar ? 'مقارنة بالأرض' : 'compared with Earth'],
          [ar ? 'النطاق الصالح' : 'Habitable zone', `${say(inner, ar, 2)}–${say(outer, ar, 2)}`, ar ? 'وحدة فلكية' : 'AU'],
        ]}
      />
    </div>
  )
}

// ------------------------------------------------------------------ looking back in time

const SIGHTS: [en: string, ar: string, years: number, thenEn: string, thenAr: string][] = [
  ['The Sun', 'الشمس', 499 / 31_557_600, 'You were about eight minutes younger.', 'كنت أصغر بنحو ثماني دقائق.'],
  ['Sirius', 'الشعرى اليمانية', 8.6, 'Think what you were doing less than nine years ago.', 'تذكّر ما كنت تفعله قبل أقل من تسع سنوات.'],
  ['The Pleiades', 'الثريا', 444, 'Nobody had yet pointed a telescope at the sky.', 'لم يكن أحد قد وجّه تلسكوبًا إلى السماء بعد.'],
  ['The Crab Nebula', 'سديم السرطان', 6_500, 'People were just beginning to live in cities.', 'كان الناس في بداية العيش في المدن.'],
  ['Centre of the Milky Way', 'مركز درب التبانة', 26_700, 'Ice sheets covered much of the north, and people painted in caves.', 'كانت صفائح الجليد تغطي جزءًا كبيرًا من الشمال، وكان الناس يرسمون في الكهوف.'],
  ['Large Magellanic Cloud', 'سحابة ماجلان الكبرى', 163_000, 'Our species already lived in Africa.', 'كان نوعنا البشري يعيش في أفريقيا.'],
  ['Andromeda Galaxy', 'مجرة أندروميدا', 2.5e6, 'Human ancestors were making early stone tools.', 'كان أسلاف البشر يصنعون أدوات حجرية مبكرة.'],
  ['Galaxy M87', 'المجرة M87', 5.35e7, 'The dinosaurs had been gone for some 12 million years.', 'كان قد مضى على انقراض الديناصورات نحو 12 مليون سنة.'],
  ['Quasar 3C 273', 'الكوازار 3C 273', 2e9, 'Life on Earth was almost all single cells.', 'كانت الحياة على الأرض كلها تقريبًا خلايا مفردة.'],
  ['The oldest light', 'أقدم ضوء', 1.38e10, 'There were no stars, no galaxies and no Earth.', 'لم تكن هناك نجوم ولا مجرات ولا أرض.'],
]

function LookbackLab({ lang }: { lang: Lang }) {
  const ar = lang === 'ar'
  const [at, setAt] = useState(6)
  const [en, arabic, years, thenEn, thenAr] = SIGHTS[at]
  const along = (log(years) + 5) / 15.3
  return (
    <div className="space-y-4">
      <p className="text-gray-200">{ar ? 'اختر شيئًا في السماء. ضوؤه الذي تراه الليلة انطلق حين…' : 'Pick something in the sky. The light you see from it tonight set out when…'}</p>
      <div className="flex flex-wrap gap-2">{SIGHTS.map((sight, i) => <button key={sight[0]} type="button" aria-pressed={at === i} onClick={() => setAt(i)} className={chip(at === i)}>{sight[ar ? 1 : 0]}</button>)}</div>
      <div className={`${panel} p-5 sm:p-7`}>
        <p className="text-lg text-purple-100">{ar ? arabic : en}</p>
        <p className="text-3xl font-bold text-white sm:text-4xl">{years < 1 ? (ar ? 'قبل 8 دقائق و19 ثانية' : '8 minutes 19 seconds ago') : ar ? `قبل ${say(years, true)} سنة` : `${say(years)} years ago`}</p>
        <div aria-hidden="true" className="mt-5 h-2 rounded-full bg-white/10"><div className="h-2 rounded-full bg-gradient-to-r from-amber-200 to-purple-400 transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${along * 100}%` }} /></div>
        <p role="status" className="mt-4 text-lg text-white">{ar ? thenAr : thenEn}</p>
      </div>
      <p className="text-sm text-gray-300">{ar ? 'كل خطوة متساوية على الشريط تضرب الزمن في العدد نفسه. المسافات مقيسة ومقرّبة.' : 'Equal steps along the bar multiply the time by the same amount. Travel times come from measured distances, rounded.'}</p>
    </div>
  )
}

export default function Lab({ id, lang, slug }: { id: LabId; lang: Lang; slug: string }) {
  if (id === 'world') return <WorldLab lang={lang} world={slug as WorldId} />
  if (id === 'star') return <StarLab lang={lang} />
  if (id === 'squeeze') return <SqueezeLab lang={lang} />
  if (id === 'horizon') return <HorizonLab lang={lang} />
  if (id === 'zone') return <ZoneLab lang={lang} />
  if (id === 'planets') return <PlanetMeasures lang={lang} />
  return <LookbackLab lang={lang} />
}
