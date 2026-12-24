/**
 * Questions people really ask about space. Each has a short answer (shown first, and good enough on its
 * own), the explanation, and its sources. English and Arabic are written separately, not machine pairs:
 * keep both in step when a fact changes.
 */
import { QUESTIONS_ES } from './questions-es.ts'
import { QUESTIONS_ZH } from './questions-zh.ts'

export type Answer = { q: string; short: string; body: string[] }
export type QuestionLang = 'en' | 'ar' | 'es' | 'zh'
export type Question = {
  slug: string
  topic: 'solar-system' | 'stars' | 'universe' | 'travel'
  en: Answer
  ar: Answer
  es: Answer
  zh: Answer
  sources: (keyof typeof SOURCES)[]
  /** Pages to continue with. */
  more: string[]
  /** Shows today's distance to this body, computed for the visitor. */
  live?: 'mars' | 'moon' | 'sun' | 'venus'
}

export const SOURCES = {
  marsFacts: ['NASA: Mars facts', 'https://science.nasa.gov/mars/facts/'],
  moonFacts: ['NASA: Moon facts', 'https://science.nasa.gov/moon/facts/'],
  sunFacts: ['NASA: Sun facts', 'https://science.nasa.gov/sun/facts/'],
  venusFacts: ['NASA: Venus facts', 'https://science.nasa.gov/venus/venus-facts/'],
  plutoFacts: ['NASA: Pluto facts', 'https://science.nasa.gov/dwarf-planets/pluto/facts/'],
  planetSheet: ['NASA: Planetary fact sheets', 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/'],
  blackHoles: ['NASA: Black holes', 'https://science.nasa.gov/universe/black-holes/'],
  planck: ['ESA: Planck mission', 'https://www.cosmos.esa.int/web/planck'],
  exoplanets: ['NASA Exoplanet Archive', 'https://exoplanetarchive.ipac.caltech.edu/'],
  dwarfPlanets: ['NASA: Dwarf planets', 'https://science.nasa.gov/dwarf-planets/'],
  auroras: ['NASA: Auroras', 'https://science.nasa.gov/sun/auroras/'],
  stars: ['NASA: Stars', 'https://science.nasa.gov/universe/stars/'],
  galaxies: ['NASA: Galaxies', 'https://science.nasa.gov/universe/galaxies/'],
  station: ['NASA: International Space Station', 'https://www.nasa.gov/international-space-station/'],
  twins: ['NASA: Twins Study', 'https://www.nasa.gov/humans-in-space/twins-study/'],
  gaia: ['ESA: Gaia mission', 'https://www.cosmos.esa.int/web/gaia'],
  lifeSearch: ['NASA: Astrobiology', 'https://astrobiology.nasa.gov/'],
  eclipses: ['NASA: Eclipses and the Moon', 'https://science.nasa.gov/moon/eclipses/'],
  bipm: ['BIPM: The metre and the speed of light', 'https://www.bipm.org/en/si-base-units/metre'],
} as const

export const TOPICS = {
  'solar-system': { en: 'The Solar System', ar: 'النظام الشمسي', es: 'El Sistema Solar', zh: '太阳系' },
  stars: { en: 'Stars and black holes', ar: 'النجوم والثقوب السوداء', es: 'Estrellas y agujeros negros', zh: '恒星与黑洞' },
  universe: { en: 'The universe', ar: 'الكون', es: 'El universo', zh: '宇宙' },
  travel: { en: 'Space travel', ar: 'السفر في الفضاء', es: 'Viajes espaciales', zh: '太空旅行' },
} as const

const RAW: Omit<Question, 'es' | 'zh'>[] = [
  {
    slug: 'how-long-does-it-take-to-get-to-mars', topic: 'travel', live: 'mars', sources: ['marsFacts', 'planetSheet'], more: ['/mars', '/tools/orbit-calculator', '/future-missions'],
    en: {
      q: 'How long does it take to get to Mars?',
      short: 'About seven months with today’s rockets. Recent missions took between six and a half and ten months.',
      body: [
        'Spacecraft don’t fly to Mars in a straight line. They coast along a curved path around the Sun that meets Mars where it will be months later. Perseverance, launched in July 2020, took just under seven months.',
        'The two planets line up well for the trip only once every 26 months or so. That also sets the length of a crewed mission: astronauts would usually have to wait on Mars for the next good moment to come home, so a round trip would take two to three years.',
        'Going faster is possible, but it costs far more fuel, both to speed up and to stop at the other end.',
      ],
    },
    ar: {
      q: 'كم يستغرق السفر إلى المريخ؟',
      short: 'نحو سبعة أشهر بصواريخ اليوم. واستغرقت البعثات الأخيرة ما بين ستة أشهر ونصف وعشرة أشهر.',
      body: [
        'لا تطير المركبات إلى المريخ في خط مستقيم، بل تنساب في مسار منحنٍ حول الشمس يلتقي بالمريخ في المكان الذي سيصل إليه بعد أشهر. المركبة «بيرسفيرنس» التي انطلقت في يوليو 2020 وصلت في أقل من سبعة أشهر بقليل.',
        'يصبح الكوكبان في وضع مناسب للرحلة مرة كل 26 شهرًا تقريبًا. وهذا ما يحدد مدة أي رحلة مأهولة: فعلى الرواد عادةً أن ينتظروا على المريخ حتى تحين فرصة العودة، ولذلك قد تستغرق الرحلة ذهابًا وإيابًا من سنتين إلى ثلاث.',
        'السفر أسرع ممكن، لكنه يحتاج إلى وقود أكثر بكثير، للتسارع أولًا ثم للتوقف عند الوصول.',
      ],
    },
  },
  {
    slug: 'how-far-is-the-moon', topic: 'solar-system', live: 'moon', sources: ['moonFacts'], more: ['/moon', '/calendar/full-moons', '/tonight'],
    en: {
      q: 'How far away is the Moon?',
      short: 'On average 384,400 km, about 30 Earths side by side. Its orbit is an oval, so the distance changes every day.',
      body: [
        'At its closest the Moon can come to about 356,500 km, and at its farthest it reaches about 406,700 km. A full Moon near the closest point is often called a supermoon.',
        'Light covers the distance in about 1.3 seconds. The Apollo astronauts took around three days.',
        'The Moon is also slowly leaving us. Laser beams bounced off mirrors left on its surface show that it moves away by about 3.8 cm a year.',
      ],
    },
    ar: {
      q: 'كم يبعد القمر عن الأرض؟',
      short: 'في المتوسط 384,400 كم، أي نحو 30 كرة أرضية متجاورة. ومداره بيضوي، لذلك تتغير المسافة كل يوم.',
      body: [
        'يقترب القمر حتى نحو 356,500 كم، ويبتعد حتى نحو 406,700 كم. وعندما يكتمل بدرًا قرب أقرب نقطة يسمى غالبًا «القمر العملاق».',
        'يقطع الضوء هذه المسافة في نحو 1.3 ثانية، بينما احتاج رواد أبولو إلى ثلاثة أيام تقريبًا.',
        'والقمر يبتعد عنا ببطء: تُظهر أشعة الليزر المنعكسة عن مرايا تُركت على سطحه أنه يبتعد نحو 3.8 سم كل سنة.',
      ],
    },
  },
  {
    slug: 'how-long-does-sunlight-take-to-reach-earth', topic: 'solar-system', live: 'sun', sources: ['sunFacts', 'bipm'], more: ['/sun', '/play/light-speed', '/questions/what-is-a-light-year'],
    en: {
      q: 'How long does sunlight take to reach Earth?',
      short: 'About 8 minutes and 20 seconds. You always see the Sun as it was then, not as it is now.',
      body: [
        'The Sun is about 150 million km away, and light travels 299,792 km every second. Divide one by the other and you get roughly 499 seconds.',
        'The exact time changes a little through the year, because Earth’s orbit is slightly oval. In early January, when we are closest, it is about 8 minutes 11 seconds. In early July it is about 8 minutes 27 seconds.',
        'The energy itself is much older. Made in the Sun’s core, it takes many thousands of years to work its way out to the surface before setting off for Earth.',
      ],
    },
    ar: {
      q: 'كم يستغرق ضوء الشمس للوصول إلى الأرض؟',
      short: 'نحو 8 دقائق و20 ثانية. فأنت ترى الشمس دائمًا كما كانت آنذاك، لا كما هي الآن.',
      body: [
        'تبعد الشمس نحو 150 مليون كم، ويقطع الضوء 299,792 كم في كل ثانية. وبقسمة الأولى على الثانية نحصل على نحو 499 ثانية.',
        'يتغير الزمن قليلًا خلال السنة لأن مدار الأرض بيضوي بعض الشيء: نحو 8 دقائق و11 ثانية في أوائل يناير حين نكون أقرب، ونحو 8 دقائق و27 ثانية في أوائل يوليو.',
        'أما الطاقة نفسها فأقدم بكثير: تتولد في قلب الشمس وتحتاج إلى آلاف كثيرة من السنين لتشق طريقها إلى السطح قبل أن تنطلق نحونا.',
      ],
    },
  },
  {
    slug: 'why-is-space-dark', topic: 'universe', sources: ['planck', 'galaxies'], more: ['/big-bang', '/cosmic-microwave-background', '/universe'],
    en: {
      q: 'Why is space dark if it is full of stars?',
      short: 'Because the universe has a beginning. Light from most of the universe hasn’t had time to reach us, and the oldest light has been stretched until our eyes can’t see it.',
      body: [
        'If the universe were endless, unchanging and infinitely old, every line of sight would end on a star and the whole sky would blaze. That puzzle is known as Olbers’ paradox.',
        'The universe is about 13.8 billion years old, so we can only see light that set out since then. There simply aren’t enough stars within reach to fill the sky.',
        'There is a glow in every direction, though: the light left over from the early universe. Expansion has stretched it into microwaves, so it is invisible to us but clear to the right telescope.',
        'Close to home there is a simpler reason. Earth’s sky is blue because air scatters sunlight. With no air to scatter it, the sky on the Moon is black even in daytime.',
      ],
    },
    ar: {
      q: 'لماذا الفضاء مظلم رغم كثرة النجوم؟',
      short: 'لأن للكون بداية. فضوء معظم الكون لم يجد وقتًا ليصل إلينا، وأقدم الضوء تمدد حتى لم تعد أعيننا تراه.',
      body: [
        'لو كان الكون بلا نهاية وثابتًا وأزليًا لانتهى كل خط نظر عند نجم، ولتوهجت السماء كلها. ويعرف هذا اللغز باسم «مفارقة أولبرز».',
        'يبلغ عمر الكون نحو 13.8 مليار سنة، ولذلك لا نرى إلا الضوء الذي انطلق منذ ذلك الحين. وببساطة لا يوجد ما يكفي من النجوم ضمن هذا المدى لملء السماء.',
        'ومع ذلك يوجد توهج في كل اتجاه، هو الضوء المتبقي من الكون المبكر. وقد مدّده توسع الكون حتى صار موجات دقيقة لا تراها العين، لكن ترصدها التلسكوبات المناسبة.',
        'وبالقرب منا سبب أبسط: سماء الأرض زرقاء لأن الهواء يبعثر ضوء الشمس. وعلى القمر لا هواء، فتبدو السماء سوداء حتى في النهار.',
      ],
    },
  },
  {
    slug: 'is-there-gravity-in-space', topic: 'travel', sources: ['station', 'planetSheet'], more: ['/tools/orbit-calculator', '/play/gravity', '/life-in-space'],
    en: {
      q: 'Is there gravity in space?',
      short: 'Yes, everywhere. Astronauts float because they are falling around Earth, not because gravity is missing.',
      body: [
        'At the height of the International Space Station, about 400 km up, gravity is still almost 90% as strong as on the ground.',
        'The station and everyone in it are falling all the time. They also move sideways at about 7.7 km a second, so as they fall, Earth’s surface curves away beneath them and they never land. Falling together, everything inside seems to float.',
        'Gravity gets weaker with distance but never reaches zero. It holds the Moon in orbit around Earth, the planets around the Sun, and the Sun in the Milky Way.',
      ],
    },
    ar: {
      q: 'هل توجد جاذبية في الفضاء؟',
      short: 'نعم، في كل مكان. يطفو رواد الفضاء لأنهم يسقطون حول الأرض باستمرار، لا لأن الجاذبية غائبة.',
      body: [
        'على ارتفاع محطة الفضاء الدولية، أي نحو 400 كم، تبقى الجاذبية قريبة من 90٪ من قوتها على سطح الأرض.',
        'المحطة ومن فيها يسقطون طوال الوقت، لكنهم يتحركون جانبيًا بسرعة نحو 7.7 كم في الثانية. فكلما سقطوا انحنى سطح الأرض بعيدًا تحتهم، فلا يصلون إليه أبدًا. ولأن كل شيء يسقط معًا يبدو كأنه يطفو.',
        'تضعف الجاذبية مع المسافة لكنها لا تنعدم. فهي التي تُبقي القمر حول الأرض، والكواكب حول الشمس، والشمس داخل درب التبانة.',
      ],
    },
  },
  {
    slug: 'what-is-inside-a-black-hole', topic: 'stars', sources: ['blackHoles'], more: ['/black-holes', '/space/black-hole-lab', '/relativity'],
    en: {
      q: 'What is inside a black hole?',
      short: 'Nobody knows. Nothing that crosses the edge can send a signal back, and our theories stop working at the centre.',
      body: [
        'The edge of a black hole is called the event horizon. It isn’t a solid surface. It is the distance from which even light can no longer escape.',
        'Einstein’s theory of gravity says that everything inside must end up at a single point of infinite density, the singularity. Most physicists take that as a sign that the theory is incomplete, not as a description of something real. A theory joining gravity with quantum physics may one day give a better answer.',
        'What we can study is the outside: the hot gas that glows as it spirals in, the stars that circle something unseen, and the ripples in space when two black holes merge.',
      ],
    },
    ar: {
      q: 'ماذا يوجد داخل الثقب الأسود؟',
      short: 'لا أحد يعلم. فلا شيء يعبر حافته يستطيع إرسال إشارة إلى الخارج، ونظرياتنا تتوقف عن العمل في مركزه.',
      body: [
        'تسمى حافة الثقب الأسود «أفق الحدث». وهي ليست سطحًا صلبًا، بل المسافة التي لا يستطيع حتى الضوء أن يفلت منها.',
        'تقول نظرية أينشتاين للجاذبية إن كل ما في الداخل ينتهي إلى نقطة واحدة لا نهائية الكثافة تسمى «المتفردة». ويرى معظم الفيزيائيين في ذلك دليلًا على أن النظرية غير مكتملة، لا وصفًا لشيء حقيقي. وقد تعطينا نظرية تجمع الجاذبية وفيزياء الكم جوابًا أفضل يومًا ما.',
        'ما نستطيع دراسته هو الخارج: الغاز الساخن الذي يتوهج وهو يدور نحو الداخل، والنجوم التي تدور حول شيء لا يُرى، والتموجات في الفضاء حين يندمج ثقبان أسودان.',
      ],
    },
  },
  {
    slug: 'what-happens-if-you-fall-into-a-black-hole', topic: 'stars', sources: ['blackHoles'], more: ['/space/black-hole-lab', '/tools/time-dilation-calculator', '/black-holes'],
    en: {
      q: 'What would happen if you fell into a black hole?',
      short: 'It depends on its size. A small one would pull you apart before you reached the edge. With a giant one you could cross the edge without noticing, but you could never come back.',
      body: [
        'The danger is the difference in gravity between your feet and your head. Near a black hole a few times heavier than the Sun, that difference would stretch you into a thin stream long before the event horizon. Physicists really do call this spaghettification.',
        'At the edge of a supermassive black hole, like the one at the centre of the Milky Way, the stretching is gentle. You would drift across and feel nothing special, and be stretched only later, further in.',
        'Someone watching from far away would see something different: your clock slowing down, your image growing redder and dimmer, until you faded from view just outside the horizon.',
      ],
    },
    ar: {
      q: 'ماذا يحدث لو سقطت في ثقب أسود؟',
      short: 'يعتمد ذلك على حجمه. الصغير يمزقك قبل أن تبلغ حافته، أما العملاق فقد تعبر حافته دون أن تشعر، لكنك لن تعود أبدًا.',
      body: [
        'يكمن الخطر في فرق الجاذبية بين قدميك ورأسك. فقرب ثقب أسود كتلته بضعة أضعاف كتلة الشمس يمطّك هذا الفرق إلى خيط رفيع قبل أفق الحدث بكثير. ويسمي الفيزيائيون ذلك فعلًا «التمدد السباغيتي».',
        'أما عند حافة ثقب أسود فائق الكتلة، كالذي في مركز درب التبانة، فيكون التمدد ضعيفًا. ستعبر الحافة دون أن تشعر بشيء خاص، ولا يحدث التمزق إلا لاحقًا في الداخل.',
        'ومن يراقبك من بعيد يرى شيئًا مختلفًا: ساعتك تبطئ، وصورتك تزداد احمرارًا وخفوتًا حتى تختفي قرب الأفق.',
      ],
    },
  },
  {
    slug: 'how-old-is-the-universe', topic: 'universe', sources: ['planck'], more: ['/big-bang', '/cosmology', '/tools/redshift-calculator'],
    en: {
      q: 'How old is the universe?',
      short: 'About 13.8 billion years. The best measurement, from the Planck space telescope, is accurate to within about 1%.',
      body: [
        'Planck mapped the oldest light in the universe, released some 380,000 years after the Big Bang. The pattern of warmer and cooler spots in it depends on what the universe is made of and how fast it grows, and from those its age can be worked out.',
        'Other evidence agrees. The oldest stars we know are a little younger than this, as they should be.',
        'One question is still open. Measurements of nearby galaxies suggest that the universe is expanding slightly faster than Planck’s map implies. Astronomers are trying to find out whether that points to a mistake or to new physics.',
      ],
    },
    ar: {
      q: 'كم عمر الكون؟',
      short: 'نحو 13.8 مليار سنة. وأفضل قياس له، من تلسكوب «بلانك» الفضائي، دقيق في حدود 1٪ تقريبًا.',
      body: [
        'رسم «بلانك» خريطة لأقدم ضوء في الكون، وقد انطلق بعد نحو 380 ألف سنة من الانفجار العظيم. ويعتمد نمط البقع الأدفأ والأبرد فيه على مكونات الكون وسرعة توسعه، ومنها يمكن حساب عمره.',
        'وتتفق أدلة أخرى مع ذلك: فأقدم النجوم المعروفة أصغر عمرًا من الكون بقليل، كما ينبغي.',
        'ويبقى سؤال مفتوح: تشير قياسات المجرات القريبة إلى أن الكون يتوسع أسرع قليلًا مما توحي به خريطة «بلانك». ويحاول الفلكيون معرفة ما إذا كان ذلك خطأ في القياس أم فيزياء جديدة.',
      ],
    },
  },
  {
    slug: 'what-is-the-universe-expanding-into', topic: 'universe', sources: ['planck', 'galaxies'], more: ['/cosmology', '/dark-energy', '/tools/redshift-calculator'],
    en: {
      q: 'What is the universe expanding into?',
      short: 'As far as we know, nothing. Space itself is growing between the galaxies; it doesn’t need somewhere to grow into.',
      body: [
        'It helps to think of raisins in rising dough. As the dough swells, every raisin sees all the others move away, and none of them is at the centre. The comparison has one flaw: a loaf has an edge and a kitchen around it. As far as anyone can tell, the universe has neither.',
        'Expansion only wins over very large distances. Galaxies, the Solar System and your body are held together by stronger forces and don’t grow.',
        'We can see only a part of the universe, about 46 billion light-years in every direction. What lies beyond is probably more of the same, but we can’t check.',
      ],
    },
    ar: {
      q: 'إلى أين يتوسع الكون؟',
      short: 'بحسب ما نعرفه، إلى لا شيء. فالفضاء نفسه يكبر بين المجرات، ولا يحتاج إلى مكان يتوسع فيه.',
      body: [
        'تخيّل حبات زبيب في عجين ينتفخ: كل حبة ترى الأخريات تبتعد عنها، ولا توجد واحدة في المركز. لكن في التشبيه عيبًا واحدًا: للرغيف حافة ومطبخ حوله، أما الكون فلا يبدو أن له أيًا منهما.',
        'لا يظهر التوسع إلا عبر مسافات هائلة. فالمجرات والنظام الشمسي وجسمك تمسكها قوى أشد، ولا تتوسع.',
        'ونحن لا نرى إلا جزءًا من الكون يمتد نحو 46 مليار سنة ضوئية في كل اتجاه. والأرجح أن ما وراءه يشبهه، لكن لا يمكننا التحقق.',
      ],
    },
  },
  {
    slug: 'is-there-life-on-other-planets', topic: 'universe', sources: ['lifeSearch', 'exoplanets'], more: ['/astrobiology', '/habitable-zone', '/exoplanets'],
    en: {
      q: 'Is there life on other planets?',
      short: 'We haven’t found any yet. But we have only begun to look, and there are several promising places.',
      body: [
        'In our own Solar System, Mars had rivers and lakes billions of years ago, and rovers are collecting rocks that might hold traces of ancient microbes. Jupiter’s moon Europa and Saturn’s moon Enceladus hide salty oceans under their ice.',
        'Around other stars, more than 6,000 planets have been confirmed. A few are about the size of Earth and at a distance from their star where water could be liquid. Telescopes such as James Webb can search the air of some of them for gases that life might make.',
        'A gas alone wouldn’t prove anything, because many have natural sources. Claims of life need several kinds of evidence, and so far none has passed that test.',
      ],
    },
    ar: {
      q: 'هل توجد حياة على كواكب أخرى؟',
      short: 'لم نعثر على أي منها حتى الآن. لكننا بدأنا البحث للتو، وهناك أماكن عدة واعدة.',
      body: [
        'في نظامنا الشمسي كانت على المريخ أنهار وبحيرات قبل مليارات السنين، وتجمع المركبات الجوالة صخورًا قد تحمل آثار ميكروبات قديمة. ويخفي قمرا «أوروبا» التابع للمشتري و«إنسيلادوس» التابع لزحل محيطات مالحة تحت الجليد.',
        'وحول النجوم الأخرى تأكد وجود أكثر من 6,000 كوكب. وبعضها قريب من حجم الأرض ويبعد عن نجمه مسافة تسمح بوجود الماء سائلًا. وتستطيع تلسكوبات مثل «جيمس ويب» فحص أجواء بعضها بحثًا عن غازات قد تنتجها الحياة.',
        'لكن وجود غاز واحد لا يثبت شيئًا، فلكثير من الغازات مصادر طبيعية. ويحتاج إثبات الحياة إلى أنواع متعددة من الأدلة، ولم يجتز أي اكتشاف هذا الاختبار بعد.',
      ],
    },
  },
  {
    slug: 'why-is-pluto-not-a-planet', topic: 'solar-system', sources: ['dwarfPlanets', 'plutoFacts'], more: ['/pluto', '/dwarf-planets', '/eris', '/kuiper-belt'],
    en: {
      q: 'Why is Pluto no longer a planet?',
      short: 'Because it shares its part of space with many similar objects. In 2006 astronomers agreed that a planet must have cleared its orbit, and Pluto hasn’t.',
      body: [
        'The International Astronomical Union set three conditions. A planet must orbit the Sun, be heavy enough to have pulled itself into a round shape, and have cleared the area around its orbit. Pluto meets the first two, so it is called a dwarf planet.',
        'The decision came after other worlds were found beyond Neptune. One of them, Eris, has more mass than Pluto. Either the list of planets had to grow, perhaps by dozens, or the definition had to be made clear.',
        'Not everyone agrees, and some planetary scientists prefer a definition based only on the object itself. Pluto hasn’t changed either way: New Horizons found mountains of ice and a heart-shaped glacier there in 2015.',
      ],
    },
    ar: {
      q: 'لماذا لم يعد بلوتو كوكبًا؟',
      short: 'لأنه يشارك منطقته من الفضاء أجسامًا كثيرة مشابهة. ففي 2006 اتفق الفلكيون على أن الكوكب يجب أن يكون قد أخلى مداره، وبلوتو لم يفعل.',
      body: [
        'وضع الاتحاد الفلكي الدولي ثلاثة شروط: أن يدور الجسم حول الشمس، وأن تكون كتلته كافية ليصبح كروي الشكل، وأن يكون قد أخلى المنطقة المحيطة بمداره. ويحقق بلوتو الشرطين الأولين فقط، لذلك يسمى «كوكبًا قزمًا».',
        'جاء القرار بعد اكتشاف عوالم أخرى وراء نبتون، منها «إيريس» الذي تفوق كتلته كتلة بلوتو. فكان لا بد إما أن تطول قائمة الكواكب، ربما بالعشرات، أو أن يصبح التعريف واضحًا.',
        'ولا يوافق الجميع على ذلك، إذ يفضل بعض العلماء تعريفًا يعتمد على الجسم نفسه فقط. وبلوتو لم يتغير في الحالين: فقد وجدت مركبة «نيو هورايزنز» فيه عام 2015 جبالًا من الجليد ونهرًا جليديًا على شكل قلب.',
      ],
    },
  },
  {
    slug: 'why-do-we-see-only-one-side-of-the-moon', topic: 'solar-system', sources: ['moonFacts'], more: ['/moon', '/moon-phases', '/myths-vs-facts'],
    en: {
      q: 'Why do we see only one side of the Moon?',
      short: 'Because the Moon turns once in exactly the time it takes to go around Earth, so the same face always points at us.',
      body: [
        'This isn’t luck. Earth’s gravity pulls slightly harder on the near side of the Moon than on the far side. Over a long time that pull slowed the Moon’s spin until the two matched. Most large moons in the Solar System are locked to their planets in the same way.',
        'The far side isn’t the dark side. It gets just as much sunlight: at new Moon, when we see nothing, the far side is fully lit.',
        'The Moon also appears to rock a little as it goes around, so over time we get to see about 59% of its surface. The rest was first seen in 1959, in pictures from the Soviet probe Luna 3.',
      ],
    },
    ar: {
      q: 'لماذا نرى وجهًا واحدًا فقط من القمر؟',
      short: 'لأن القمر يدور حول نفسه مرة واحدة في المدة نفسها التي يدور فيها حول الأرض، فيبقى الوجه نفسه نحونا.',
      body: [
        'ليس ذلك مصادفة. فجاذبية الأرض تشد الجانب القريب من القمر أكثر قليلًا من الجانب البعيد، ومع الزمن أبطأ هذا الشد دوران القمر حتى تساوت المدتان. ومعظم الأقمار الكبيرة في النظام الشمسي مقيدة بكواكبها بالطريقة نفسها.',
        'والجانب البعيد ليس مظلمًا، فهو يتلقى القدر نفسه من ضوء الشمس. وعند المحاق، حين لا نرى شيئًا، يكون الجانب البعيد مضاءً بالكامل.',
        'ويبدو القمر كأنه يتأرجح قليلًا أثناء دورانه، فنرى مع الوقت نحو 59٪ من سطحه. أما الباقي فشوهد أول مرة عام 1959 في صور المسبار السوفييتي «لونا 3».',
      ],
    },
  },
  {
    slug: 'what-is-the-closest-star-to-earth', topic: 'stars', sources: ['gaia', 'stars'], more: ['/proxima-centauri', '/universe#stars', '/stars', '/questions/what-is-a-light-year'],
    en: {
      q: 'What is the closest star to Earth?',
      short: 'The Sun. After it comes Proxima Centauri, about 4.24 light-years away, which is too faint to see without a telescope.',
      body: [
        'Proxima Centauri is a small, cool red star. It belongs to a group of three: the other two, Alpha Centauri A and B, are about 4.4 light-years away and look to the eye like a single bright star in the southern sky.',
        'At least one planet circles Proxima. It has a mass similar to Earth’s and receives a similar amount of warmth, but its star often flares, which may make life there hard.',
        'Close is relative. Voyager 1, one of the fastest objects ever sent out, would need more than 70,000 years to cover that distance.',
      ],
    },
    ar: {
      q: 'ما أقرب نجم إلى الأرض؟',
      short: 'الشمس. يليها «بروكسيما سنتوري» على بعد نحو 4.24 سنة ضوئية، وهو أخفت من أن يُرى دون تلسكوب.',
      body: [
        '«بروكسيما سنتوري» نجم أحمر صغير وبارد نسبيًا، ينتمي إلى مجموعة من ثلاثة نجوم. أما الآخران، «ألفا سنتوري أ» و«ب»، فيبعدان نحو 4.4 سنة ضوئية ويبدوان للعين نجمًا واحدًا لامعًا في السماء الجنوبية.',
        'يدور حول «بروكسيما» كوكب واحد على الأقل، كتلته قريبة من كتلة الأرض ويتلقى دفئًا مشابهًا، لكن نجمه كثير التوهجات، وقد يجعل ذلك الحياة عليه صعبة.',
        'و«أقرب» كلمة نسبية: فمركبة «فوياجر 1»، وهي من أسرع ما أطلقه البشر، تحتاج إلى أكثر من 70,000 سنة لقطع هذه المسافة.',
      ],
    },
  },
  {
    slug: 'how-many-planets-are-there', topic: 'universe', sources: ['exoplanets', 'dwarfPlanets'], more: ['/exoplanets', '/planets', '/universe#stars'],
    en: {
      q: 'How many planets are there?',
      short: 'Eight in our Solar System, and more than 6,000 confirmed around other stars. In our galaxy alone there are probably more planets than stars.',
      body: [
        'The eight, in order from the Sun, are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. Five more worlds are officially recognised as dwarf planets: Ceres, Pluto, Haumea, Makemake and Eris.',
        'Most planets around other stars were found by watching a star dim slightly as a planet passes in front of it. The method only works when the orbit happens to be edge-on to us, so for every planet found there are many more we miss.',
        'Taking that into account, astronomers estimate that the Milky Way holds at least 100 billion planets. That is an estimate from samples, not a count.',
      ],
    },
    ar: {
      q: 'كم عدد الكواكب؟',
      short: 'ثمانية في نظامنا الشمسي، وأكثر من 6,000 كوكب مؤكد حول نجوم أخرى. وفي مجرتنا وحدها قد يفوق عدد الكواكب عدد النجوم.',
      body: [
        'الثمانية بالترتيب من الشمس: عطارد، الزهرة، الأرض، المريخ، المشتري، زحل، أورانوس، نبتون. وهناك خمسة عوالم معترف بها رسميًا ككواكب قزمة: سيريس وبلوتو وهاوميا وماكيماكي وإيريس.',
        'اكتُشفت معظم الكواكب حول النجوم الأخرى بمراقبة خفوت طفيف في ضوء النجم حين يمر الكوكب أمامه. ولا تنجح الطريقة إلا إذا رأينا المدار من حافته، لذلك يفوتنا كثير من الكواكب مقابل كل كوكب نجده.',
        'وبأخذ ذلك في الحسبان يقدّر الفلكيون أن في درب التبانة 100 مليار كوكب على الأقل. وهذا تقدير مبني على عينات، لا عدّ مباشر.',
      ],
    },
  },
  {
    slug: 'why-is-mars-red', topic: 'solar-system', live: 'mars', sources: ['marsFacts'], more: ['/mars', '/universe#mars', '/questions/how-long-does-it-take-to-get-to-mars'],
    en: {
      q: 'Why is Mars red?',
      short: 'Its dust is full of rust. Iron in the rocks has combined with oxygen, and wind spreads the fine red powder over the whole planet.',
      body: [
        'The red layer is thin in many places. Where rovers have drilled a few centimetres down, the rock is often grey or bluish.',
        'How the iron rusted is still being studied. Water was probably involved, since Mars had rivers and lakes in its youth, but slow reactions with the thin air may have played a part too.',
        'Dust in the air also colours the sky, which is a butterscotch shade by day. Around sunset the area near the Sun turns blue, the opposite of what happens on Earth.',
      ],
    },
    ar: {
      q: 'لماذا لون المريخ أحمر؟',
      short: 'لأن غباره مليء بالصدأ. فقد اتحد الحديد في صخوره بالأكسجين، وتنشر الرياح هذا المسحوق الأحمر الناعم على الكوكب كله.',
      body: [
        'الطبقة الحمراء رقيقة في أماكن كثيرة. وحيث حفرت المركبات الجوالة بضعة سنتيمترات ظهر الصخر رماديًا أو مائلًا إلى الزرقة.',
        'ما زال العلماء يدرسون كيف صدئ الحديد. والأرجح أن للماء دورًا، فقد كانت على المريخ أنهار وبحيرات في شبابه، وربما أسهمت أيضًا تفاعلات بطيئة مع هوائه الرقيق.',
        'ويلوّن الغبار السماء كذلك، فتبدو نهارًا بلون الكراميل. وعند الغروب تصبح المنطقة القريبة من الشمس زرقاء، على عكس ما يحدث على الأرض.',
      ],
    },
  },
  {
    slug: 'what-is-a-light-year', topic: 'universe', sources: ['bipm'], more: ['/play/light-speed', '/tools/redshift-calculator', '/universe'],
    en: {
      q: 'What is a light-year, and how long is it?',
      short: 'It is a distance, not a time: how far light travels in one year, about 9.46 trillion km.',
      body: [
        'Light moves at exactly 299,792.458 km a second. Multiply that by the number of seconds in a year and you get 9.46 million million kilometres.',
        'The unit keeps numbers manageable. The nearest star after the Sun is 4.24 light-years away, the Milky Way is about 100,000 light-years across, and the Andromeda galaxy is about 2.5 million light-years away.',
        'It also tells you how old the view is. We see Andromeda as it was 2.5 million years ago, before there were people like us.',
      ],
    },
    ar: {
      q: 'ما هي السنة الضوئية وكم تساوي؟',
      short: 'هي مسافة لا زمن: المسافة التي يقطعها الضوء في سنة واحدة، أي نحو 9.46 تريليون كم.',
      body: [
        'يتحرك الضوء بسرعة 299,792.458 كم في الثانية بالضبط. وبضربها في عدد ثواني السنة نحصل على نحو 9.46 مليون مليون كيلومتر.',
        'تجعل هذه الوحدة الأرقام سهلة: أقرب نجم بعد الشمس يبعد 4.24 سنة ضوئية، وعرض درب التبانة نحو 100,000 سنة ضوئية، وتبعد مجرة أندروميدا نحو 2.5 مليون سنة ضوئية.',
        'وهي تخبرك أيضًا بعمر ما تراه: فنحن نرى أندروميدا كما كانت قبل 2.5 مليون سنة، قبل وجود بشر مثلنا.',
      ],
    },
  },
  {
    slug: 'when-will-the-sun-die', topic: 'stars', sources: ['sunFacts', 'stars'], more: ['/sun', '/red-giants', '/white-dwarfs'],
    en: {
      q: 'When will the Sun die?',
      short: 'In about 5 billion years it will run out of hydrogen in its core. Earth will become too hot for life long before that.',
      body: [
        'The Sun is about 4.6 billion years old and roughly halfway through its steady life. When the hydrogen in its core is used up, it will swell into a red giant, probably swallowing Mercury and Venus and perhaps Earth.',
        'It won’t explode, because it is too light for that. It will shed its outer layers as a glowing cloud and leave behind a white dwarf, about the size of Earth, that cools for billions of years.',
        'The Sun is slowly brightening all the time. In something like a billion years it is expected to be hot enough to dry out our oceans.',
      ],
    },
    ar: {
      q: 'متى ستموت الشمس؟',
      short: 'بعد نحو 5 مليارات سنة ينفد الهيدروجين من قلبها. لكن الأرض ستصبح أشد حرارة من أن تحتمل الحياة قبل ذلك بكثير.',
      body: [
        'عمر الشمس نحو 4.6 مليار سنة، وهي تقريبًا في منتصف حياتها المستقرة. وحين ينفد الهيدروجين من قلبها ستنتفخ لتصبح «عملاقًا أحمر»، فتبتلع على الأرجح عطارد والزهرة وربما الأرض.',
        'ولن تنفجر لأن كتلتها أقل من أن تسمح بذلك. ستتخلص من طبقاتها الخارجية على شكل سحابة متوهجة، وتترك وراءها «قزمًا أبيض» بحجم الأرض تقريبًا يبرد على مدى مليارات السنين.',
        'ويزداد سطوع الشمس ببطء طوال الوقت. ومن المتوقع بعد نحو مليار سنة أن تصبح حرارتها كافية لتجفيف محيطاتنا.',
      ],
    },
  },
  {
    slug: 'is-there-sound-in-space', topic: 'travel', sources: ['station', 'galaxies'], more: ['/myths-vs-facts', '/interstellar-medium', '/life-in-space'],
    en: {
      q: 'Can you hear sound in space?',
      short: 'No. Sound needs something to travel through, and space is almost empty. Explosions in space would be silent.',
      body: [
        'Sound is a wave passed from one particle to the next. Between the planets there are only a few particles in each cubic centimetre, far too few to carry anything an ear could pick up.',
        'Astronauts outside the station talk by radio, because radio waves, like light, need no air. If two astronauts touched helmets, they could hear each other directly through the material.',
        'The “sounds of space” you can find online are usually other signals turned into sound, such as radio waves or changes in brightness. NASA has also shifted up the pitch of real pressure waves in the hot gas of the Perseus galaxy cluster, which are far too low for us to hear.',
      ],
    },
    ar: {
      q: 'هل يمكن سماع الصوت في الفضاء؟',
      short: 'لا. يحتاج الصوت إلى وسط ينتقل فيه، والفضاء شبه فارغ. ولذلك تكون الانفجارات في الفضاء صامتة.',
      body: [
        'الصوت موجة تنتقل من جسيم إلى آخر. وبين الكواكب لا يوجد سوى جسيمات قليلة في كل سنتيمتر مكعب، وهي أقل بكثير من أن تنقل شيئًا تسمعه الأذن.',
        'يتحدث الرواد خارج المحطة باللاسلكي، لأن موجات الراديو لا تحتاج إلى هواء، مثلها مثل الضوء. ولو تلامست خوذتا رائدين لسمع كل منهما الآخر مباشرة عبر مادة الخوذة.',
        'أما «أصوات الفضاء» المنتشرة على الإنترنت فهي غالبًا إشارات أخرى حُوّلت إلى صوت، مثل موجات الراديو أو تغيرات السطوع. وقد رفعت ناسا أيضًا طبقة موجات ضغط حقيقية في الغاز الساخن لعنقود مجرات «فرساوس»، وهي أخفض بكثير مما نستطيع سماعه.',
      ],
    },
  },
  {
    slug: 'where-does-space-begin', topic: 'travel', sources: ['station'], more: ['/space-stations', '/earth', '/space-technology'],
    en: {
      q: 'Where does space begin?',
      short: 'There is no sharp edge. The most widely used line is 100 km above sea level, called the Kármán line. The United States often uses 80 km.',
      body: [
        'The air gets thinner with height but never quite stops. The 100 km figure is a round number for the region where the air becomes too thin for wings to hold up an aircraft.',
        'For comparison, airliners fly at about 11 km, and the International Space Station circles at about 400 km. It still meets enough air up there to slow it down, so it has to be pushed back up from time to time.',
        'If you could drive straight up at motorway speed, you would be in space in about an hour.',
      ],
    },
    ar: {
      q: 'أين يبدأ الفضاء؟',
      short: 'لا توجد حافة حادة. والخط الأكثر استخدامًا هو 100 كم فوق سطح البحر ويسمى «خط كارمان»، بينما تعتمد الولايات المتحدة غالبًا 80 كم.',
      body: [
        'يرقّ الهواء كلما ارتفعنا لكنه لا ينتهي فجأة. ورقم 100 كم رقم مدوّر للمنطقة التي يصبح فيها الهواء أرق من أن يحمل طائرة بأجنحتها.',
        'وللمقارنة، تحلق طائرات الركاب على نحو 11 كم، وتدور محطة الفضاء الدولية على نحو 400 كم. وهناك ما زال يوجد هواء يكفي لإبطائها، فيجب دفعها إلى أعلى من حين لآخر.',
        'ولو استطعت القيادة إلى أعلى مباشرة بسرعة الطريق السريع لوصلت إلى الفضاء في نحو ساعة.',
      ],
    },
  },
  {
    slug: 'why-is-venus-hotter-than-mercury', topic: 'solar-system', live: 'venus', sources: ['venusFacts', 'planetSheet'], more: ['/venus', '/mercury', '/planet-comparison'],
    en: {
      q: 'Why is Venus hotter than Mercury?',
      short: 'Its thick air traps heat. Venus is about 465 °C day and night, hotter than Mercury even though it is almost twice as far from the Sun.',
      body: [
        'The atmosphere of Venus is over 90% carbon dioxide and presses down about 92 times harder than ours. Sunlight that reaches the ground is turned into heat, and the gas stops most of that heat from escaping. It is the greenhouse effect at its most extreme.',
        'Mercury has almost no air, so nothing holds the warmth. Its surface reaches about 430 °C by day and falls to about −180 °C at night.',
        'Venus may once have been milder. Scientists study it partly to understand how a planet so similar to Earth in size turned out so differently.',
      ],
    },
    ar: {
      q: 'لماذا الزهرة أشد حرارة من عطارد؟',
      short: 'لأن غلافها الجوي السميك يحبس الحرارة. تبلغ حرارة الزهرة نحو 465 درجة مئوية ليلًا ونهارًا، رغم أن بعدها عن الشمس ضعف بعد عطارد تقريبًا.',
      body: [
        'يتكون غلاف الزهرة بأكثر من 90٪ من ثاني أكسيد الكربون، وضغطه أعلى بنحو 92 مرة من ضغط هوائنا. يتحول ضوء الشمس الواصل إلى السطح إلى حرارة يمنع الغاز معظمها من الإفلات. إنه تأثير الدفيئة في أقصى صوره.',
        'أما عطارد فلا يكاد يملك هواء، فلا شيء يحفظ دفئه. تصل حرارة سطحه إلى نحو 430 درجة نهارًا وتهبط إلى نحو 180 درجة تحت الصفر ليلًا.',
        'وربما كانت الزهرة ألطف في الماضي. ويدرسها العلماء لأسباب منها فهم كيف انتهى كوكب قريب من حجم الأرض إلى هذا الاختلاف.',
      ],
    },
  },
  {
    slug: 'what-causes-the-northern-lights', topic: 'solar-system', sources: ['auroras'], more: ['/space-weather', '/solar-wind', '/solar-flares'],
    en: {
      q: 'What causes the northern lights?',
      short: 'Particles guided by Earth’s magnetic field hit gases high in the air and make them glow. The energy comes from the Sun.',
      body: [
        'The Sun sends out a constant stream of charged particles, the solar wind. Earth’s magnetic field turns most of it aside, but stores some of its energy and sends electrons racing down towards the areas around the poles.',
        'The colour depends on the gas and the height. Oxygen gives green at around 100 to 150 km and red higher up. Nitrogen gives blue and purple.',
        'The same thing happens in the south. The lights are seen most often between about 65 and 70 degrees of magnetic latitude, for example in northern Norway, Iceland and Alaska. After a strong solar storm they can be seen much closer to the equator.',
      ],
    },
    ar: {
      q: 'ما سبب الشفق القطبي؟',
      short: 'جسيمات يوجهها المجال المغناطيسي للأرض تصطدم بغازات في أعالي الجو فتجعلها تتوهج. ومصدر الطاقة هو الشمس.',
      body: [
        'ترسل الشمس تيارًا دائمًا من الجسيمات المشحونة يسمى «الرياح الشمسية». يحرف المجال المغناطيسي للأرض معظمه، لكنه يختزن بعض طاقته ويدفع إلكترونات مسرعة نحو المناطق المحيطة بالقطبين.',
        'يعتمد اللون على الغاز والارتفاع: يعطي الأكسجين الأخضر على ارتفاع 100 إلى 150 كم تقريبًا، والأحمر أعلى من ذلك، ويعطي النيتروجين الأزرق والبنفسجي.',
        'ويحدث الشيء نفسه في الجنوب. ويُرى الشفق غالبًا بين خطي عرض مغناطيسيين 65 و70 درجة تقريبًا، كما في شمال النرويج وآيسلندا وألاسكا. وبعد عاصفة شمسية قوية قد يُرى أقرب بكثير إلى خط الاستواء.',
      ],
    },
  },
  {
    slug: 'how-many-stars-are-there', topic: 'stars', sources: ['gaia', 'galaxies'], more: ['/stars', '/galaxies', '/tonight'],
    en: {
      q: 'How many stars are there in the sky?',
      short: 'You can see up to about 4,500 at once from a very dark place. The Milky Way has 100 to 400 billion, and the universe far more than anyone can count.',
      body: [
        'Around 9,000 stars are bright enough to see without a telescope, but half of them are always below your horizon. From a city you may see only a few dozen.',
        'Counting the Milky Way is hard, because dust hides much of it and most stars are small and faint. The Gaia space telescope has measured nearly two billion, around 1% of the total.',
        'Beyond our galaxy there are at least hundreds of billions more. Estimates of the number of stars in the observable universe run to about 10²² to 10²⁴, a one followed by 22 to 24 zeros.',
      ],
    },
    ar: {
      q: 'كم عدد النجوم في السماء؟',
      short: 'يمكنك رؤية نحو 4,500 نجم في آن واحد من مكان شديد الظلمة. وفي درب التبانة 100 إلى 400 مليار نجم، أما في الكون فأكثر مما يمكن عدّه.',
      body: [
        'هناك نحو 9,000 نجم لامع بما يكفي لرؤيته دون تلسكوب، لكن نصفها دائمًا تحت الأفق. ومن داخل مدينة قد لا ترى إلا بضع عشرات.',
        'ومن الصعب عدّ نجوم درب التبانة، لأن الغبار يحجب كثيرًا منها ومعظمها صغير وخافت. وقد قاس تلسكوب «غايا» الفضائي نحو ملياري نجم، أي قرابة 1٪ من المجموع.',
        'وخارج مجرتنا مئات المليارات من المجرات على الأقل. وتتراوح تقديرات عدد النجوم في الكون المرئي بين 10²² و10²⁴، أي واحد أمامه 22 إلى 24 صفرًا.',
      ],
    },
  },
  {
    slug: 'do-you-age-slower-in-space', topic: 'travel', sources: ['twins', 'station'], more: ['/tools/time-dilation-calculator', '/time-dilation', '/life-in-space'],
    en: {
      q: 'Do you age slower in space?',
      short: 'Yes, but by very little. After six months on the space station, astronauts are about 0.005 seconds younger than if they had stayed at home.',
      body: [
        'Two effects pull in opposite directions. The station moves at about 7.7 km a second, and moving clocks run slow. It is also higher up, where gravity is slightly weaker and clocks run a little faster. At this height, speed wins.',
        'For satellite navigation it is the other way round. Those satellites are much higher, so their clocks run fast by about 38 millionths of a second a day. The system corrects for this, or positions would drift by kilometres.',
        'The body is another matter. Weightlessness weakens muscles and bones and changes the eyes and blood flow, so in some ways a long stay feels like ageing faster. Most of it recovers after the return.',
      ],
    },
    ar: {
      q: 'هل يتقدم العمر أبطأ في الفضاء؟',
      short: 'نعم، لكن بقدر ضئيل جدًا. فبعد ستة أشهر في محطة الفضاء يكون الرواد أصغر بنحو 0.005 ثانية مما لو بقوا على الأرض.',
      body: [
        'هناك تأثيران متعاكسان. تتحرك المحطة بسرعة نحو 7.7 كم في الثانية، والساعات المتحركة تبطئ. لكنها أيضًا أعلى، حيث الجاذبية أضعف قليلًا فتسرع الساعات قليلًا. وعلى هذا الارتفاع يغلب تأثير السرعة.',
        'أما أقمار الملاحة فالعكس صحيح: هي أعلى بكثير، فتسبق ساعاتها بنحو 38 جزءًا من مليون من الثانية كل يوم. ويصحح النظام ذلك، وإلا لانحرفت المواقع بكيلومترات.',
        'والجسم شأن آخر: فانعدام الوزن يضعف العضلات والعظام ويؤثر في العينين وتدفق الدم، فتبدو الإقامة الطويلة من بعض النواحي كأنها شيخوخة أسرع. ويتعافى معظم ذلك بعد العودة.',
      ],
    },
  },
  {
    slug: 'why-does-the-moon-turn-red', topic: 'solar-system', sources: ['eclipses'], more: ['/calendar/total-lunar-eclipse-december-2028', '/calendar', '/moon'],
    en: {
      q: 'Why does the Moon turn red during an eclipse?',
      short: 'Because the only sunlight reaching it has passed through Earth’s air, which lets red light through and scatters blue away.',
      body: [
        'In a total lunar eclipse Earth moves exactly between the Sun and the Moon. Direct sunlight is blocked, but a ring of air around Earth bends some light into the shadow. It is the glow of every sunrise and sunset on Earth at once.',
        'How red the Moon gets depends on our air. After a large volcanic eruption, or with a lot of dust about, it can turn very dark.',
        'There isn’t an eclipse every month, because the Moon’s orbit is tilted by about five degrees. Usually the full Moon passes above or below Earth’s shadow.',
      ],
    },
    ar: {
      q: 'لماذا يصبح القمر أحمر أثناء الخسوف؟',
      short: 'لأن ضوء الشمس الوحيد الذي يصل إليه يمر عبر هواء الأرض، الذي يسمح بمرور الأحمر ويبعثر الأزرق.',
      body: [
        'في الخسوف الكلي تقع الأرض بين الشمس والقمر تمامًا. فيُحجب ضوء الشمس المباشر، لكن حلقة الهواء المحيطة بالأرض تحني بعض الضوء إلى داخل الظل. إنه وهج كل شروق وغروب على الأرض في آن واحد.',
        'تعتمد درجة الحمرة على حالة هوائنا: فبعد ثوران بركاني كبير أو مع غبار كثيف قد يصبح القمر داكنًا جدًا.',
        'ولا يحدث الخسوف كل شهر لأن مدار القمر مائل بنحو خمس درجات، فيمر البدر عادةً فوق ظل الأرض أو تحته.',
      ],
    },
  },
  {
    slug: 'how-hot-is-the-sun', topic: 'stars', live: 'sun', sources: ['sunFacts'], more: ['/sun', '/stars', '/questions/when-will-the-sun-die'],
    en: {
      q: 'How hot is the Sun?',
      short: 'About 5,500 °C at the surface we see, and about 15 million °C at the centre.',
      body: [
        'The centre is so hot and dense that hydrogen is turned into helium. This fusion is what powers the Sun. It converts about four million tonnes of matter into energy every second.',
        'On the way out the temperature falls steadily, until it reaches the visible surface. Dark sunspots are areas about 1,500 °C cooler than their surroundings. They look black only by contrast.',
        'Then comes a puzzle. The thin outer atmosphere, the corona, is far hotter than the surface, at one to three million degrees. The Sun’s magnetic field must carry the energy up there, but how exactly is still being worked out.',
      ],
    },
    ar: {
      q: 'كم تبلغ درجة حرارة الشمس؟',
      short: 'نحو 5,500 درجة مئوية عند السطح الذي نراه، ونحو 15 مليون درجة في المركز.',
      body: [
        'المركز شديد الحرارة والكثافة إلى حد أن الهيدروجين يتحول فيه إلى هيليوم. وهذا الاندماج هو مصدر طاقة الشمس، إذ يحوّل نحو أربعة ملايين طن من المادة إلى طاقة كل ثانية.',
        'وفي الطريق إلى الخارج تنخفض الحرارة تدريجيًا حتى السطح المرئي. أما البقع الشمسية الداكنة فهي مناطق أبرد مما حولها بنحو 1,500 درجة، ولا تبدو سوداء إلا بالمقارنة.',
        'ثم يأتي لغز: الغلاف الخارجي الرقيق، أي الإكليل، أشد حرارة من السطح بكثير، إذ تبلغ حرارته من مليون إلى ثلاثة ملايين درجة. ولا بد أن المجال المغناطيسي للشمس ينقل الطاقة إلى هناك، لكن العلماء ما زالوا يدرسون كيف يحدث ذلك بالضبط.',
      ],
    },
  },
  {
    slug: 'how-many-moons-does-each-planet-have', topic: 'solar-system', sources: ['planetSheet', 'moonFacts'], more: ['/solar-system-moons', '/planets', '/jupiter', '/saturn'],
    en: {
      q: 'How many moons does each planet have?',
      short: 'Mercury and Venus have none, Earth has 1 and Mars 2. Saturn leads with more than 290 known, and Jupiter has more than 110.',
      body: [
        'Uranus has 29 and Neptune 16. The totals for the giant planets keep changing, because telescopes find ever smaller moons. These figures are from 2026, and Saturn’s alone has doubled in a few years.',
        'Most of those new moons are only a few kilometres wide. They are probably asteroids or comets that were captured long ago, or pieces of larger moons that were broken up.',
        'Just seven moons are really large: our own, Jupiter’s Io, Europa, Ganymede and Callisto, Saturn’s Titan, and Neptune’s Triton. Ganymede and Titan are wider than the planet Mercury.',
      ],
    },
    ar: {
      q: 'كم قمرًا لكل كوكب؟',
      short: 'لا أقمار لعطارد والزهرة، وللأرض قمر واحد وللمريخ قمران. ويتصدر زحل بأكثر من 290 قمرًا معروفًا، وللمشتري أكثر من 110.',
      body: [
        'لأورانوس 29 قمرًا ولنبتون 16. وتتغير أعداد أقمار الكواكب العملاقة باستمرار لأن التلسكوبات تكتشف أقمارًا أصغر فأصغر. هذه الأرقام من عام 2026، وقد تضاعف عدد أقمار زحل وحده خلال سنوات قليلة.',
        'ومعظم هذه الأقمار الجديدة لا يتجاوز عرضها بضعة كيلومترات. والأرجح أنها كويكبات أو مذنبات أُسرت منذ زمن بعيد، أو شظايا أقمار أكبر تحطمت.',
        'أما الأقمار الكبيرة حقًا فسبعة فقط: قمرنا، وأقمار المشتري آيو وأوروبا وغانيميد وكاليستو، وقمر زحل تيتان، وقمر نبتون تريتون. وغانيميد وتيتان أعرض من كوكب عطارد.',
      ],
    },
  },
  {
    slug: 'what-if-the-sun-disappeared', topic: 'solar-system', sources: ['sunFacts', 'planetSheet'], more: ['/play/light-speed', '/sun', '/questions/how-long-does-sunlight-take-to-reach-earth'],
    en: {
      q: 'What would happen if the Sun disappeared?',
      short: 'For about 8 minutes, nothing. Then the sky would go dark, and Earth would fly off in a straight line.',
      body: [
        'Neither light nor gravity travels faster than light. We would go on seeing the Sun, and going around it, until the news reached us.',
        'After that it would get cold. Within about a week the average temperature at the surface would drop below freezing, and within a year or so far below. The oceans would freeze from the top, but the ice would keep the deep water liquid for a very long time.',
        'Plants would stop growing at once. Some life could carry on for ages around hot springs on the sea floor, which run on Earth’s own heat. Happily, stars don’t simply vanish: this is only a thought experiment.',
      ],
    },
    ar: {
      q: 'ماذا سيحدث لو اختفت الشمس؟',
      short: 'لا شيء لمدة 8 دقائق تقريبًا. ثم تظلم السماء وتنطلق الأرض في خط مستقيم.',
      body: [
        'لا ينتقل الضوء ولا أثر الجاذبية أسرع من سرعة الضوء. ولذلك سنظل نرى الشمس وندور حولها إلى أن يصلنا الخبر.',
        'بعد ذلك يبدأ البرد. خلال أسبوع تقريبًا ينخفض متوسط حرارة السطح إلى ما دون التجمد، وخلال سنة أو نحوها إلى أقل من ذلك بكثير. وتتجمد المحيطات من أعلاها، لكن الجليد سيبقي المياه العميقة سائلة زمنًا طويلًا جدًا.',
        'وستتوقف النباتات عن النمو فورًا. أما بعض الكائنات فقد تستمر دهورًا حول الينابيع الحارة في قاع البحر، التي تعتمد على حرارة الأرض نفسها. ولحسن الحظ لا تختفي النجوم هكذا: هذه مجرد تجربة ذهنية.',
      ],
    },
  },
  {
    slug: 'can-humans-live-on-mars', topic: 'travel', live: 'mars', sources: ['marsFacts', 'station'], more: ['/mars', '/tools/weight-on-other-planets', '/questions/how-long-does-it-take-to-get-to-mars'],
    en: {
      q: 'Can humans live on Mars?',
      short: 'Not without bringing everything they need. The air can’t be breathed, the cold is extreme, and there is little protection from radiation.',
      body: [
        'The air is about 95% carbon dioxide, and its pressure is under 1% of ours. Without a pressure suit you would lose consciousness in seconds. The average temperature is about −65 °C.',
        'Mars has no global magnetic field and little air overhead, so more radiation reaches the ground. People would probably live under a thick layer of soil, or in natural lava tunnels.',
        'There is good news too. Mars has plenty of water ice, a day only 37 minutes longer than ours, and carbon dioxide from which oxygen can be made. The Perseverance rover has already done that on a small scale. Nobody knows yet how the body copes with years at 38% of Earth’s gravity.',
      ],
    },
    ar: {
      q: 'هل يستطيع البشر العيش على المريخ؟',
      short: 'لا، ما لم يحملوا معهم كل ما يحتاجون إليه. فالهواء لا يصلح للتنفس، والبرد شديد، والحماية من الإشعاع ضعيفة.',
      body: [
        'يتكون هواؤه من نحو 95٪ من ثاني أكسيد الكربون، وضغطه أقل من 1٪ من ضغط هوائنا. ومن دون بدلة ضغط يفقد الإنسان وعيه خلال ثوانٍ. ويبلغ متوسط الحرارة نحو 65 درجة تحت الصفر.',
        'وليس للمريخ مجال مغناطيسي شامل، وهواؤه رقيق، فيصل إلى سطحه إشعاع أكثر. والأرجح أن يعيش الناس تحت طبقة سميكة من التربة أو داخل أنفاق بركانية طبيعية.',
        'لكن هناك أخبارًا جيدة: في المريخ كثير من جليد الماء، ويومه أطول من يومنا بنحو 37 دقيقة فقط، ويمكن استخراج الأكسجين من ثاني أكسيد الكربون فيه. وقد فعلت مركبة «بيرسفيرنس» ذلك على نطاق صغير. ولا أحد يعلم بعد كيف يتحمل الجسم سنوات من جاذبية تعادل 38٪ من جاذبية الأرض.',
      ],
    },
  },
  {
    slug: 'how-big-is-the-universe', topic: 'universe', sources: ['planck', 'galaxies'], more: ['/universe#observable-universe', '/universe-structure', '/tools/redshift-calculator'],
    en: {
      q: 'How big is the universe?',
      short: 'The part we can see is about 93 billion light-years across. The whole may be far larger, or even endless.',
      body: [
        'That sounds impossible for a universe 13.8 billion years old. But space has kept expanding while the light was travelling. The regions whose oldest light reaches us today are now about 46 billion light-years away in every direction.',
        'We are at the centre only of what we can see, as you are at the centre of your own horizon at sea. Someone in a distant galaxy would be at the centre of a different view.',
        'Beyond that edge there is almost certainly more. Measurements show that space is flat, or very nearly, which fits a universe that goes on for ever. But flatness doesn’t prove it.',
      ],
    },
    ar: {
      q: 'كم يبلغ حجم الكون؟',
      short: 'يبلغ عرض الجزء الذي يمكننا رؤيته نحو 93 مليار سنة ضوئية. أما الكون كله فقد يكون أكبر بكثير، بل بلا نهاية.',
      body: [
        'يبدو ذلك مستحيلًا لكون عمره 13.8 مليار سنة. لكن الفضاء ظل يتوسع بينما كان الضوء في طريقه. فالمناطق التي يصلنا اليوم أقدم ضوئها أصبحت تبعد الآن نحو 46 مليار سنة ضوئية في كل اتجاه.',
        'ونحن في مركز ما نراه فقط، كما تكون أنت في مركز الأفق من حولك في البحر. ومن يعيش في مجرة بعيدة يكون في مركز مشهد آخر.',
        'ومن شبه المؤكد أن هناك المزيد وراء تلك الحافة. وتُظهر القياسات أن الفضاء مسطح أو قريب جدًا من ذلك، وهو ما يتفق مع كون لا نهاية له، لكنه لا يثبت ذلك.',
      ],
    },
  },
  {
    slug: 'why-do-stars-twinkle', topic: 'stars', sources: ['stars'], more: ['/tonight', '/telescopes', '/stars'],
    en: {
      q: 'Why do stars twinkle?',
      short: 'Because their light passes through moving air. Pockets of warmer and cooler air bend it this way and that, many times a second.',
      body: [
        'A star is so far away that it is only a point of light. The slightest bend moves the whole point or changes its brightness, and we see it as flickering. Near the horizon the light crosses more air, so stars there twinkle most and may even flash red and blue.',
        'Planets hardly twinkle. They are much closer, so through a telescope they are small discs. The light from different parts of the disc flickers at different moments and evens out. It is a handy way of telling the two apart.',
        'For astronomers twinkling is a nuisance, because it blurs pictures. That is why observatories are built on high mountains, why some telescopes change the shape of their mirrors hundreds of times a second to cancel it, and why others are sent into space.',
      ],
    },
    ar: {
      q: 'لماذا تتلألأ النجوم؟',
      short: 'لأن ضوءها يمر عبر هواء متحرك. فجيوب الهواء الأدفأ والأبرد تحنيه في اتجاهات مختلفة مرات كثيرة في الثانية.',
      body: [
        'النجم بعيد إلى حد أنه لا يبدو إلا نقطة ضوء. وأقل انحناء يحرّك النقطة كلها أو يغيّر سطوعها، فنراه وميضًا. وقرب الأفق يعبر الضوء هواءً أكثر، فتتلألأ النجوم هناك أكثر وقد تومض بالأحمر والأزرق.',
        'أما الكواكب فلا تكاد تتلألأ. فهي أقرب بكثير وتظهر في التلسكوب أقراصًا صغيرة، ويومض ضوء كل جزء من القرص في لحظة مختلفة فيتعادل الأثر. وهذه طريقة سهلة للتمييز بينهما.',
        'والتلألؤ مزعج للفلكيين لأنه يشوّش الصور. ولذلك تُبنى المراصد على جبال عالية، وتغيّر بعض التلسكوبات شكل مراياها مئات المرات في الثانية لإلغائه، ويُرسل بعضها الآخر إلى الفضاء.',
      ],
    },
  },
  {
    slug: 'what-is-the-biggest-star', topic: 'stars', sources: ['stars', 'gaia'], more: ['/stars', '/red-giants', '/supernovae'],
    en: {
      q: 'What is the biggest star?',
      short: 'Among the widest known are red supergiants such as UY Scuti and Stephenson 2-18, well over 1,000 times wider than the Sun. Their exact sizes are uncertain.',
      body: [
        'Put in the Sun’s place, a star like that would swallow Mercury, Venus, Earth and Mars, and reach out to about the orbit of Jupiter or beyond.',
        'There is no clear winner, for two reasons. The distances to these stars are hard to measure, and their outer layers are so thin that they have no sharp edge. New measurements regularly change the order.',
        'The widest stars aren’t the heaviest. The most massive one known, R136a1, has around 200 times the mass of the Sun, but is only some 40 times as wide. It is very hot and blue, and will live for just a few million years.',
      ],
    },
    ar: {
      q: 'ما أكبر نجم في الكون؟',
      short: 'من أعرض النجوم المعروفة عمالقة حمراء فائقة مثل «يو واي الدرع» و«ستيفنسون 2-18»، وعرضها يفوق عرض الشمس بأكثر من 1,000 مرة. وأحجامها الدقيقة غير مؤكدة.',
      body: [
        'لو وُضع نجم كهذا مكان الشمس لابتلع عطارد والزهرة والأرض والمريخ، وبلغ مدار المشتري تقريبًا أو تجاوزه.',
        'ولا يوجد فائز واضح لسببين: يصعب قياس المسافة إلى هذه النجوم، وطبقاتها الخارجية رقيقة إلى حد أنه لا حافة واضحة لها. وكثيرًا ما تغيّر القياسات الجديدة الترتيب.',
        'وأعرض النجوم ليست أثقلها. فأكبر النجوم المعروفة كتلة، R136a1، كتلته نحو 200 ضعف كتلة الشمس، لكن عرضه نحو 40 ضعف عرضها فقط. وهو شديد الحرارة أزرق اللون، ولن يعيش إلا بضعة ملايين من السنين.',
      ],
    },
  },
  {
    slug: 'how-fast-is-earth-moving', topic: 'solar-system', sources: ['planetSheet', 'galaxies'], more: ['/earth', '/tools/orbit-calculator', '/relativity'],
    en: {
      q: 'How fast is Earth moving?',
      short: 'Around the Sun, about 30 km every second, or 107,000 km/h. Earth also spins at up to 1,670 km/h.',
      body: [
        'The spin is fastest at the equator and falls to nothing at the poles. At the latitude of Cairo it is about 1,450 km/h, and in London about 1,040 km/h.',
        'The Solar System moves as well. It circles the centre of the Milky Way at about 220 to 240 km every second, and still needs around 230 million years to go round once.',
        'We feel none of this because the motion is smooth, and the ground, the air and everything around us share it. You notice only changes in speed, as in an aircraft that is calm in flight but not when it takes off.',
      ],
    },
    ar: {
      q: 'ما سرعة حركة الأرض؟',
      short: 'حول الشمس نحو 30 كم في الثانية، أي 107,000 كم في الساعة. وتدور الأرض حول نفسها بسرعة تصل إلى 1,670 كم في الساعة.',
      body: [
        'تبلغ سرعة الدوران حول النفس أقصاها عند خط الاستواء وتنعدم عند القطبين. وهي عند خط عرض القاهرة نحو 1,450 كم في الساعة، وفي لندن نحو 1,040.',
        'والنظام الشمسي يتحرك أيضًا، فهو يدور حول مركز درب التبانة بسرعة 220 إلى 240 كم في الثانية تقريبًا، ومع ذلك يحتاج إلى نحو 230 مليون سنة ليتم دورة واحدة.',
        'ولا نشعر بشيء من ذلك لأن الحركة سلسة، وتشاركنا فيها الأرض والهواء وكل ما حولنا. فنحن لا نلاحظ إلا تغير السرعة، كما في طائرة تبدو هادئة أثناء التحليق لكن ليس عند الإقلاع.',
      ],
    },
  },
]

export const QUESTIONS: Question[] = RAW.map((question) => {
  const es = QUESTIONS_ES[question.slug]
  const zh = QUESTIONS_ZH[question.slug]
  if (!es || !zh) throw new Error(`Missing Spanish or Chinese text for ${question.slug}`)
  return { ...question, es, zh }
})
export const findQuestion = (slug: string) => QUESTIONS.find((question) => question.slug === slug)
