import type { Both, Fact, Reference, ReferenceText, Source } from './types.ts'
import { WORLDS, type WorldId } from './solarData.ts'

const CHECKED = '2026-12-16'
const SHEET = 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/'
const sheet = (file: string, name: string): Source => [`NASA: ${name} fact sheet`, `${SHEET}${file}`]
const MOONS: Source = ['NASA: Moons of the Solar System', 'https://science.nasa.gov/solar-system/moons/']

const n = (value: number, digits = 3) => value.toLocaleString('en-US', { maximumSignificantDigits: Math.max(digits, value >= 1000 ? String(Math.round(value)).length : 0) })
const minus = (value: number) => (value < 0 ? `−${n(-value)}` : n(value))
const both = (value: string, en: string, ar: string): Both => ({ en: `${value} ${en}`.trim(), ar: `${value} ${ar}`.trim() })

const compared = (ratio: number, what: string): Both => both(n(ratio), 'times Earth’s', ratio < 1 ? `من ${what} الأرض` : `ضعف ${what} الأرض`)

/** The measured facts of a world, always the same ones in the same order, so that pages can be compared. */
function worldFacts(id: WorldId, extra: Fact[] = []): Fact[] {
  const w = WORLDS[id]
  const earth = WORLDS.earth
  const years = w.orbitDays / 365.25
  const facts: Fact[] = [
    { label: { en: 'Diameter', ar: 'القطر' }, value: both(n(w.diameterKm), 'km', 'كم'), note: id === 'earth' ? undefined : compared(w.diameterKm / earth.diameterKm, 'قطر') },
    { label: { en: 'Mass', ar: 'الكتلة' }, value: both(`${n(w.mass)} × 10²⁴`, 'kg', 'كغ'), note: id === 'earth' ? undefined : compared(w.mass / earth.mass, 'كتلة') },
    { label: { en: 'Gravity', ar: 'الجاذبية' }, value: both(n(w.gravity), 'm/s²', 'م/ث²'), note: w.gas ? { en: 'no solid surface: taken in the upper gas layers', ar: 'لا سطح صلبًا له: القيمة عند طبقات الغاز العليا' } : undefined },
  ]
  if (id === 'sun') facts.push({ label: { en: 'One turn', ar: 'دورة واحدة' }, value: both('25.4', 'days', 'يومًا'), note: { en: 'faster at the equator, slower near the poles', ar: 'أسرع عند خط الاستواء وأبطأ قرب القطبين' } })
  else
    facts.push(
      { label: { en: 'Day', ar: 'اليوم' }, value: w.dayHours > 100 ? both(n(w.dayHours / 24), 'Earth days', 'يومًا أرضيًا') : both(n(w.dayHours), 'hours', 'ساعة'), note: { en: 'from noon to noon', ar: 'من الظهر إلى الظهر' } },
      { label: id === 'moon' ? { en: 'One orbit of Earth', ar: 'دورة حول الأرض' } : { en: 'Year', ar: 'السنة' }, value: w.orbitDays > 1000 ? both(n(years), 'Earth years', 'سنة أرضية') : both(n(w.orbitDays, 4), 'days', 'يومًا') },
      { label: id === 'moon' ? { en: 'Distance from Earth', ar: 'البعد عن الأرض' } : { en: 'Distance from the Sun', ar: 'البعد عن الشمس' }, value: id === 'moon' ? both('384,400', 'km', 'كم') : both(n(w.distance, 4), 'million km', 'مليون كم'), note: { en: 'on average', ar: 'في المتوسط' } },
      { label: { en: 'Tilt', ar: 'ميل المحور' }, value: { en: `${n(w.tilt)}°`, ar: `${n(w.tilt)}°` }, note: w.tilt > 90 ? { en: 'more than 90° means it turns backwards', ar: 'أكثر من 90° يعني أنه يدور بالعكس' } : undefined },
    )
  facts.push({ label: { en: 'Temperature', ar: 'الحرارة' }, value: { en: `${minus(w.temperature)} °C`, ar: `${minus(w.temperature)} °م` }, note: id === 'sun' ? { en: 'visible surface', ar: 'السطح المرئي' } : w.gas ? { en: 'where the pressure equals Earth’s at sea level', ar: 'حيث يساوي الضغط ضغط الأرض عند سطح البحر' } : { en: 'average', ar: 'المتوسط' } })
  if (id !== 'sun' && id !== 'moon') facts.push({ label: { en: 'Known moons', ar: 'الأقمار المعروفة' }, value: both(String(w.moons), '', ''), note: w.moons > 20 ? { en: 'in August 2026; more are found every few years', ar: 'في أغسطس 2026، ويُكتشف المزيد كل بضع سنوات' } : undefined })
  return [...facts, ...extra]
}

type Entry = { id: WorldId; explore?: string; extra?: Fact[]; leads: string[]; sources: Source[]; en: ReferenceText; ar: ReferenceText }

const ENTRIES: Entry[] = [
  {
    id: 'sun', explore: 'sun', leads: ['/solar-flares', '/solar-wind', '/stars', '/questions/how-hot-is-the-sun', '/mercury'],
    extra: [
      { label: { en: 'Core', ar: 'اللب' }, value: { en: '15.7 million K', ar: '15.7 مليون كلفن' }, note: { en: 'from models', ar: 'من النماذج' } },
      { label: { en: 'Light output', ar: 'القدرة الضوئية' }, value: { en: '3.828 × 10²⁶ W', ar: '3.828 × 10²⁶ واط' } },
    ],
    sources: [sheet('sunfact.html', 'Sun'), ['NASA: Sun facts', 'https://science.nasa.gov/sun/facts/'], ['NASA: Parker Solar Probe', 'https://science.nasa.gov/mission/parker-solar-probe/']],
    en: {
      title: 'The Sun', kind: 'Star, type G2 V',
      summary: 'The Sun is an ordinary star that we happen to live next to. It holds 99.8% of all the mass in the Solar System and has been turning hydrogen into helium for about 4.6 billion years.',
      sections: [
        { title: 'Why it shines', body: ['In the core, the weight of everything above squeezes hydrogen until its nuclei join to make helium. Each second about four million tonnes of matter become energy.', 'That energy takes a very long time to work its way out, scattered again and again by the dense gas: typical estimates are tens of thousands of years or more. From the surface, light reaches Earth in 8 minutes and 20 seconds.'] },
        { title: 'Spots, flares and the 11-year cycle', body: ['Sunspots are places where strong magnetic fields hold back the heat rising from below. They are about 4,000 K, and look dark only because what surrounds them is hotter. Their number rises and falls in a cycle of about 11 years.', 'When twisted magnetic fields suddenly rearrange themselves, they release flares and throw out clouds of gas. Aimed at Earth, those cause auroras and can disturb satellites and power grids.'] },
        { title: 'How it will end', body: ['The Sun is about halfway through its life. In some five billion years the hydrogen in its core will run out, and it will swell into a red giant, shed its outer layers and leave a white dwarf the size of Earth. It is far too light to explode as a supernova or become a black hole.'] },
      ],
      maths: ['Energy from mass: E = mc². The Sun’s output of 3.828 × 10²⁶ W divided by c² is 4.26 × 10⁹ kg, or about 4.3 million tonnes, every second.', 'Its surface temperature follows from its output and size: L = 4πR²σT⁴ gives T = 5,772 K.'],
      measured: ['Its size, distance, light output and surface temperature.', 'Waves crossing its surface, and the neutrinos that come straight from the fusion in its core.'],
      inferred: ['The temperature and density inside, from models that match those waves and neutrinos.', 'Its age, from the oldest solids in meteorites: 4.57 billion years.'],
      open: ['Why the outer atmosphere, the corona, is over a million degrees when the surface below is under six thousand.', 'What sets the strength of each 11-year cycle.'],
    },
    ar: {
      title: 'الشمس', kind: 'نجم من النوع G2 V',
      summary: 'الشمس نجم عادي نعيش بجواره. تحوي 99.8٪ من كتلة النظام الشمسي كله، وتحوّل الهيدروجين إلى هيليوم منذ نحو 4.6 مليار سنة.',
      sections: [
        { title: 'لماذا تضيء؟', body: ['في اللب يضغط وزن كل ما فوقه الهيدروجينَ حتى تندمج أنويته فتكوّن الهيليوم. وفي كل ثانية يتحول نحو أربعة ملايين طن من المادة إلى طاقة.', 'تحتاج هذه الطاقة إلى زمن طويل جدًا حتى تخرج، إذ يبعثرها الغاز الكثيف مرة بعد مرة: تشير التقديرات إلى عشرات الآلاف من السنين أو أكثر. أما من السطح فيصل الضوء إلى الأرض في 8 دقائق و20 ثانية.'] },
        { title: 'البقع والتوهجات ودورة الأحد عشر عامًا', body: ['البقع الشمسية أماكن تمنع فيها مجالات مغناطيسية قوية صعود الحرارة من الأسفل. تبلغ حرارتها نحو 4,000 كلفن، ولا تبدو داكنة إلا لأن ما حولها أشد حرارة. ويزيد عددها وينقص في دورة مدتها نحو 11 عامًا.', 'حين تعيد المجالات المغناطيسية الملتوية ترتيب نفسها فجأة تطلق توهجات وتقذف سحبًا من الغاز. وإذا اتجهت نحو الأرض سببت الشفق القطبي، وقد تربك الأقمار الصناعية وشبكات الكهرباء.'] },
        { title: 'كيف ستنتهي؟', body: ['الشمس في منتصف عمرها تقريبًا. بعد نحو خمسة مليارات سنة سينفد هيدروجين لبّها فتنتفخ وتصبح عملاقًا أحمر، ثم تفقد طبقاتها الخارجية وتترك قزمًا أبيض بحجم الأرض. وهي أخف بكثير من أن تنفجر مستعرًا أعظم أو تصبح ثقبًا أسود.'] },
      ],
      maths: ['الطاقة من الكتلة: E = mc². بقسمة قدرة الشمس، 3.828 × 10²⁶ واط، على c² نحصل على 4.26 × 10⁹ كغ، أي نحو 4.3 مليون طن كل ثانية.', 'وحرارة سطحها تُحسب من قدرتها وحجمها: L = 4πR²σT⁴ ومنها T = 5,772 كلفن.'],
      measured: ['حجمها وبعدها وقدرتها الضوئية وحرارة سطحها.', 'الموجات التي تعبر سطحها، والنيوترينوات القادمة مباشرة من الاندماج في لبّها.'],
      inferred: ['الحرارة والكثافة في الداخل، من نماذج توافق تلك الموجات والنيوترينوات.', 'عمرها، من أقدم المواد الصلبة في النيازك: 4.57 مليار سنة.'],
      open: ['لماذا تتجاوز حرارة غلافها الخارجي، الإكليل، مليون درجة مع أن السطح تحته دون ستة آلاف.', 'ما الذي يحدد شدة كل دورة من دورات الأحد عشر عامًا.'],
    },
  },
  {
    id: 'mercury', explore: 'mercury', leads: ['/venus', '/sun', '/planet-comparison', '/tools/age-on-other-planets'],
    sources: [sheet('mercuryfact.html', 'Mercury'), ['NASA: MESSENGER', 'https://science.nasa.gov/mission/messenger/'], ['ESA: BepiColombo', 'https://www.esa.int/missions/about-us/directorates/science/bepicolombo']],
    en: {
      title: 'Mercury', kind: 'Rocky planet',
      summary: 'Mercury is the smallest planet and the closest to the Sun. It has almost no air, so its days are hot enough to melt lead and its nights are colder than any place on Earth.',
      sections: [
        { title: 'A day longer than a year', body: ['Mercury turns three times for every two trips around the Sun. Put together, the two motions make one day there, from noon to noon, last 176 Earth days: two of its own years.'] },
        { title: 'Fire and ice', body: ['Sunlit ground reaches about 430 °C, and at night it falls to about −180 °C, because there is no atmosphere to carry heat around. Yet some craters near the poles never see the Sun, and radar and the MESSENGER spacecraft found water ice in them.'] },
        { title: 'A shrinking planet with a giant core', body: ['A core of mostly iron fills about 85% of Mercury’s radius. As it cooled the whole planet shrank, and the crust cracked into cliffs hundreds of kilometres long.'] },
        { title: 'Who has been there', body: ['Mariner 10 flew past in 1974 and 1975, and MESSENGER circled it from 2011 to 2015. The European and Japanese BepiColombo mission entered orbit on 21 November 2026; its science is planned to begin in 2027.'] },
      ],
      maths: ['The day follows from the two periods: 1 ÷ (1 ÷ 58.65 − 1 ÷ 87.97) = 176 days.', 'Its orbit is the most stretched of all the planets’ (eccentricity 0.206), so sunlight is more than twice as strong at its nearest point as at its farthest.'],
      measured: ['Its size, mass, surface, magnetic field, and the ice, seen by radar and by MESSENGER.'],
      inferred: ['The size of the core, from how the planet wobbles and how it pulls on spacecraft.'],
      open: ['Why it has so much iron: a giant collision may have stripped its rock away, or the material near the young Sun may have been rich in metal.'],
    },
    ar: {
      title: 'عطارد', kind: 'كوكب صخري',
      summary: 'عطارد أصغر الكواكب وأقربها إلى الشمس. يكاد يخلو من الهواء، فنهاره يكفي لصهر الرصاص وليله أبرد من أي مكان على الأرض.',
      sections: [
        { title: 'يوم أطول من السنة', body: ['يدور عطارد حول نفسه ثلاث مرات كلما دار حول الشمس مرتين. وباجتماع الحركتين يستمر يومه، من الظهر إلى الظهر، 176 يومًا أرضيًا: أي سنتين من سنواته.'] },
        { title: 'نار وجليد', body: ['تبلغ حرارة الأرض المضاءة نحو 430 °م، وتهبط ليلًا إلى نحو −180 °م، إذ لا غلاف جويًا ينقل الحرارة. ومع ذلك توجد قرب القطبين فوهات لا ترى الشمس أبدًا، وجد فيها الرادار ومركبة ميسنجر جليد ماء.'] },
        { title: 'كوكب ينكمش وله لب ضخم', body: ['يملأ لبٌّ معظمه من الحديد نحو 85٪ من نصف قطر عطارد. وحين برد انكمش الكوكب كله، فتشققت قشرته إلى جروف يبلغ طولها مئات الكيلومترات.'] },
        { title: 'من زاره؟', body: ['مرت به مارينر 10 عامي 1974 و1975، ودارت حوله ميسنجر من 2011 إلى 2015. ودخلت بعثة بيبي كولومبو الأوروبية اليابانية مداره في 21 نوفمبر 2026، ومن المقرر أن يبدأ عملها العلمي عام 2027.'] },
      ],
      maths: ['يُحسب اليوم من الدورتين: 1 ÷ (1 ÷ 58.65 − 1 ÷ 87.97) = 176 يومًا.', 'مداره أكثر مدارات الكواكب استطالة (الانحراف المركزي 0.206)، ولذلك يكون ضوء الشمس عند أقرب نقطة أقوى من ضعفه عند أبعدها.'],
      measured: ['حجمه وكتلته وسطحه ومجاله المغناطيسي، والجليد الذي رصده الرادار وميسنجر.'],
      inferred: ['حجم اللب، من تأرجح الكوكب ومن جذبه للمركبات.'],
      open: ['لماذا يحوي كل هذا الحديد: ربما نزع اصطدام هائل صخوره، وربما كانت المواد القريبة من الشمس الفتية غنية بالمعادن.'],
    },
  },
  {
    id: 'venus', explore: 'venus', leads: ['/earth', '/mercury', '/habitable-zone', '/questions/why-is-venus-hotter-than-mercury'],
    extra: [{ label: { en: 'Air pressure', ar: 'ضغط الهواء' }, value: { en: '92 bar', ar: '92 بار' }, note: { en: '92 times Earth’s', ar: '92 مرة ضغط الأرض' } }],
    sources: [sheet('venusfact.html', 'Venus'), ['NASA: Magellan', 'https://science.nasa.gov/mission/magellan/'], ['NASA: Venus facts', 'https://science.nasa.gov/venus/venus-facts/']],
    en: {
      title: 'Venus', kind: 'Rocky planet',
      summary: 'Venus is nearly the same size as Earth, and the hottest planet of all. Its thick carbon dioxide air traps heat so well that the ground stays at about 464 °C, day and night.',
      sections: [
        { title: 'Why it is hotter than Mercury', body: ['Venus is almost twice as far from the Sun as Mercury, and its bright clouds send most of the sunlight back. But what gets in can hardly get out: the air is 96.5% carbon dioxide, and presses down with 92 times the weight of ours. It is the strongest greenhouse effect we know on a planet with a surface.'] },
        { title: 'The day that runs backwards', body: ['Venus turns the opposite way to most planets, and very slowly: once in 243 Earth days. The Sun rises in the west there, and one full day lasts 117 Earth days. The upper clouds, though, race around the planet in about four days.'] },
        { title: 'Under the clouds', body: ['The clouds are droplets of sulfuric acid, and they never open. Radar sees through them: the Magellan orbiter found volcanoes, lava plains and few craters, so the surface must be young, perhaps some hundreds of millions of years. Old Magellan images also show a volcanic vent that changed shape within months in 1991.'] },
        { title: 'Who has been there', body: ['Soviet Venera landers sent the only pictures from the ground, between 1975 and 1982. None lasted much more than two hours.'] },
      ],
      maths: ['Without its atmosphere, a planet at that distance reflecting as much light as Venus does would settle near −40 °C. The other 500 degrees are the greenhouse effect.', 'One solar day: 1 ÷ (1 ÷ 243 + 1 ÷ 224.7) = 117 days. The periods add because it turns backwards.'],
      measured: ['The temperature and pressure, by landers on the surface.', 'The shape of the ground, by radar from orbit.'],
      inferred: ['The age of the surface, from the number of craters.', 'That volcanoes are active today, from changes in old radar images.'],
      open: ['Whether Venus ever had oceans, and if so, when it lost them.', 'Why it turns backwards.'],
    },
    ar: {
      title: 'الزهرة', kind: 'كوكب صخري',
      summary: 'الزهرة في مثل حجم الأرض تقريبًا، وهي أشد الكواكب حرارة. يحبس هواؤها الكثيف من ثاني أكسيد الكربون الحرارة حتى يبقى سطحها عند نحو 464 °م ليلًا ونهارًا.',
      sections: [
        { title: 'لماذا هي أحرّ من عطارد؟', body: ['تبعد الزهرة عن الشمس نحو ضعف بعد عطارد، وترد غيومها اللامعة معظم ضوء الشمس. لكن ما يدخل منه يكاد لا يخرج: فهواؤها 96.5٪ ثاني أكسيد الكربون، وضغطه 92 مرة ضغط هوائنا. وهذا أقوى احتباس حراري نعرفه على كوكب له سطح.'] },
        { title: 'يوم يسير بالعكس', body: ['تدور الزهرة حول نفسها عكس معظم الكواكب وببطء شديد: مرة كل 243 يومًا أرضيًا. تشرق الشمس هناك من الغرب، ويستمر اليوم الكامل 117 يومًا أرضيًا. أما الغيوم العليا فتدور حول الكوكب في نحو أربعة أيام.'] },
        { title: 'تحت الغيوم', body: ['الغيوم قطرات من حمض الكبريتيك ولا تنقشع أبدًا. لكن الرادار يرى من خلالها: فقد وجدت مركبة ماجلان براكين وسهول حمم وفوهات قليلة، ومعنى ذلك أن السطح حديث نسبيًا، ربما بضع مئات من ملايين السنين. وتُظهر صور ماجلان القديمة أيضًا فوهة بركانية تغيّر شكلها خلال أشهر عام 1991.'] },
        { title: 'من زارها؟', body: ['أرسلت مركبات فينيرا السوفيتية الصور الوحيدة من السطح بين عامي 1975 و1982. ولم يصمد أي منها أكثر من ساعتين إلا قليلًا.'] },
      ],
      maths: ['لولا الغلاف الجوي لاستقرت حرارة كوكب على هذا البعد يعكس من الضوء ما تعكسه الزهرة عند نحو −40 °م. والـ 500 درجة الباقية هي أثر الاحتباس الحراري.', 'اليوم الشمسي: 1 ÷ (1 ÷ 243 + 1 ÷ 224.7) = 117 يومًا. ونجمع هنا لأنها تدور بالعكس.'],
      measured: ['الحرارة والضغط، بمركبات هبطت على السطح.', 'شكل التضاريس، بالرادار من المدار.'],
      inferred: ['عمر السطح، من عدد الفوهات.', 'أن البراكين نشطة اليوم، من تغيرات في صور رادار قديمة.'],
      open: ['هل كانت للزهرة محيطات يومًا، وإن كانت فمتى فقدتها؟', 'لماذا تدور بالعكس؟'],
    },
  },
  {
    id: 'earth', explore: 'earth', leads: ['/moon', '/journeys/earth-and-moon', '/venus', '/space-weather', '/questions/how-fast-is-earth-moving'],
    extra: [{ label: { en: 'Age', ar: 'العمر' }, value: { en: '4.54 billion years', ar: '4.54 مليار سنة' }, note: { en: 'give or take about 1%', ar: 'بهامش يقارب 1٪' } }],
    sources: [sheet('earthfact.html', 'Earth'), ['NASA: Earth facts', 'https://science.nasa.gov/earth/facts/'], ['USGS: Age of the Earth', 'https://pubs.usgs.gov/gip/geotime/age.html']],
    en: {
      title: 'Earth', kind: 'Rocky planet',
      summary: 'Earth is the largest of the rocky planets, and the only place where we know there is life. Seas cover about 71% of it, and its surface is renewed all the time by moving plates.',
      sections: [
        { title: 'What makes it liveable', body: ['The air pressure and temperature let water stay liquid at the surface, and have done for most of Earth’s history. A natural greenhouse effect helps: without it the average would be about −18 °C instead of +15 °C.'] },
        { title: 'A planet that remakes itself', body: ['The crust is broken into plates that move a few centimetres a year. They build mountains, open oceans and carry carbon in and out of the interior, which steadies the climate over millions of years. No other planet is known to have them.'] },
        { title: 'A magnetic shield', body: ['Liquid iron moving in the outer core makes a magnetic field that turns most of the solar wind aside. Where particles reach the upper air near the poles, they make it glow: the aurora.'] },
        { title: 'Why there are seasons', body: ['The axis leans by 23.4°, so each half of Earth leans towards the Sun for part of the year. Distance isn’t the reason: Earth is nearest the Sun in early January, in the middle of the northern winter.'] },
      ],
      maths: ['Earth moves around the Sun at 2π × 149.6 million km ÷ 365.25 days = 29.8 km/s.', 'The temperature without a greenhouse effect comes from balancing sunlight in and heat out: 255 K, or −18 °C, if 30% of the light is reflected.'],
      measured: ['Its shape, mass and motion, very precisely.', 'The inside, through earthquake waves that bend and bounce in it.'],
      inferred: ['Its age, from radioactive dating of meteorites and the oldest minerals.'],
      open: ['How and where life began.', 'Where its water came from: mostly from the rock it formed from, from asteroids, or both.'],
    },
    ar: {
      title: 'الأرض', kind: 'كوكب صخري',
      summary: 'الأرض أكبر الكواكب الصخرية، والمكان الوحيد الذي نعرف أن فيه حياة. تغطي البحار نحو 71٪ منها، ويتجدد سطحها باستمرار بحركة الصفائح.',
      sections: [
        { title: 'ما الذي يجعلها صالحة للحياة؟', body: ['يسمح ضغط الهواء والحرارة ببقاء الماء سائلًا على السطح، وكان الأمر كذلك معظم تاريخها. ويساعد في ذلك احتباس حراري طبيعي: فلولاه لكان المتوسط نحو −18 °م بدلًا من +15 °م.'] },
        { title: 'كوكب يعيد بناء نفسه', body: ['القشرة مقسمة إلى صفائح تتحرك بضعة سنتيمترات في السنة. وهي ترفع الجبال وتفتح المحيطات وتنقل الكربون إلى باطن الأرض ومنه، فيستقر المناخ على مدى ملايين السنين. ولا نعرف كوكبًا آخر فيه مثلها.'] },
        { title: 'درع مغناطيسي', body: ['تولّد حركة الحديد السائل في اللب الخارجي مجالًا مغناطيسيًا يصرف معظم الرياح الشمسية. وحين تصل الجسيمات إلى أعالي الهواء قرب القطبين تجعله يتوهج: إنه الشفق القطبي.'] },
        { title: 'لماذا توجد الفصول؟', body: ['يميل المحور بزاوية 23.4°، فيميل كل نصف من الأرض نحو الشمس في جزء من السنة. وليس البعد هو السبب: فالأرض أقرب ما تكون إلى الشمس في أوائل يناير، في منتصف شتاء النصف الشمالي.'] },
      ],
      maths: ['تدور الأرض حول الشمس بسرعة 2π × 149.6 مليون كم ÷ 365.25 يومًا = 29.8 كم/ث.', 'والحرارة دون احتباس حراري تأتي من توازن الضوء الداخل والحرارة الخارجة: 255 كلفن، أي −18 °م، إذا انعكس 30٪ من الضوء.'],
      measured: ['شكلها وكتلتها وحركتها، بدقة بالغة.', 'باطنها، من موجات الزلازل التي تنحني وترتد فيه.'],
      inferred: ['عمرها، من التأريخ الإشعاعي للنيازك وأقدم المعادن.'],
      open: ['كيف بدأت الحياة وأين؟', 'من أين جاء ماؤها: أمن الصخور التي تكونت منها، أم من الكويكبات، أم منهما معًا؟'],
    },
  },
  {
    id: 'moon', explore: 'moon', leads: ['/journeys/earth-and-moon', '/moon-phases', '/calendar/full-moons', '/questions/why-do-we-see-only-one-side-of-the-moon', '/solar-system-moons'],
    sources: [sheet('moonfact.html', 'Moon'), ['NASA: Moon facts', 'https://science.nasa.gov/moon/facts/'], ['NASA: Apollo missions', 'https://www.nasa.gov/the-apollo-program/']],
    en: {
      title: 'The Moon', kind: 'Earth’s natural satellite',
      summary: 'The Moon is the only other world people have walked on. It is about a quarter of Earth’s width, keeps the same face towards us, and raises most of our tides.',
      sections: [
        { title: 'Where it came from', body: ['The leading idea is that a body about the size of Mars struck the young Earth some 4.5 billion years ago, and the Moon formed from the debris. Apollo rocks fit this well: they are very like Earth’s mantle, but dried out by great heat.'] },
        { title: 'Two faces', body: ['The dark patches are plains of lava that cooled more than a billion years ago; the bright areas are older and full of craters. The far side has almost no dark plains, because its crust is thicker. It isn’t a “dark side”: it gets as much sunlight as ours.'] },
        { title: 'Tides and a slow goodbye', body: ['The Moon’s pull raises bulges in the sea, and Earth turns beneath them. The same effect slows Earth’s rotation and pushes the Moon away by 3.8 cm a year, measured with mirrors left by the astronauts.'] },
        { title: 'Going back', body: ['Twelve people walked there between 1969 and 1972. Several countries have landed robots since, with particular interest in the south pole, where shaded craters hold water ice.'] },
      ],
      maths: ['Tides fall off with the cube of distance. That is why the small, close Moon raises tides about twice as high as the huge, distant Sun.', 'The Moon turns once in 27.3 days, but 29.5 days pass between full Moons, because Earth has moved on around the Sun.'],
      measured: ['The distance, to within centimetres, by laser.', 'The age and make-up of 382 kg of rock brought back by Apollo.'],
      inferred: ['The giant impact, from the rocks, the small iron core and computer models.'],
      open: ['What exactly hit Earth, and why Moon and Earth rock are so nearly identical.', 'How much ice there is at the poles.'],
    },
    ar: {
      title: 'القمر', kind: 'القمر الطبيعي للأرض',
      summary: 'القمر هو العالم الآخر الوحيد الذي مشى عليه البشر. عرضه نحو ربع عرض الأرض، ويبقي الوجه نفسه نحونا، ويسبب معظم المد والجزر.',
      sections: [
        { title: 'من أين جاء؟', body: ['الفكرة الأرجح أن جرمًا بحجم المريخ تقريبًا صدم الأرض الفتية قبل نحو 4.5 مليار سنة، وتكوّن القمر من الحطام. وصخور أبولو توافق ذلك: فهي شديدة الشبه بوشاح الأرض، لكن حرارة هائلة جففتها.'] },
        { title: 'وجهان', body: ['البقع الداكنة سهول حمم بردت قبل أكثر من مليار سنة، والمناطق الفاتحة أقدم وتملؤها الفوهات. أما الوجه البعيد فيكاد يخلو من السهول الداكنة لأن قشرته أسمك. وهو ليس «وجهًا مظلمًا»: إذ يصله من ضوء الشمس ما يصل الوجه القريب.'] },
        { title: 'المد ووداع بطيء', body: ['يرفع جذب القمر انتفاخات في البحر تدور الأرض تحتها. والأثر نفسه يبطئ دوران الأرض ويدفع القمر بعيدًا 3.8 سم كل سنة، وقد قيس ذلك بمرايا تركها الرواد هناك.'] },
        { title: 'العودة', body: ['مشى عليه اثنا عشر إنسانًا بين عامي 1969 و1972. وأنزلت عدة دول روبوتات عليه منذ ذلك الحين، مع اهتمام خاص بالقطب الجنوبي حيث تحوي فوهات مظللة جليد ماء.'] },
      ],
      maths: ['تضعف قوة المد مع مكعب المسافة. ولهذا يرفع القمر الصغير القريب مدًّا يبلغ نحو ضعف ما ترفعه الشمس الهائلة البعيدة.', 'يدور القمر دورة كل 27.3 يومًا، لكن بين بدر وبدر 29.5 يومًا، لأن الأرض تكون قد تقدمت حول الشمس.'],
      measured: ['المسافة، بالليزر وبدقة سنتيمترات.', 'عمر 382 كغ من الصخور التي أحضرتها أبولو وتركيبها.'],
      inferred: ['الاصطدام العظيم، من الصخور ومن صغر اللب الحديدي ومن النماذج الحاسوبية.'],
      open: ['ما الذي صدم الأرض بالضبط، ولماذا تكاد صخور القمر والأرض تتطابق؟', 'كم من الجليد يوجد عند القطبين؟'],
    },
  },
  {
    id: 'mars', explore: 'mars', leads: ['/questions/how-long-does-it-take-to-get-to-mars', '/questions/why-is-mars-red', '/phobos', '/deimos', '/asteroid-belt', '/jupiter'],
    extra: [{ label: { en: 'Air pressure', ar: 'ضغط الهواء' }, value: { en: 'about 0.006 bar', ar: 'نحو 0.006 بار' }, note: { en: 'under 1% of Earth’s', ar: 'أقل من 1٪ من ضغط الأرض' } }],
    sources: [sheet('marsfact.html', 'Mars'), ['NASA: Mars facts', 'https://science.nasa.gov/mars/facts/'], ['NASA: Perseverance', 'https://science.nasa.gov/mission/mars-2020-perseverance/']],
    en: {
      title: 'Mars', kind: 'Rocky planet',
      summary: 'Mars is a cold desert half the width of Earth, red with rusty dust. Billions of years ago it had rivers and lakes, and finding out whether it also had life is the main reason we keep going.',
      sections: [
        { title: 'Where the water went', body: ['Dry river valleys, lake beds and minerals that form only in water show that early Mars was wet. But it is small, its core cooled, and it lost its global magnetic field. Over time the solar wind and sunlight carried off much of its air. Today water is found as ice at the poles and underground.'] },
        { title: 'Giant landscapes', body: ['Olympus Mons is about 22 km high, the tallest volcano known on any planet. Valles Marineris is a canyon system some 4,000 km long, about the width of the United States.'] },
        { title: 'Was there life?', body: ['Curiosity found that an ancient lake had the right chemistry for microbes. Perseverance has been collecting rock samples from an old river delta since 2021. One, from a rock called Cheyava Falls, has minerals that on Earth are often linked to microbes but can also form without them. Nobody has found life, past or present.'] },
      ],
      maths: ['Mars and Earth line up every 780 days: 1 ÷ (1 ÷ 365.25 − 1 ÷ 687) = 780. That is why missions leave about every 26 months.', 'With gravity of 3.7 m/s² you would weigh 38% of what you do on Earth.'],
      measured: ['The landscape, air, weather and rocks, by orbiters and rovers.', 'The inside, by the InSight lander, which recorded marsquakes from 2018 to 2022.'],
      inferred: ['Ancient rivers and lakes, from the shapes and minerals they left.'],
      open: ['Whether Mars ever had life.', 'How long the warm, wet times lasted.', 'Where the methane that some instruments report comes from, if it is there at all.'],
    },
    ar: {
      title: 'المريخ', kind: 'كوكب صخري',
      summary: 'المريخ صحراء باردة عرضها نصف عرض الأرض، يحمرّ بغبار صدئ. كانت فيه قبل مليارات السنين أنهار وبحيرات، ومعرفة ما إذا كانت فيه حياة أيضًا هي السبب الأول لاستمرار زيارتنا له.',
      sections: [
        { title: 'أين ذهب الماء؟', body: ['تدل وديان الأنهار الجافة وقيعان البحيرات ومعادن لا تتكون إلا في الماء على أن المريخ القديم كان رطبًا. لكنه صغير، فبرد لبّه وفقد مجاله المغناطيسي الشامل. ومع الزمن حملت الرياح الشمسية وضوء الشمس كثيرًا من هوائه. أما اليوم فالماء جليد عند القطبين وتحت السطح.'] },
        { title: 'تضاريس عملاقة', body: ['يرتفع أوليمبوس مونز نحو 22 كم، وهو أعلى بركان معروف على أي كوكب. ويمتد نظام أخاديد فاليس مارينيريس نحو 4,000 كم، أي ما يقارب عرض الولايات المتحدة.'] },
        { title: 'هل كانت فيه حياة؟', body: ['وجدت كيوريوسيتي أن بحيرة قديمة كانت تملك الكيمياء المناسبة للميكروبات. وتجمع بيرسيفيرانس منذ 2021 عينات صخور من دلتا نهر قديم. وفي إحداها، من صخرة تسمى «تشيافا فولز»، معادن ترتبط على الأرض غالبًا بالميكروبات لكنها قد تتكون من دونها أيضًا. ولم يعثر أحد على حياة، قديمة أو حاضرة.'] },
      ],
      maths: ['يصطف المريخ والأرض كل 780 يومًا: 1 ÷ (1 ÷ 365.25 − 1 ÷ 687) = 780. ولهذا تنطلق البعثات كل 26 شهرًا تقريبًا.', 'مع جاذبية 3.7 م/ث² سيكون وزنك 38٪ من وزنك على الأرض.'],
      measured: ['التضاريس والهواء والطقس والصخور، بالمركبات المدارية والجوالة.', 'الباطن، بمركبة إنسايت التي سجلت زلازل المريخ من 2018 إلى 2022.'],
      inferred: ['الأنهار والبحيرات القديمة، من الأشكال والمعادن التي تركتها.'],
      open: ['هل كانت في المريخ حياة يومًا؟', 'كم دامت فترات الدفء والرطوبة؟', 'من أين يأتي الميثان الذي تسجله بعض الأجهزة، إن كان موجودًا أصلًا؟'],
    },
  },
  {
    id: 'jupiter', explore: 'jupiter', leads: ['/io', '/europa', '/ganymede', '/callisto', '/questions/how-many-moons-does-each-planet-have', '/saturn'],
    sources: [sheet('jupiterfact.html', 'Jupiter'), sheet('joviansatfact.html', 'Jupiter’s moons'), ['NASA: Juno', 'https://science.nasa.gov/mission/juno/'], MOONS],
    en: {
      title: 'Jupiter', kind: 'Gas giant',
      summary: 'Jupiter is the largest planet, with more than twice the mass of all the others together. It is a ball of hydrogen and helium with no ground to stand on, wrapped in clouds and storms.',
      sections: [
        { title: 'Weather without a surface', body: ['The bands are clouds of ammonia pulled into stripes by winds that blow in opposite directions. The Great Red Spot is a storm wider than Earth that has been watched continuously since at least the 1830s, and it is shrinking.'] },
        { title: 'Deep inside', body: ['Further down, the pressure is so high that hydrogen conducts electricity like a metal. Its movement makes the strongest magnetic field of any planet. The Juno spacecraft found that the core isn’t a neat ball, but is partly dissolved into the layers above.'] },
        { title: 'A system of its own', body: ['Galileo saw the four large moons in 1610, and realised that not everything circles Earth. Io has hundreds of active volcanoes. Europa very likely hides a salty ocean under its ice. Ganymede is larger than Mercury. Callisto is covered in ancient craters.'] },
        { title: 'On the way', body: ['Juno has been in orbit since 2016. Europa Clipper is due to arrive in 2030 and Europe’s Juice in 2031, both to study the icy moons.'] },
      ],
      maths: ['Any moon gives you the planet’s mass: M = 4π²a³ ÷ (GT²). For Io, with a = 421,700 km and T = 1.769 days, that is 1.9 × 10²⁷ kg.', 'Jupiter would need about 80 times its mass to shine as a star.'],
      measured: ['Its mass, gravity, magnetic field, winds and the make-up of its upper air.'],
      inferred: ['The metallic hydrogen and the spread-out core, from its gravity and laboratory experiments.', 'Europa’s ocean, from its magnetic response and its cracked ice.'],
      open: ['How long the Great Red Spot will last.', 'Whether Europa’s ocean could support life.'],
    },
    ar: {
      title: 'المشتري', kind: 'عملاق غازي',
      summary: 'المشتري أكبر الكواكب، وكتلته أكثر من ضعف كتلة الكواكب الأخرى مجتمعة. وهو كرة من الهيدروجين والهيليوم لا أرض فيها للوقوف، تلفها الغيوم والعواصف.',
      sections: [
        { title: 'طقس بلا سطح', body: ['الأحزمة غيوم من الأمونيا شدّتها إلى شرائط رياح تهب في اتجاهات متعاكسة. والبقعة الحمراء العظيمة عاصفة أعرض من الأرض، تُرصد باستمرار منذ ثلاثينيات القرن التاسع عشر على الأقل، وهي تتقلص.'] },
        { title: 'في الأعماق', body: ['كلما تعمقنا ارتفع الضغط حتى يوصل الهيدروجين الكهرباء كأنه معدن. وحركته تصنع أقوى مجال مغناطيسي بين الكواكب. ووجدت مركبة جونو أن اللب ليس كرة محددة، بل هو ذائب جزئيًا في الطبقات التي فوقه.'] },
        { title: 'نظام قائم بذاته', body: ['رأى غاليليو الأقمار الأربعة الكبيرة عام 1610، فأدرك أن الأجرام لا تدور كلها حول الأرض. في آيو مئات البراكين النشطة. ويُرجَّح كثيرًا أن يوروبا تخفي محيطًا مالحًا تحت جليدها. وغانيميد أكبر من عطارد. وكاليستو تغطيه فوهات قديمة.'] },
        { title: 'في الطريق', body: ['تدور جونو حوله منذ 2016. ومن المقرر أن تصل يوروبا كليبر عام 2030 ومركبة جوس الأوروبية عام 2031، وكلتاهما لدراسة الأقمار الجليدية.'] },
      ],
      maths: ['أي قمر يكشف لك كتلة كوكبه: M = 4π²a³ ÷ (GT²). ولقمر آيو، حيث a = 421,700 كم وT = 1.769 يوم، تكون 1.9 × 10²⁷ كغ.', 'كان المشتري سيحتاج إلى نحو 80 ضعف كتلته كي يضيء نجمًا.'],
      measured: ['كتلته وجاذبيته ومجاله المغناطيسي ورياحه وتركيب هوائه العلوي.'],
      inferred: ['الهيدروجين المعدني واللب المنتشر، من جاذبيته ومن التجارب المخبرية.', 'محيط يوروبا، من استجابته المغناطيسية ومن جليده المتشقق.'],
      open: ['كم ستدوم البقعة الحمراء العظيمة؟', 'هل يمكن لمحيط يوروبا أن يدعم الحياة؟'],
    },
  },
  {
    id: 'saturn', explore: 'saturn', leads: ['/titan', '/enceladus', '/questions/how-many-moons-does-each-planet-have', '/uranus', '/jupiter'],
    extra: [{ label: { en: 'Density', ar: 'الكثافة' }, value: { en: '687 kg/m³', ar: '687 كغ/م³' }, note: { en: 'less than water', ar: 'أقل من الماء' } }],
    sources: [sheet('saturnfact.html', 'Saturn'), sheet('satringfact.html', 'Saturn’s rings'), ['NASA: Cassini', 'https://science.nasa.gov/mission/cassini/'], MOONS],
    en: {
      title: 'Saturn', kind: 'Gas giant',
      summary: 'Saturn is the planet with the great rings: billions of pieces of ice spread into a disc wider than the distance halfway to the Moon, yet in most places only tens of metres thick.',
      sections: [
        { title: 'The rings', body: ['The pieces run from dust to blocks as big as a house, and each follows its own orbit. The bright main rings reach 136,780 km from the planet’s centre. The gap you can see in a small telescope, the Cassini Division, is kept open largely by the pull of the moon Mimas.'] },
        { title: 'Lighter than water', body: ['Saturn is mostly hydrogen and helium, so spread out that its average density is below that of water. It spins in under 11 hours, and that makes it bulge: it is about 10% wider across the middle than from pole to pole.'] },
        { title: 'Two moons to watch', body: ['Titan has thick air, rain, rivers and seas, all of liquid methane. Little Enceladus sprays water from an ocean under its ice, and Cassini flew through the spray and found salts, organic molecules and phosphorus.'] },
        { title: 'Who has been there', body: ['Cassini circled Saturn from 2004 to 2017, and its Huygens probe landed on Titan. NASA’s Dragonfly, a car-sized drone, is planned to launch for Titan in 2028.'] },
      ],
      maths: ['Each ring piece obeys v = √(GM ÷ r), so the inner edge goes round faster than the outer. A solid ring would be torn apart.', 'Density = mass ÷ volume. Using the true, flattened shape gives 687 kg/m³.'],
      measured: ['The size, thickness and make-up of the rings, by Cassini and by starlight shining through them.'],
      inferred: ['The ocean under Enceladus, from its wobble and its spray.'],
      open: ['How old the rings are. Some evidence says only a few hundred million years; other studies argue they could be as old as Saturn.'],
    },
    ar: {
      title: 'زحل', kind: 'عملاق غازي',
      summary: 'زحل هو الكوكب ذو الحلقات العظيمة: مليارات القطع الجليدية المنتشرة في قرص أعرض من نصف المسافة إلى القمر، ومع ذلك لا يتجاوز سمكه في معظم الأماكن عشرات الأمتار.',
      sections: [
        { title: 'الحلقات', body: ['تتراوح القطع من الغبار إلى كتل بحجم بيت، ولكل منها مدارها. وتصل الحلقات الرئيسية اللامعة إلى 136,780 كم من مركز الكوكب. أما الفجوة التي تُرى بتلسكوب صغير، فجوة كاسيني، فيُبقيها مفتوحةً جذبُ القمر ميماس في المقام الأول.'] },
        { title: 'أخف من الماء', body: ['معظم زحل هيدروجين وهيليوم، وهو منتشر حتى إن متوسط كثافته أقل من كثافة الماء. ويدور حول نفسه في أقل من 11 ساعة، فينتفخ: عرضه عند الوسط أكبر بنحو 10٪ منه بين القطبين.'] },
        { title: 'قمران جديران بالمتابعة', body: ['لتيتان هواء كثيف ومطر وأنهار وبحار، كلها من الميثان السائل. أما إنسيلادوس الصغير فيرش الماء من محيط تحت جليده، وقد طارت كاسيني عبر الرذاذ فوجدت أملاحًا وجزيئات عضوية وفوسفورًا.'] },
        { title: 'من زاره؟', body: ['دارت كاسيني حول زحل من 2004 إلى 2017، وهبط مسبارها هويغنز على تيتان. ومن المقرر أن تنطلق «دراغون فلاي» من ناسا، وهي طائرة مسيّرة بحجم سيارة، نحو تيتان عام 2028.'] },
      ],
      maths: ['تخضع كل قطعة من الحلقات للعلاقة v = √(GM ÷ r)، فتدور الحافة الداخلية أسرع من الخارجية. ولو كانت الحلقة صلبة لتمزقت.', 'الكثافة = الكتلة ÷ الحجم. وباستخدام الشكل الحقيقي المفلطح نحصل على 687 كغ/م³.'],
      measured: ['حجم الحلقات وسمكها وتركيبها، بمركبة كاسيني وبضوء النجوم المار عبرها.'],
      inferred: ['المحيط تحت إنسيلادوس، من تأرجحه ومن رذاذه.'],
      open: ['كم عمر الحلقات؟ بعض الأدلة يشير إلى بضع مئات من ملايين السنين فقط، ودراسات أخرى ترى أنها قد تكون بعمر زحل.'],
    },
  },
  {
    id: 'uranus', explore: 'uranus', leads: ['/neptune', '/saturn', '/planet-comparison', '/tools/age-on-other-planets'],
    sources: [sheet('uranusfact.html', 'Uranus'), ['NASA: Uranus facts', 'https://science.nasa.gov/uranus/facts/'], ['NASA: Voyager 2', 'https://science.nasa.gov/mission/voyager/voyager-2/'], MOONS],
    en: {
      title: 'Uranus', kind: 'Ice giant',
      summary: 'Uranus goes around the Sun lying on its side. One pole has sunlight for 42 years while the other is in darkness, and then they change places.',
      sections: [
        { title: 'Tipped over', body: ['Its axis is tilted by 98°. The usual explanation is a collision with a body larger than Earth early in its history, but a slow tilt caused by a large lost moon has also been proposed.'] },
        { title: 'Pale blue-green', body: ['The air is hydrogen and helium with about 2% methane, which swallows red light and leaves a pale cyan. Below lies a hot, dense fluid of water, ammonia and methane. That is what “ice giant” means: it isn’t frozen.'] },
        { title: 'Dark rings, named moons', body: ['It has 13 known rings, narrow and as dark as coal, found in 1977 when a star blinked as they passed in front of it. Its moons are named after characters from Shakespeare and Alexander Pope.'] },
        { title: 'Seen up close once', body: ['William Herschel found it in 1781, the first planet discovered with a telescope. Voyager 2 flew past in January 1986, and nothing has been back since.'] },
      ],
      maths: ['One season lasts a quarter of its 84-year orbit: 21 years.', 'A day is 17.2 hours, so a year there has about 42,700 of its own days.'],
      measured: ['Its size, mass, tilt, rings and moons.', 'Its lopsided magnetic field, tilted 59° from its axis, by Voyager 2.'],
      inferred: ['What lies below the clouds, from its gravity and laboratory work.'],
      open: ['What tipped it over.', 'Why it gives off so much less heat than the other giants.'],
    },
    ar: {
      title: 'أورانوس', kind: 'عملاق جليدي',
      summary: 'يدور أورانوس حول الشمس مستلقيًا على جانبه. ينال أحد قطبيه ضوء الشمس 42 عامًا بينما يغرق الآخر في الظلام، ثم يتبادلان.',
      sections: [
        { title: 'منقلب على جانبه', body: ['يميل محوره 98°. والتفسير الشائع اصطدامه بجرم أكبر من الأرض في بداية تاريخه، لكن اقتُرح أيضًا أن قمرًا كبيرًا مفقودًا أماله ببطء.'] },
        { title: 'أزرق مخضر شاحب', body: ['هواؤه هيدروجين وهيليوم مع نحو 2٪ من الميثان الذي يمتص الضوء الأحمر فيترك لونًا سماويًا شاحبًا. وتحته سائل حار كثيف من الماء والأمونيا والميثان. وهذا معنى «عملاق جليدي»: فهو ليس متجمدًا.'] },
        { title: 'حلقات داكنة وأقمار من الأدب', body: ['له 13 حلقة معروفة، ضيقة وداكنة كالفحم، اكتُشفت عام 1977 حين خفت نجم عند مرورها أمامه. وسُميت أقماره بأسماء شخصيات من أعمال شكسبير وألكسندر بوب.'] },
        { title: 'زيارة واحدة عن قرب', body: ['اكتشفه ويليام هيرشل عام 1781، وهو أول كوكب يُكتشف بالتلسكوب. ومرت به فوياجر 2 في يناير 1986، ولم تعد إليه أي مركبة منذ ذلك الحين.'] },
      ],
      maths: ['يدوم الفصل ربع دورته البالغة 84 سنة: أي 21 سنة.', 'اليوم 17.2 ساعة، ففي سنته نحو 42,700 يوم من أيامه.'],
      measured: ['حجمه وكتلته وميله وحلقاته وأقماره.', 'مجاله المغناطيسي غير المتناظر، المائل 59° عن محوره، وقد قاسته فوياجر 2.'],
      inferred: ['ما تحت الغيوم، من جاذبيته ومن العمل المخبري.'],
      open: ['ما الذي قلبه؟', 'لماذا يشع حرارة أقل بكثير من العمالقة الآخرين؟'],
    },
  },
  {
    id: 'neptune', explore: 'neptune', leads: ['/triton', '/kuiper-belt', '/pluto', '/uranus', '/tools/age-on-other-planets'],
    sources: [sheet('neptunefact.html', 'Neptune'), ['NASA: Neptune facts', 'https://science.nasa.gov/neptune/neptune-facts/'], ['Irwin et al. 2024: true colours of Uranus and Neptune', 'https://doi.org/10.1093/mnras/stad3761']],
    en: {
      title: 'Neptune', kind: 'Ice giant',
      summary: 'Neptune is the farthest planet from the Sun and the windiest. It was found with mathematics: astronomers worked out where an unseen planet must be, pointed a telescope there, and saw it.',
      sections: [
        { title: 'Found on paper', body: ['Uranus wasn’t moving quite as it should. Urbain Le Verrier calculated where another planet would have to be to pull it off course, and on 23 September 1846 Johann Galle found Neptune within one degree of that place. John Couch Adams had been working on the same problem in England.'] },
        { title: 'Winds faster than sound', body: ['Clouds have been clocked at more than 2,000 km/h, the fastest on any planet, although Neptune gets only one nine-hundredth of the sunlight Earth does. It gives off more than twice the heat it receives, left over from its formation.'] },
        { title: 'Not so blue', body: ['The famous deep blue pictures from 1989 were strengthened to bring out the clouds. A careful study in 2024 showed that the true colour is a pale greenish blue, close to that of Uranus.'] },
        { title: 'Triton', body: ['Its largest moon circles backwards, a sign that it was captured. Voyager 2 saw dark plumes rising from its frozen nitrogen surface. Triton is slowly spiralling inwards, and in a few billion years it will be torn apart.'] },
      ],
      maths: ['Sunlight weakens with the square of distance: (4,515 ÷ 149.6)² = 911 times weaker than at Earth.', 'It has completed just over one orbit since it was found: the first ended in 2011.'],
      measured: ['Its position, size, mass and winds.', 'Its rings and arcs, seen by Voyager 2 and by the James Webb telescope.'],
      inferred: ['That Triton was captured, from its backward orbit.'],
      open: ['What drives such strong winds so far from the Sun.', 'Why its dark storms appear and vanish within years.'],
    },
    ar: {
      title: 'نبتون', kind: 'عملاق جليدي',
      summary: 'نبتون أبعد الكواكب عن الشمس وأشدها رياحًا. وقد اكتُشف بالرياضيات: حسب الفلكيون مكان كوكب غير مرئي، ووجّهوا التلسكوب إليه، فرأوه.',
      sections: [
        { title: 'اكتُشف على الورق', body: ['لم يكن أورانوس يتحرك تمامًا كما ينبغي. فحسب أوربان لوفيرييه أين يجب أن يكون كوكب آخر كي يحرفه عن مساره، وفي 23 سبتمبر 1846 وجد يوهان غاله نبتون على بعد أقل من درجة واحدة من ذلك المكان. وكان جون كوتش آدامز يعمل على المسألة نفسها في إنجلترا.'] },
        { title: 'رياح أسرع من الصوت', body: ['رُصدت غيومه بسرعة تتجاوز 2,000 كم/س، وهي الأسرع على أي كوكب، مع أنه لا ينال إلا جزءًا من تسعمئة من ضوء الشمس الذي يصل الأرض. وهو يشع أكثر من ضعف الحرارة التي يتلقاها، وهي متبقية من زمن تكوّنه.'] },
        { title: 'ليس بهذه الزرقة', body: ['قُوّيت صور عام 1989 الشهيرة ذات الأزرق الغامق لإبراز الغيوم. وأظهرت دراسة دقيقة عام 2024 أن لونه الحقيقي أزرق مخضر شاحب قريب من لون أورانوس.'] },
        { title: 'تريتون', body: ['يدور أكبر أقماره بالعكس، وهذه علامة على أنه أُسر. ورأت فوياجر 2 أعمدة داكنة ترتفع من سطحه المكون من نيتروجين متجمد. ويقترب تريتون من نبتون ببطء، وسيتمزق بعد بضعة مليارات من السنين.'] },
      ],
      maths: ['يضعف ضوء الشمس مع مربع المسافة: (4,515 ÷ 149.6)² = 911 مرة أضعف مما عند الأرض.', 'أتم أكثر من دورة واحدة بقليل منذ اكتشافه: انتهت الأولى عام 2011.'],
      measured: ['موقعه وحجمه وكتلته ورياحه.', 'حلقاته وأقواسها، كما رصدتها فوياجر 2 وتلسكوب جيمس ويب.'],
      inferred: ['أن تريتون أُسر، من مداره المعكوس.'],
      open: ['ما الذي يحرك رياحًا بهذه القوة على هذا البعد من الشمس؟', 'لماذا تظهر عواصفه الداكنة وتختفي خلال سنوات؟'],
    },
  },
  {
    id: 'pluto', explore: 'solar-system', leads: ['/charon', '/dwarf-planets', '/eris', '/kuiper-belt', '/questions/why-is-pluto-not-a-planet', '/oort-cloud'],
    sources: [sheet('plutofact.html', 'Pluto'), ['NASA: Pluto facts', 'https://science.nasa.gov/dwarf-planets/pluto/facts/'], ['NASA: New Horizons', 'https://science.nasa.gov/mission/new-horizons/']],
    en: {
      title: 'Pluto', kind: 'Dwarf planet in the Kuiper Belt',
      summary: 'Pluto is a small icy world beyond Neptune, narrower than our Moon. Until New Horizons flew past in 2015 it was a blur; it turned out to have mountains of ice, blue haze and a glacier shaped like a heart.',
      sections: [
        { title: 'Why it is a dwarf planet', body: ['In 2006 astronomers agreed that a planet must orbit the Sun, be round, and have cleared the space around its path. Pluto does the first two, but shares its region with thousands of other icy bodies. Some scientists still argue for a different definition.'] },
        { title: 'The heart', body: ['The western half of the heart, Sputnik Planitia, is a basin full of frozen nitrogen that slowly turns over like thick porridge on a stove. It has almost no craters, so its surface must be younger than about ten million years.'] },
        { title: 'A double world', body: ['Its moon Charon is half as wide as Pluto itself. The two circle a point in the space between them, each always showing the other the same face. Four tiny moons tumble around both.'] },
      ],
      maths: ['Pluto’s path is stretched (eccentricity 0.244), so from 1979 to 1999 it was nearer the Sun than Neptune. They can’t collide: Pluto goes round twice in the time Neptune takes for three orbits.', 'The balance point lies about 2,100 km from Pluto’s centre, outside its radius of 1,188 km.'],
      measured: ['Its size, surface, haze and moons, by New Horizons.'],
      inferred: ['An ocean of liquid water deep below the ice, from cracks in the surface and the position of the basin.'],
      open: ['Whether that ocean is still there.', 'What keeps such a small, cold world active.'],
    },
    ar: {
      title: 'بلوتو', kind: 'كوكب قزم في حزام كايبر',
      summary: 'بلوتو عالم جليدي صغير خلف نبتون، أضيق من قمرنا. كان مجرد بقعة ضبابية حتى مرت به نيوهورايزنز عام 2015، فإذا فيه جبال من جليد وضباب أزرق ونهر جليدي على شكل قلب.',
      sections: [
        { title: 'لماذا هو كوكب قزم؟', body: ['اتفق الفلكيون عام 2006 على أن الكوكب يجب أن يدور حول الشمس وأن يكون كرويًا وأن يكون قد أخلى ما حول مداره. يحقق بلوتو الشرطين الأولين، لكنه يتقاسم منطقته مع آلاف الأجرام الجليدية. وما زال بعض العلماء يدافعون عن تعريف مختلف.'] },
        { title: 'القلب', body: ['النصف الغربي من القلب، سبوتنيك بلانيتيا، حوض مملوء بنيتروجين متجمد يتقلب ببطء كعصيدة كثيفة على النار. ويكاد يخلو من الفوهات، فلا بد أن عمر سطحه أقل من نحو عشرة ملايين سنة.'] },
        { title: 'عالم مزدوج', body: ['عرض قمره شارون نصف عرض بلوتو نفسه. ويدور الاثنان حول نقطة في الفضاء بينهما، ويُظهر كل منهما للآخر الوجه ذاته دائمًا. وتتقلب حولهما أربعة أقمار صغيرة.'] },
      ],
      maths: ['مسار بلوتو مستطيل (الانحراف المركزي 0.244)، فكان أقرب إلى الشمس من نبتون بين عامي 1979 و1999. ولا يمكن أن يتصادما: إذ يدور بلوتو دورتين في الزمن الذي يدور فيه نبتون ثلاثًا.', 'تقع نقطة التوازن على بعد نحو 2,100 كم من مركز بلوتو، أي خارج نصف قطره البالغ 1,188 كم.'],
      measured: ['حجمه وسطحه وضبابه وأقماره، بمركبة نيوهورايزنز.'],
      inferred: ['محيط من الماء السائل في عمق الجليد، من شقوق السطح وموضع الحوض.'],
      open: ['هل ما زال ذلك المحيط موجودًا؟', 'ما الذي يُبقي عالمًا صغيرًا باردًا كهذا نشطًا؟'],
    },
  },
]

export const SOLAR: Reference[] = ENTRIES.map(({ id, extra, ...entry }) => ({ slug: id, group: 'solar-system', lab: 'world', facts: worldFacts(id, extra), checked: CHECKED, ...entry }))
