import type { Both } from './types.ts'
import { ALL_PICTURES, PICTURE_OF, type Picture } from './pictures.ts'

/** Photographs that changed how people see space, oldest first. Dates and circumstances from NASA's image library. */
export type Photograph = { year: string; title: Both; story: Both; picture: Picture }
import { PICTURE_I18N } from './pictureI18n.ts'
const p = (id: string, size: Picture['size'], kind: Picture['kind'], credit: string, en: string, ar: string): Picture => {
  const extra = PICTURE_I18N[id]
  if (!extra) throw new Error(`No Spanish or Chinese caption for ${id}`)
  return { id, size, kind, credit, en, ar, es: extra.es, zh: extra.zh }
}

export const PHOTOGRAPHS: Photograph[] = [
  {
    year: '1968', title: { en: 'Earthrise', ar: 'شروق الأرض' },
    picture: p('as08-14-2383', 'large', 'photo', 'NASA', 'Earth above the Moon’s horizon, from Apollo 8 on 24 December 1968.', 'الأرض فوق أفق القمر، من أبولو 8 في 24 ديسمبر 1968.'),
    story: { en: 'The first people to circle the Moon had gone to photograph craters. On their fourth time round, Bill Anders saw Earth coming up over the horizon and called for colour film. The picture is often credited with helping the environmental movement.', ar: 'ذهب أول من دار حول القمر لتصوير الفوهات. وفي الدورة الرابعة رأى بيل أندرس الأرض تطلع فوق الأفق فطلب فيلمًا ملونًا. وكثيرًا ما يُنسب إلى هذه الصورة فضل في نهضة الحركة البيئية.' },
  },
  {
    year: '1969', title: { en: 'A visitor on the Moon', ar: 'زائر على القمر' },
    picture: p('as11-40-5903', 'large', 'photo', 'NASA', 'Buzz Aldrin on the Moon, photographed by Neil Armstrong on 20 July 1969.', 'باز ألدرن على القمر، بعدسة نيل أرمسترونغ في 20 يوليو 1969.'),
    story: { en: 'Look in the visor: the small white figure is Armstrong, who took the picture. Because he held the camera for most of the walk, there are very few good photographs of the first man on the Moon.', ar: 'انظر إلى زجاج الخوذة: الشكل الأبيض الصغير هو أرمسترونغ الذي التقط الصورة. ولأنه حمل الكاميرا معظم الوقت، فالصور الجيدة لأول إنسان على القمر قليلة جدًا.' },
  },
  {
    year: '1972', title: { en: 'The Blue Marble', ar: 'الكرة الزرقاء' },
    picture: p('as17-148-22727', 'large', 'photo', 'NASA', 'The whole Earth, from Apollo 17 on 7 December 1972.', 'الأرض كاملة، من أبولو 17 في 7 ديسمبر 1972.'),
    story: { en: 'The crew had the Sun behind them, so they saw a full Earth, with Africa, Arabia and the ice of Antarctica. Nobody has been far enough away to take such a picture by hand between then and the Artemis flights.', ar: 'كانت الشمس خلف الطاقم فرأوا الأرض كاملة الإضاءة، وفيها أفريقيا والجزيرة العربية وجليد القارة القطبية الجنوبية. ولم يبتعد أحد بما يكفي لالتقاط مثلها بيده منذ ذلك الحين حتى رحلات أرتميس.' },
  },
  {
    year: '1976', title: { en: 'First picture from the ground on Mars', ar: 'أول صورة من سطح المريخ' },
    picture: p('PIA00381', 'orig', 'photo', 'NASA/JPL', 'One of Viking 1’s footpads, minutes after landing on 20 July 1976.', 'إحدى أقدام فايكنغ 1 بعد دقائق من هبوطها في 20 يوليو 1976.'),
    story: { en: 'Engineers wanted to know whether the ground would hold, so the first thing the lander looked at was its own foot. It stood on firm, stony soil, and worked there for more than six years.', ar: 'أراد المهندسون أن يعرفوا هل ستتحمل الأرض المركبة، فكان أول ما نظرت إليه قدمها. كانت واقفة على تربة حجرية صلبة، وعملت هناك أكثر من ست سنوات.' },
  },
  {
    year: '1984', title: { en: 'Alone above the Earth', ar: 'وحيدًا فوق الأرض' },
    picture: p('s84-27017', 'large', 'photo', 'NASA', 'Bruce McCandless flying free, with no line to the Space Shuttle, on 7 February 1984.', 'بروس ماكاندلس يطير حرًا دون حبل يربطه بالمكوك في 7 فبراير 1984.'),
    story: { en: 'He moved with small jets of nitrogen from a backpack, and went about 100 metres from the Shuttle. He wasn’t falling behind: he and the Shuttle were in the same orbit, going 28,000 km/h side by side.', ar: 'تحرّك بنفثات صغيرة من النيتروجين من حقيبة على ظهره، وابتعد نحو 100 متر عن المكوك. ولم يتخلف عنه: فقد كانا في المدار نفسه، يسيران جنبًا إلى جنب بسرعة 28,000 كم في الساعة.' },
  },
  {
    year: '1990', title: { en: 'Pale Blue Dot', ar: 'النقطة الزرقاء الباهتة' },
    picture: p('PIA00452', 'orig', 'photo', 'NASA/JPL', 'Earth from Voyager 1, about 6 billion km away, on 14 February 1990. It fills less than a single pixel.', 'الأرض من فوياجر 1 على بعد نحو 6 مليارات كم في 14 فبراير 1990. وهي أصغر من نقطة واحدة في الصورة.'),
    story: { en: 'Carl Sagan had asked NASA for years to turn the camera round before it was switched off. The coloured bands are sunlight scattered inside the camera, and Earth happens to lie in one of them.', ar: 'ظل كارل ساغان يطلب من ناسا سنوات أن تدير الكاميرا إلى الخلف قبل إطفائها. والأشرطة الملونة ضوء شمس تبعثر داخل الكاميرا، ووقعت الأرض مصادفة في أحدها.' },
  },
  {
    year: '1995', title: { en: 'The Hubble Deep Field', ar: 'حقل هابل العميق' },
    picture: p('PIA12110', 'medium', 'photo', 'NASA/STScI', 'About 3,000 galaxies in a patch of sky that had looked empty, December 1995.', 'نحو 3,000 مجرة في بقعة من السماء كانت تبدو خالية، ديسمبر 1995.'),
    story: { en: 'Some astronomers thought it a waste to point Hubble at nothing for ten days. Almost every speck turned out to be a galaxy. It changed our idea of how many there are.', ar: 'رأى بعض الفلكيين أن توجيه هابل إلى لا شيء عشرة أيام مضيعة للوقت. فإذا كل نقطة تقريبًا مجرة. وغيّرت الصورة تصورنا لعدد المجرات.' },
  },
  {
    year: '2013', title: { en: 'The day the Earth smiled', ar: 'يوم ابتسمت الأرض' },
    picture: p('PIA17172', 'large', 'enhanced', 'NASA/JPL-Caltech/SSI', 'Saturn with the Sun behind it, from Cassini on 19 July 2013. Earth is a dot below the rings on the right.', 'زحل والشمس خلفه، من كاسيني في 19 يوليو 2013. والأرض نقطة أسفل الحلقات إلى اليمين.'),
    story: { en: 'People were told in advance when the picture would be taken, 1.4 billion km away, and went outside to wave. Cassini took 141 images over four hours to build it.', ar: 'أُبلغ الناس مسبقًا بموعد التقاط الصورة على بعد 1.4 مليار كم، فخرجوا يلوّحون. وجمعتها كاسيني من 141 صورة التُقطت خلال أربع ساعات.' },
  },
  {
    year: '2014', title: { en: 'The Pillars of Creation', ar: 'أعمدة الخلق' },
    picture: p('GSFC_20171208_Archive_e000842', 'small', 'enhanced', 'NASA/ESA/Hubble Heritage Team', 'Columns of cold gas in the Eagle Nebula, photographed again by Hubble in 2014, nearly 20 years after its famous first view.', 'أعمدة من الغاز البارد في سديم النسر، صوّرها هابل مرة أخرى عام 2014 بعد نحو 20 عامًا من صورته الشهيرة الأولى.'),
    story: { en: 'Each column is several light-years long, and new stars are forming inside. The colours are chosen: green for hydrogen, red for sulphur and blue for oxygen.', ar: 'يبلغ طول كل عمود عدة سنوات ضوئية، وتتكون نجوم جديدة في داخلها. والألوان مختارة: الأخضر للهيدروجين والأحمر للكبريت والأزرق للأكسجين.' },
  },
  {
    year: '2022', title: { en: 'The Cosmic Cliffs', ar: 'المنحدرات الكونية' },
    picture: p('carina_nebula', 'large', 'enhanced', 'NASA, ESA, CSA, STScI', 'The edge of a young star-forming region in the Carina Nebula, in infrared light from the James Webb telescope.', 'حافة منطقة فتية لتكوّن النجوم في سديم القاعدة، بالأشعة تحت الحمراء من تلسكوب جيمس ويب.'),
    story: { en: 'One of the first pictures Webb released. Infrared light passes through dust that blocks ordinary light, so it shows young stars that Hubble couldn’t see. The tallest “peaks” are about seven light-years high.', ar: 'من أولى الصور التي نشرها ويب. تمر الأشعة تحت الحمراء عبر الغبار الذي يحجب الضوء العادي، فتظهر نجومًا فتية لم يستطع هابل رؤيتها. ويبلغ ارتفاع أعلى «القمم» نحو سبع سنوات ضوئية.' },
  },
]

const of = (...slugs: string[]) => slugs.map((slug) => PICTURE_OF[slug])
export const GALLERY: { title: Both; pictures: Picture[] }[] = [
  { title: { en: 'The Sun', ar: 'الشمس' }, pictures: of('sun', 'solar-flares', 'coronal-mass-ejections', 'space-weather') },
  { title: { en: 'Worlds of the Solar System', ar: 'عوالم النظام الشمسي' }, pictures: of('mercury', 'venus', 'earth', 'moon', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'asteroids', 'comets') },
  { title: { en: 'Stars, living and dead', ar: 'النجوم حيّها وميتها' }, pictures: [...of('stars', 'star-clusters', 'protostars', 'white-dwarfs', 'nebulae', 'supernovae', 'pulsars', 'black-holes', 'brown-dwarfs'), ...PHOTOGRAPHS.filter((photo) => photo.year === '2014' || photo.year === '2022').map((photo) => photo.picture)] },
  { title: { en: 'Galaxies and the whole universe', ar: 'المجرات والكون كله' }, pictures: [PICTURE_OF.galaxies, ALL_PICTURES.find((picture) => picture.id === 'GSFC_20171208_Archive_e001327')!, ...of('galaxy-map', 'quasars', 'universe-structure', 'cosmic-microwave-background')] },
  { title: { en: 'Other planetary systems', ar: 'أنظمة كوكبية أخرى' }, pictures: of('exoplanets', 'habitable-zone') },
]
