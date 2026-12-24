import type { Reference } from './types.ts'

export const SOLAR_SYSTEM: Reference = {
  slug: 'solar-system', group: 'stars', explore: 'solar-system', lab: 'planets', checked: '2026-12-16',
  facts: [
    { label: { en: 'Age', ar: 'العمر' }, value: { en: '4.57 billion years', ar: '4.57 مليار سنة' }, note: { en: 'from the oldest solids in meteorites', ar: 'من أقدم المواد الصلبة في النيازك' } },
    { label: { en: 'Planets', ar: 'الكواكب' }, value: { en: '8', ar: '8' } },
    { label: { en: 'Recognised dwarf planets', ar: 'الكواكب القزمة المعترف بها' }, value: { en: '5', ar: '5' }, note: { en: 'Ceres, Pluto, Haumea, Makemake and Eris', ar: 'سيريس وبلوتو وهاوميا وماكيماكي وإيريس' } },
    { label: { en: 'Share of mass in the Sun', ar: 'نصيب الشمس من الكتلة' }, value: { en: '99.8%', ar: '99.8٪' } },
    { label: { en: 'Sunlight reaches Neptune after', ar: 'يصل ضوء الشمس إلى نبتون بعد' }, value: { en: '4 hours 11 minutes', ar: '4 ساعات و11 دقيقة' } },
    { label: { en: 'Nearest other star', ar: 'أقرب نجم آخر' }, value: { en: '4.25 light-years', ar: '4.25 سنة ضوئية' }, note: { en: 'Proxima Centauri', ar: 'بروكسيما سنتوري' } },
  ],
  leads: ['/sun', '/planets', '/moon', '/solar-system-moons', '/dwarf-planets', '/asteroids', '/asteroid-belt', '/comets', '/kuiper-belt', '/oort-cloud', '/journeys/understanding-orbits', '/exoplanets'],
  sources: [
    ['NASA: Planetary fact sheets', 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/'],
    ['NASA: Solar System', 'https://science.nasa.gov/solar-system/'],
    ['NASA: Dwarf planets', 'https://science.nasa.gov/dwarf-planets/'],
    ['NASA: Voyager', 'https://science.nasa.gov/mission/voyager/'],
  ],
  en: {
    title: 'The Solar System', kind: 'The Sun and everything that circles it',
    summary: 'The Solar System is one star, eight planets, hundreds of moons and countless smaller pieces of rock and ice, all held by the Sun’s gravity. It is nearly all empty space.',
    sections: [
      { title: 'Where it came from', body: ['About 4.6 billion years ago part of a cloud of gas and dust fell in on itself. Most of it became the Sun. The rest flattened into a spinning disc, where grains stuck together and grew into planets. That is why the planets all go round the same way, in nearly the same plane.'] },
      { title: 'Rock inside, giants outside', body: ['Close to the young Sun it was too warm for ice, so the planets there are small and made of rock and metal. Farther out, ice was plentiful, and the cores grew large enough to pull in gas: Jupiter and Saturn, then Uranus and Neptune.'] },
      { title: 'The small bodies', body: ['Rocky leftovers fill the asteroid belt between Mars and Jupiter, though all of them together weigh only about 3% as much as our Moon. Beyond Neptune lies the Kuiper Belt, with Pluto and thousands of icy worlds. Much farther out, a huge shell of comets called the Oort Cloud probably surrounds everything.'] },
      { title: 'Where it ends', body: ['That depends on what you count. Neptune’s orbit is 30 times as far from the Sun as Earth. The solar wind gives way to the gas between the stars at about 120 times, which Voyager 1 crossed in 2012. The Sun’s gravity still holds comets perhaps a light-year or more away.'] },
    ],
    maths: ['Kepler’s third law links them all: the square of the year equals the cube of the distance, in Earth years and Earth distances. For Jupiter, 5.20³ = 140.6 and 11.86² = 140.7.', 'If the Sun were one metre wide, Earth would be a 9 mm bead 108 metres away, Jupiter a 10 cm ball 560 metres away, and Neptune 3.2 km away.'],
    measured: ['The positions and masses of the planets, precisely enough to steer spacecraft.', 'The edge of the solar wind, by Voyager 1 and 2.'],
    inferred: ['How it formed, from meteorites, models, and discs seen around young stars.', 'The Oort Cloud, from the orbits of comets that arrive from very far away. Nobody has seen it.'],
    open: ['Whether a ninth planet circles far beyond Neptune. Some find hints in the orbits of small bodies; others think the hints come from where we looked.', 'How much the giant planets moved around early on.'],
  },
  ar: {
    title: 'النظام الشمسي', kind: 'الشمس وكل ما يدور حولها',
    summary: 'النظام الشمسي نجم واحد وثمانية كواكب ومئات الأقمار وما لا يُحصى من قطع الصخر والجليد، تمسكها كلها جاذبية الشمس. ومعظمه فضاء خالٍ.',
    sections: [
      { title: 'من أين جاء؟', body: ['قبل نحو 4.6 مليار سنة انهار جزء من سحابة من الغاز والغبار على نفسه. أصبح معظمه الشمس، وتفلطح الباقي إلى قرص دوّار التصقت فيه الحبيبات وكبرت حتى صارت كواكب. ولهذا تدور الكواكب كلها في الاتجاه نفسه وفي مستوى واحد تقريبًا.'] },
      { title: 'صخور في الداخل وعمالقة في الخارج', body: ['كان المكان القريب من الشمس الفتية أدفأ من أن يبقى فيه جليد، فجاءت كواكبه صغيرة من الصخر والمعدن. أما أبعد من ذلك فكان الجليد وفيرًا، وكبرت الأنوية حتى استطاعت جذب الغاز: المشتري وزحل، ثم أورانوس ونبتون.'] },
      { title: 'الأجرام الصغيرة', body: ['تملأ البقايا الصخرية حزام الكويكبات بين المريخ والمشتري، مع أن كتلتها مجتمعة لا تبلغ إلا نحو 3٪ من كتلة قمرنا. وخلف نبتون حزام كايبر، وفيه بلوتو وآلاف العوالم الجليدية. وأبعد من ذلك بكثير تحيط بكل شيء على الأرجح قشرة هائلة من المذنبات تسمى سحابة أورت.'] },
      { title: 'أين ينتهي؟', body: ['يتوقف ذلك على ما تقصده. مدار نبتون أبعد عن الشمس 30 مرة من الأرض. وتفسح الرياح الشمسية المجال للغاز بين النجوم عند نحو 120 مرة، وقد عبرت فوياجر 1 ذلك الحد عام 2012. أما جاذبية الشمس فما زالت تمسك مذنبات ربما على بعد سنة ضوئية أو أكثر.'] },
    ],
    maths: ['يربطها كلها قانون كبلر الثالث: مربع السنة يساوي مكعب البعد، بسنوات الأرض وبعدها. وللمشتري: 5.20³ = 140.6 و11.86² = 140.7.', 'لو كان عرض الشمس مترًا واحدًا لكانت الأرض خرزة قطرها 9 مم على بعد 108 أمتار، والمشتري كرة قطرها 10 سم على بعد 560 مترًا، ونبتون على بعد 3.2 كم.'],
    measured: ['مواقع الكواكب وكتلها، بدقة تكفي لتوجيه المركبات.', 'حد الرياح الشمسية، بمركبتي فوياجر 1 و2.'],
    inferred: ['كيف تكوّن، من النيازك والنماذج والأقراص المرصودة حول نجوم فتية.', 'سحابة أورت، من مدارات مذنبات تأتي من مسافات بعيدة جدًا. لم يرها أحد.'],
    open: ['هل يدور كوكب تاسع بعيدًا خلف نبتون؟ يجد بعضهم إشارات في مدارات الأجرام الصغيرة، ويرى آخرون أنها ناتجة عن الأماكن التي رصدناها فقط.', 'كم تنقّلت الكواكب العملاقة في البدايات؟'],
  },
}
