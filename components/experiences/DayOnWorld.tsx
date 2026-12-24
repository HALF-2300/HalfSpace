'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import type { Lang } from '@/data/reference/types'
import { pageHref } from '@/lib/locale'
import { fallSeconds, fullMoons, jumpHeight, localClock, scaleReading, sunAt, sunDegrees, sunlight, SUN_DEG_AT_1AU, type World, type WorldId, WORLDS } from '@/lib/science/worlds'

type Text = {
  crumb: string; title: string; lead: string; pick: string; play: string; pause: string; time: string; local: string; elapsed: string
  facts: string; day: string; gravity: string; sun: string; light: string; air: string; temp: string
  body: string; mass: string; scale: string; jump: string; drop: string
  earthDays: string; hours: string; minutes: string; ofEarth: string; moons: string; none: string; bar: string; kg: string; m: string; s: string
  hidden: string; west: string; noGround: string; more: string; note: string; sunLabel: string
  names: Record<WorldId, string>; about: Record<WorldId, string>
}

const T: Record<Lang, Text> = {
  en: {
    crumb: 'A day on another world', title: 'A day on another world', lead: 'Stand on eight worlds. Watch the Sun cross the sky at its true size, and feel what the gravity does to you.',
    pick: 'Choose a world', play: 'Play the day', pause: 'Pause', time: 'Time of day', local: 'Local time', elapsed: 'Since sunrise',
    facts: 'What it is like', day: 'Sunrise to sunrise', gravity: 'Gravity', sun: 'Width of the Sun in the sky', light: 'Sunlight at midday', air: 'Air pressure', temp: 'Temperature',
    body: 'Your body here', mass: 'Your mass on Earth, kg', scale: 'Bathroom scales would read', jump: 'A jump that lifts you 50 cm on Earth lifts you', drop: 'A ball dropped from 1 m lands after',
    earthDays: 'Earth days', hours: 'h', minutes: 'min', ofEarth: 'of Earth’s', moons: 'full Moons', none: 'almost none', bar: 'bar', kg: 'kg', m: 'm', s: 's',
    hidden: 'Cloud or haze hides the Sun’s disc. The glow shows where it is.', west: 'This world spins backwards, so the Sun rises in the west.', noGround: 'There is no ground here. You are floating at the cloud tops.',
    more: 'More about', sunLabel: 'The Sun',
    note: 'How this is drawn. You stand on the equator at an equinox, so the Sun passes overhead. The Sun’s size on screen keeps the right proportion between worlds, and it is drawn larger than life on all of them so that you can see it. Sky colours are illustrative, taken from lander pictures where they exist; Jupiter’s is a reasoned guess. Sunlight is measured above the atmosphere. The jump and the drop ignore air and a spacesuit.',
    names: { mercury: 'Mercury', venus: 'Venus', earth: 'Earth', moon: 'The Moon', mars: 'Mars', jupiter: 'Jupiter', titan: 'Titan', pluto: 'Pluto' },
    about: {
      mercury: 'One day here lasts 176 Earth days, which is two of Mercury’s years. With no air the sky is black even at noon, and the ground goes from 430 °C in sunlight to −180 °C at night.',
      venus: 'The Sun rises in the west, and you never see it. Cloud covers the whole sky, the air presses 92 times as hard as on Earth, and it is hot enough to melt lead, day and night.',
      earth: 'Home, for comparison. The sky is blue because air scatters the blue part of sunlight most.',
      moon: 'Two weeks of daylight, then two weeks of night. The sky is black because there is no air to scatter the light.',
      mars: 'A day is only 40 minutes longer than on Earth. Dust makes the daytime sky tan, and the sunset is blue around the Sun.',
      jupiter: 'At the cloud tops you would weigh two and a half times as much, and a whole day and night pass in under 10 hours.',
      titan: 'Air thicker than Earth’s and gravity weaker than the Moon’s. Orange haze hides the Sun, and noon is about as dim as twilight on Earth.',
      pluto: 'The Sun is a dazzling point, too small to see as a disc. Noon is still far brighter than a night with a full Moon on Earth. A day lasts more than six Earth days.',
    },
  },
  ar: {
    crumb: 'يوم على عالم آخر', title: 'يوم على عالم آخر', lead: 'قف على ثمانية عوالم. شاهد الشمس تعبر السماء بحجمها الحقيقي، واشعر بما تفعله الجاذبية بك.',
    pick: 'اختر عالمًا', play: 'شغّل اليوم', pause: 'إيقاف مؤقت', time: 'وقت النهار', local: 'الوقت المحلي', elapsed: 'منذ الشروق',
    facts: 'كيف يبدو المكان', day: 'من شروق إلى شروق', gravity: 'الجاذبية', sun: 'عرض الشمس في السماء', light: 'ضوء الشمس عند الظهر', air: 'ضغط الهواء', temp: 'الحرارة',
    body: 'جسمك هنا', mass: 'كتلتك على الأرض، كغ', scale: 'يقرأ ميزان الحمّام', jump: 'القفزة التي ترفعك 50 سم على الأرض ترفعك', drop: 'كرة تُسقَط من ارتفاع متر تصل بعد',
    earthDays: 'يومًا أرضيًا', hours: 'س', minutes: 'د', ofEarth: 'من ضوء الأرض', moons: 'بدرًا', none: 'يكاد ينعدم', bar: 'بار', kg: 'كغ', m: 'م', s: 'ث',
    hidden: 'السحاب أو الضباب يحجب قرص الشمس. والوهج يدل على موضعها.', west: 'هذا العالم يدور بالعكس، فتشرق الشمس من الغرب.', noGround: 'لا أرض هنا. أنت تطفو عند قمم السحب.',
    more: 'المزيد عن', sunLabel: 'الشمس',
    note: 'كيف رُسم هذا. تقف على خط الاستواء وقت الاعتدال، فتمر الشمس فوق رأسك. حجم الشمس على الشاشة يحفظ النسبة الصحيحة بين العوالم، وهي مرسومة أكبر من الحقيقة فيها كلها لكي تراها. ألوان السماء توضيحية، مأخوذة من صور مركبات الهبوط حيث توجد، ولون سماء المشتري تخمين مدروس. وضوء الشمس مقيس فوق الغلاف الجوي. والقفزة والسقوط يتجاهلان الهواء وبدلة الفضاء.',
    names: { mercury: 'عطارد', venus: 'الزهرة', earth: 'الأرض', moon: 'القمر', mars: 'المريخ', jupiter: 'المشتري', titan: 'تيتان', pluto: 'بلوتو' },
    about: {
      mercury: 'اليوم الواحد هنا يدوم 176 يومًا أرضيًا، أي سنتين من سنوات عطارد. ولانعدام الهواء تبقى السماء سوداء حتى في الظهر، وتتراوح حرارة الأرض بين 430 درجة مئوية في الشمس و180 تحت الصفر ليلًا.',
      venus: 'تشرق الشمس من الغرب، ولا تراها أبدًا. فالسحاب يغطي السماء كلها، والهواء يضغط 92 مرة ضغطه على الأرض، والحرارة تكفي لصهر الرصاص ليلًا ونهارًا.',
      earth: 'الوطن، للمقارنة. السماء زرقاء لأن الهواء يبعثر الجزء الأزرق من ضوء الشمس أكثر من غيره.',
      moon: 'أسبوعان من النهار ثم أسبوعان من الليل. والسماء سوداء لأنه لا هواء يبعثر الضوء.',
      mars: 'اليوم أطول من يوم الأرض بأربعين دقيقة فقط. والغبار يجعل سماء النهار بلون الرمل، والغروب أزرق حول الشمس.',
      jupiter: 'عند قمم السحب يصير وزنك مرتين ونصفًا، ويمر نهار وليل كاملان في أقل من 10 ساعات.',
      titan: 'هواء أكثف من هواء الأرض وجاذبية أضعف من جاذبية القمر. ضباب برتقالي يحجب الشمس، والظهر خافت كالشفق على الأرض تقريبًا.',
      pluto: 'الشمس نقطة باهرة، أصغر من أن تُرى قرصًا. ومع ذلك يبقى الظهر أسطع كثيرًا من ليلة بدر على الأرض. واليوم يدوم أكثر من ستة أيام أرضية.',
    },
  },
  es: {
    crumb: 'Un día en otro mundo', title: 'Un día en otro mundo', lead: 'Ponte de pie en ocho mundos. Mira cómo el Sol cruza el cielo con su tamaño real y siente lo que te hace la gravedad.',
    pick: 'Elige un mundo', play: 'Reproducir el día', pause: 'Pausa', time: 'Hora del día', local: 'Hora local', elapsed: 'Desde el amanecer',
    facts: 'Cómo es estar allí', day: 'De amanecer a amanecer', gravity: 'Gravedad', sun: 'Anchura del Sol en el cielo', light: 'Luz solar al mediodía', air: 'Presión del aire', temp: 'Temperatura',
    body: 'Tu cuerpo aquí', mass: 'Tu masa en la Tierra, kg', scale: 'Una báscula marcaría', jump: 'Un salto que en la Tierra te eleva 50 cm te eleva', drop: 'Una pelota soltada desde 1 m llega al suelo en',
    earthDays: 'días terrestres', hours: 'h', minutes: 'min', ofEarth: 'de la de la Tierra', moons: 'lunas llenas', none: 'casi nada', bar: 'bar', kg: 'kg', m: 'm', s: 's',
    hidden: 'Las nubes o la bruma ocultan el disco del Sol. El resplandor indica dónde está.', west: 'Este mundo gira al revés, así que el Sol sale por el oeste.', noGround: 'Aquí no hay suelo. Flotas en lo alto de las nubes.',
    more: 'Más sobre', sunLabel: 'El Sol',
    note: 'Cómo está dibujado. Estás en el ecuador durante un equinoccio, así que el Sol pasa por encima de ti. El tamaño del Sol en pantalla guarda la proporción correcta entre mundos, y en todos está dibujado más grande que en la realidad para que puedas verlo. Los colores del cielo son ilustrativos, tomados de imágenes de sondas donde existen; el de Júpiter es una estimación razonada. La luz solar se mide por encima de la atmósfera. El salto y la caída no tienen en cuenta el aire ni el traje espacial.',
    names: { mercury: 'Mercurio', venus: 'Venus', earth: 'La Tierra', moon: 'La Luna', mars: 'Marte', jupiter: 'Júpiter', titan: 'Titán', pluto: 'Plutón' },
    about: {
      mercury: 'Un día aquí dura 176 días terrestres, que son dos años de Mercurio. Sin aire, el cielo es negro incluso al mediodía, y el suelo pasa de 430 °C al sol a −180 °C de noche.',
      venus: 'El Sol sale por el oeste, y nunca lo ves. Las nubes cubren todo el cielo, el aire aprieta 92 veces más que en la Tierra, y hace calor suficiente para fundir plomo, de día y de noche.',
      earth: 'Nuestra casa, para comparar. El cielo es azul porque el aire dispersa sobre todo la parte azul de la luz solar.',
      moon: 'Dos semanas de luz y luego dos semanas de noche. El cielo es negro porque no hay aire que disperse la luz.',
      mars: 'El día dura solo 40 minutos más que en la Tierra. El polvo vuelve ocre el cielo diurno, y el atardecer es azul alrededor del Sol.',
      jupiter: 'En lo alto de las nubes pesarías dos veces y media más, y un día y una noche enteros pasan en menos de 10 horas.',
      titan: 'Aire más denso que el de la Tierra y gravedad más débil que la de la Luna. Una bruma anaranjada oculta el Sol, y el mediodía es casi tan tenue como el crepúsculo en la Tierra.',
      pluto: 'El Sol es un punto deslumbrante, demasiado pequeño para verse como disco. Aun así, el mediodía es mucho más brillante que una noche de luna llena en la Tierra. Un día dura más de seis días terrestres.',
    },
  },
  zh: {
    crumb: '在另一个世界的一天', title: '在另一个世界的一天', lead: '站上八个世界。看太阳以真实的大小划过天空，感受引力对你的作用。',
    pick: '选择一个世界', play: '播放这一天', pause: '暂停', time: '一天中的时刻', local: '当地时间', elapsed: '日出以来',
    facts: '那里是什么样', day: '从日出到下一次日出', gravity: '重力', sun: '太阳在天空中的宽度', light: '正午的阳光', air: '气压', temp: '温度',
    body: '你的身体在这里', mass: '你在地球上的质量（千克）', scale: '体重秤的读数', jump: '在地球上能跳 50 厘米的一跳，在这里能跳', drop: '从 1 米高处松手的球，落地需要',
    earthDays: '个地球日', hours: '小时', minutes: '分', ofEarth: '（与地球相比）', moons: '个满月', none: '几乎没有', bar: '巴', kg: '千克', m: '米', s: '秒',
    hidden: '云层或雾霾遮住了太阳的圆面。光晕表示它所在的位置。', west: '这个世界反向自转，所以太阳从西边升起。', noGround: '这里没有地面。你漂浮在云顶。',
    more: '了解更多：', sunLabel: '太阳',
    note: '这幅图是怎么画的。你站在春分或秋分时的赤道上，所以太阳从头顶经过。屏幕上太阳的大小在各个世界之间保持正确的比例，但在所有世界里都画得比实际大，好让你看得见。天空的颜色只是示意，有着陆器照片的地方取自照片，木星的颜色是合理的推测。阳光按大气层之上计算。跳跃和下落都没有考虑空气和宇航服。',
    names: { mercury: '水星', venus: '金星', earth: '地球', moon: '月球', mars: '火星', jupiter: '木星', titan: '土卫六', pluto: '冥王星' },
    about: {
      mercury: '这里的一天长达 176 个地球日，相当于水星的两年。没有空气，正午的天空也是黑的，地面在阳光下达 430 °C，夜里降到 −180 °C。',
      venus: '太阳从西边升起，而你永远看不见它。云层遮住整个天空，气压是地球的 92 倍，无论昼夜都热得能熔化铅。',
      earth: '我们的家，用来比较。天空是蓝的，因为空气最容易散射阳光中的蓝色部分。',
      moon: '两周白天，然后两周黑夜。天空是黑的，因为没有空气来散射光。',
      mars: '一天只比地球长 40 分钟。尘埃让白天的天空呈黄褐色，日落时太阳周围却是蓝色的。',
      jupiter: '在云顶，你的体重会变成两倍半，一整个昼夜不到 10 小时就过去了。',
      titan: '空气比地球稠密，重力比月球还弱。橙色的雾霾遮住太阳，正午大约只有地球黄昏那么暗。',
      pluto: '太阳是一个耀眼的光点，小得看不出圆面。即便如此，正午仍比地球上的满月之夜亮得多。一天超过六个地球日。',
    },
  },
}

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const blend = (a: string, b: string, t: number) => {
  const [x, y] = [rgb(a), rgb(b)]
  const k = Math.max(0, Math.min(1, t))
  return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * k)).join(',')})`
}
const NIGHT = '#02030a'
const skyColor = (world: World, altitude: number) =>
  altitude > 0.3 ? world.sky.day : altitude > 0 ? blend(world.sky.dusk, world.sky.day, altitude / 0.3) : altitude > -0.2 ? blend(NIGHT, world.sky.dusk, 1 + altitude / 0.2) : NIGHT

/** Fixed star positions, so the server and the browser draw the same thing. */
const STARS = Array.from({ length: 40 }, (_, i) => ({ left: (i * 61.8) % 100, top: (i * 37.3) % 78, size: 1 + (i % 3) * 0.5 }))
const EARTH_SUN_PX = 28
const LOCAL_DAY_SECONDS = 24

export default function DayOnWorld({ lang }: { lang: Lang }) {
  const t = T[lang]
  const [id, setId] = useState<WorldId>('mars')
  const [fraction, setFraction] = useState(0.25)
  const [playing, setPlaying] = useState(false)
  const [mass, setMass] = useState(70)
  const world = useMemo(() => WORLDS.find((w) => w.id === id)!, [id])
  const frame = useRef(0)

  useEffect(() => {
    if (!playing) return
    let last = performance.now()
    const tick = (now: number) => {
      setFraction((f) => (f + (now - last) / 1000 / LOCAL_DAY_SECONDS) % 1)
      last = now
      frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame.current)
  }, [playing])

  const n = (value: number, digits = 0) => value.toLocaleString(lang === 'ar' ? 'ar-u-nu-latn' : lang, { maximumFractionDigits: digits })
  const span = (hours: number) => (hours >= 48 ? `${n(hours / 24, hours < 240 ? 1 : 0)} ${t.earthDays}` : `${n(Math.floor(hours))} ${t.hours} ${n(Math.round((hours % 1) * 60))} ${t.minutes}`)
  const sun = sunAt(world, fraction)
  const airless = world.pressureBar === 0
  const dark = airless || sun.altitude < -0.05 || world.id === 'pluto'
  const sunPx = Math.max(3, (EARTH_SUN_PX * sunDegrees(world)) / SUN_DEG_AT_1AU)
  const light = sunlight(world)
  const temps = world.tempC[0] === world.tempC[1] ? `${n(world.tempC[0])} °C` : `${n(world.tempC[0])} … ${n(world.tempC[1])} °C`
  const base = lang === 'en' ? '' : `/${lang}`
  const rows: [string, string][] = [
    [t.day, span(world.solarDayHours)],
    [t.gravity, `${n(world.gravity, 2)} m/s² (${n((100 * world.gravity) / 9.81)}%)`],
    [t.sun, `${n(sunDegrees(world), 2)}°`],
    [t.light, `${n(100 * light, light < 0.1 ? 2 : 0)}% ${t.ofEarth} · ${n(Math.round(fullMoons(world) / 100) * 100)} ${t.moons}`],
    [t.air, airless ? t.none : `${n(world.pressureBar, world.pressureBar < 0.01 ? 5 : 3)} ${t.bar}`],
    [t.temp, temps],
  ]

  return (
    <div className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-28 text-gray-200 sm:px-6" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <Breadcrumbs lang={lang} items={[[t.crumb, `${base}/day-on-another-world`]]} />
      <h1 className="mt-3 text-4xl font-bold text-white">{t.title}</h1>
      <p className="mt-2 max-w-2xl text-lg text-gray-300">{t.lead}</p>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold text-gray-200">{t.pick}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {WORLDS.map((w) => (
            <button key={w.id} aria-pressed={w.id === id} onClick={() => setId(w.id)} className={`rounded-lg border px-3 py-2 ${w.id === id ? 'border-purple-300 bg-purple-600/40 text-white' : 'border-white/15 text-gray-300 hover:border-purple-400/60'}`}>
              {t.names[w.id]}
            </button>
          ))}
        </div>
      </fieldset>

      <div dir="ltr" className="relative mt-5 h-72 overflow-hidden rounded-2xl border border-white/15 sm:h-96" style={{ background: skyColor(world, sun.altitude) }} role="img" aria-label={`${t.names[id]}. ${t.local} ${localClock(fraction)}`}>
        {dark && STARS.map((star, i) => <span key={i} className="absolute rounded-full bg-white" style={{ left: `${star.left}%`, top: `${star.top}%`, width: star.size, height: star.size, opacity: sun.up && !airless ? 0.5 : 0.9 }} />)}
        {sun.altitude > -0.08 && (
          <span
            className="absolute z-10 rounded-full"
            title={t.sunLabel}
            style={{
              left: `${8 + sun.across * 84}%`,
              bottom: `${18 + sun.altitude * 72}%`,
              width: world.sunHidden ? 180 : sunPx,
              height: world.sunHidden ? 180 : sunPx,
              transform: 'translate(-50%, 50%)',
              background: world.sunHidden ? 'radial-gradient(circle, rgba(255,240,200,0.55), rgba(255,240,200,0) 70%)' : '#fffbe8',
              boxShadow: world.sunHidden ? 'none' : `0 0 ${Math.max(10, sunPx)}px ${Math.max(3, sunPx / 3)}px rgba(255,244,200,${airless ? 0.35 : 0.7})`,
            }}
          />
        )}
        {/* Air is brighter near the horizon, where you look through more of it. Airless worlds get none. */}
        {!airless && <div className="absolute inset-x-0 bottom-[18%] h-[55%]" style={{ background: 'linear-gradient(to top, rgba(255,255,255,0.22), rgba(255,255,255,0))', opacity: Math.max(0, Math.min(1, sun.altitude * 2 + 0.3)) }} />}
        <div className="absolute inset-x-0 top-0 h-[45%]" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.28), rgba(0,0,0,0))' }} />
        <div className="absolute inset-x-0 bottom-0 h-[18%]" style={{ background: `linear-gradient(to bottom, ${world.sky.ground}, ${blend(world.sky.ground, '#000000', 0.55)})` }} />
        <div className="absolute inset-x-0 bottom-[18%] h-px bg-black/40" />
        <div className="absolute inset-x-0 bottom-0 h-[18%] bg-black" style={{ opacity: world.surface ? Math.max(0, Math.min(0.85, 0.55 - sun.altitude)) : 0.25 }} />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button onClick={() => setPlaying((p) => !p)} className="rounded-lg bg-purple-600 px-5 py-2 font-semibold text-white hover:bg-purple-500">{playing ? t.pause : t.play}</button>
        <label className="min-w-[14rem] flex-1 text-sm text-gray-300">
          {t.time}
          <input dir="ltr" className="mt-1 block w-full" type="range" min={0} max={0.999} step={0.001} value={fraction} onChange={(e) => { setPlaying(false); setFraction(Number(e.target.value)) }} />
        </label>
        <p className="text-sm text-gray-300" role="status">
          {t.local}: <span dir="ltr" className="font-semibold text-white">{localClock(fraction)}</span> · {t.elapsed}: <span className="font-semibold text-white">{span(fraction * world.solarDayHours)}</span>
        </p>
      </div>

      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-gray-100">{t.about[id]}</p>
      {world.sunHidden && <p className="mt-2 text-sm text-gray-400">{t.hidden}</p>}
      {world.retrograde && <p className="mt-2 text-sm text-gray-400">{t.west}</p>}
      {!world.surface && <p className="mt-2 text-sm text-gray-400">{t.noGround}</p>}

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <section>
          <h2 className="text-xl font-bold text-white">{t.facts}</h2>
          <dl className="mt-3 divide-y divide-white/10">
            {rows.map(([name, value]) => (
              <div key={name} className="flex justify-between gap-4 py-2">
                <dt className="text-gray-400">{name}</dt>
                <dd className="text-end font-semibold text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2 className="text-xl font-bold text-white">{t.body}</h2>
          <label className="mt-3 block text-sm text-gray-300">
            {t.mass}
            <input dir="ltr" type="number" min={10} max={250} value={mass} onChange={(e) => setMass(Math.max(10, Math.min(250, Number(e.target.value) || 70)))} className="mt-1 block w-28 rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-white" />
          </label>
          <dl className="mt-3 divide-y divide-white/10">
            <div className="flex justify-between gap-4 py-2"><dt className="text-gray-400">{t.scale}</dt><dd className="text-end font-semibold text-white">{n(scaleReading(world, mass), 1)} {t.kg}</dd></div>
            <div className="flex justify-between gap-4 py-2"><dt className="text-gray-400">{t.jump}</dt><dd className="text-end font-semibold text-white">{n(jumpHeight(world), 2)} {t.m}</dd></div>
            <div className="flex justify-between gap-4 py-2"><dt className="text-gray-400">{t.drop}</dt><dd className="text-end font-semibold text-white">{n(fallSeconds(world), 2)} {t.s}</dd></div>
          </dl>
        </section>
      </div>

      <p className="mt-6"><Link href={pageHref(world.href, lang)} className="font-semibold text-purple-300 underline-offset-4 hover:underline">{t.more} {t.names[id]}</Link></p>
      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-gray-400">{t.note}</p>
      <p className="mt-2 text-sm text-gray-500"><a href="https://nssdc.gsfc.nasa.gov/planetary/planetfact.html" target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-white" dir="ltr">NASA: Planetary Fact Sheets</a></p>
    </div>
  )
}
