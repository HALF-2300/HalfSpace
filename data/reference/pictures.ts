/**
 * Every picture a topic page may show. Each was looked at, and its title and credit read from NASA's image
 * library, on 16 December 2026. A page can't bring its own: a topic with no picture here shows none, which
 * is better than a wrong one. `kind` is shown with the picture, so that an artist's idea is never taken
 * for a photograph.
 */
import { PICTURE_I18N } from './pictureI18n.ts'

export type PictureKind = 'photo' | 'enhanced' | 'map' | 'illustration'
export type Picture = { id: string; size: 'large' | 'medium' | 'orig' | 'small'; kind: PictureKind; credit: string; en: string; ar: string; es: string; zh: string; href?: string; page?: string }

export const KINDS: Record<PictureKind, { en: string; ar: string; es: string; zh: string }> = {
  photo: { en: 'Photograph', ar: 'صورة حقيقية', es: 'Fotografía', zh: '照片' },
  enhanced: { en: 'Real image, colours changed or added', ar: 'صورة حقيقية بألوان معدّلة أو مضافة', es: 'Imagen real, con colores cambiados o añadidos', zh: '真实图像，颜色经过改变或添加' },
  map: { en: 'Made from measurements', ar: 'مصنوعة من القياسات', es: 'Hecha a partir de mediciones', zh: '根据测量制成' },
  illustration: { en: 'Artist’s illustration, not a photograph', ar: 'رسم فني وليس صورة حقيقية', es: 'Ilustración artística, no una fotografía', zh: '艺术想象图，不是照片' },
}

const fill = (picture: Omit<Picture, 'es' | 'zh'>): Picture => {
  const extra = PICTURE_I18N[picture.id]
  if (!extra) throw new Error(`No Spanish or Chinese caption for ${picture.id}`)
  return { ...picture, es: extra.es, zh: extra.zh }
}
const p = (id: string, size: Picture['size'], kind: PictureKind, credit: string, en: string, ar: string): Picture => fill({ id, size, kind, credit, en, ar })
const remote = (id: string, href: string, page: string, kind: PictureKind, credit: string, en: string, ar: string): Picture => fill({ id, size: 'orig', kind, credit, en, ar, href, page })

const P = {
  sun: p('PIA03149', 'large', 'enhanced', 'ESA/NASA/SOHO', 'The Sun in extreme ultraviolet light, with a huge arch of gas at its edge, in 1999. Our eyes can’t see this light, so the colour is added.', 'الشمس بالأشعة فوق البنفسجية القصوى، وعلى حافتها قوس هائل من الغاز، عام 1999. لا ترى أعيننا هذا الضوء، ولذلك أُضيف اللون.'),
  flare: p('GSFC_20171208_Archive_e000263', 'medium', 'enhanced', 'NASA/SDO', 'A solar flare in July 2016, seen in ultraviolet light by the Solar Dynamics Observatory.', 'توهج شمسي في يوليو 2016 كما رصده مرصد ديناميكا الشمس بالأشعة فوق البنفسجية.'),
  eruption: p('GSFC_20171208_Archive_e001660', 'small', 'enhanced', 'NASA/GSFC/SDO', 'A filament of solar gas erupting on 31 August 2012. Earth is added to show the scale; it is not really that close.', 'خيط من غاز الشمس ينفجر في 31 أغسطس 2012. أُضيفت الأرض لإظهار المقياس، وهي ليست قريبة هكذا في الواقع.'),
  activeSun: p('GSFC_20171208_Archive_e001435', 'large', 'enhanced', 'NASA/SDO', 'The active Sun on 20 June 2013, in ultraviolet light, with a flare on its left side.', 'الشمس النشطة في 20 يونيو 2013 بالأشعة فوق البنفسجية، وعلى يسارها توهج.'),
  mercury: p('PIA16853', 'orig', 'enhanced', 'NASA/Johns Hopkins APL/Carnegie Institution of Washington', 'Mercury seen by MESSENGER. The colours are strengthened to show different kinds of rock; to the eye it is grey-brown.', 'عطارد كما رصدته مركبة ميسنجر. قُوّيت الألوان لإظهار أنواع الصخور المختلفة، أما بالعين فهو رمادي مائل إلى البني.'),
  venus: p('PIA00271', 'large', 'map', 'NASA/JPL', 'The surface of Venus, mapped by Magellan’s radar through the clouds. The orange colour is added.', 'سطح الزهرة كما رسمه رادار مركبة ماجلان عبر الغيوم. اللون البرتقالي مضاف.'),
  earth: p('PIA18033', 'large', 'photo', 'NASA', 'Earth, put together from several passes of the Suomi NPP satellite.', 'الأرض، مجمّعة من عدة مرورات للقمر الصناعي سومي إن بي بي.'),
  moon: p('PIA14011', 'medium', 'map', 'NASA/GSFC/Arizona State University', 'The side of the Moon that always faces us, put together from thousands of images by the Lunar Reconnaissance Orbiter.', 'وجه القمر الذي يقابلنا دائمًا، مجمّعًا من آلاف الصور التي التقطتها مركبة استطلاع القمر المدارية.'),
  mars: p('PIA04591', 'orig', 'photo', 'NASA/JPL/Malin Space Science Systems', 'Mars in 2003, seen by Mars Global Surveyor.', 'المريخ عام 2003 كما رصدته مركبة مارس غلوبال سيرفيور.'),
  jupiter: p('PIA02873', 'orig', 'photo', 'NASA/JPL/University of Arizona', 'Jupiter in close to true colour, built from four images taken by Cassini in December 2000.', 'المشتري بألوان قريبة من الحقيقية، من أربع صور التقطتها كاسيني في ديسمبر 2000.'),
  saturn: p('PIA06193', 'large', 'photo', 'NASA/JPL/Space Science Institute', 'Saturn in natural colour, from Cassini in October 2004.', 'زحل بألوانه الطبيعية، من كاسيني في أكتوبر 2004.'),
  uranus: p('PIA18182', 'medium', 'photo', 'NASA/JPL-Caltech', 'Uranus, from Voyager 2 in 1986.', 'أورانوس كما رصدته فوياجر 2 عام 1986.'),
  neptune: p('PIA01492', 'large', 'enhanced', 'NASA/JPL', 'Neptune, from Voyager 2 in 1989. The blue is stronger here than in reality: Neptune is nearly as pale as Uranus.', 'نبتون كما رصدته فوياجر 2 عام 1989. الأزرق هنا أشد من الواقع: فنبتون شاحب تقريبًا مثل أورانوس.'),
  pluto: p('PIA19952', 'large', 'enhanced', 'NASA/Johns Hopkins APL/Southwest Research Institute', 'Pluto, from New Horizons on 14 July 2015, with colours strengthened to separate the kinds of ice.', 'بلوتو كما رصدته نيوهورايزنز في 14 يوليو 2015، بألوان مقوّاة لتمييز أنواع الجليد.'),
  family: p('PIA01341', 'large', 'map', 'NASA/JPL', 'A montage of spacecraft pictures of the planets. Sizes and distances are not to scale.', 'تركيب من صور المركبات الفضائية للكواكب. الأحجام والمسافات ليست بمقياس واحد.'),
  vesta: p('PIA15678', 'orig', 'photo', 'NASA/JPL-Caltech/UCLA/MPS/DLR/IDA', 'Vesta, the second most massive body in the asteroid belt, from the Dawn spacecraft.', 'فيستا، ثاني أكبر أجرام حزام الكويكبات كتلةً، من مركبة دون.'),
  comet: p('PIA18826', 'orig', 'photo', 'ESA/Rosetta/Philae/CIVA', 'Comet 67P behind a solar panel of the Rosetta spacecraft, in 2014.', 'المذنب 67P خلف لوح شمسي لمركبة روزيتا عام 2014.'),
  cluster: p('GSFC_20171208_Archive_e000282', 'orig', 'photo', 'ESA/Hubble & NASA', 'The globular star cluster NGC 6496, seen by Hubble. Blue stars are hotter, red ones cooler.', 'العنقود النجمي الكروي NGC 6496 كما رصده هابل. النجوم الزرقاء أشد حرارة والحمراء أبرد.'),
  pleiades: p('PIA09263', 'large', 'enhanced', 'NASA/JPL-Caltech', 'The Pleiades star cluster and the dust around it, in infrared light from Spitzer.', 'عنقود الثريا والغبار من حوله بالأشعة تحت الحمراء من تلسكوب سبيتزر.'),
  youngStar: p('PIA22914', 'orig', 'photo', 'NASA/STScI/AURA', 'A curved shock wave around the young star LL Orionis, seen by Hubble.', 'موجة صدمة مقوّسة حول النجم الفتي LL Orionis كما رصدها هابل.'),
  helix: p('PIA18164', 'large', 'enhanced', 'NASA/STScI', 'The Helix Nebula: gas thrown off by a star like the Sun. The tiny dot in the middle is what is left, a white dwarf.', 'سديم اللولب: غاز قذفه نجم شبيه بالشمس. والنقطة الصغيرة في الوسط هي ما بقي منه، قزم أبيض.'),
  crab: p('PIA03606', 'large', 'enhanced', 'NASA/ESA/JPL/Arizona State University', 'The Crab Nebula, seen by Hubble: the remains of a star whose explosion was recorded in 1054.', 'سديم السرطان كما رصده هابل: بقايا نجم سُجّل انفجاره عام 1054.'),
  casA: p('PIA03519', 'medium', 'enhanced', 'NASA/JPL-Caltech/STScI/CXC/SAO', 'Cassiopeia A, the remains of an exploded star, in infrared, visible light and X-rays together.', 'ذات الكرسي A، بقايا نجم منفجر، بالأشعة تحت الحمراء والضوء المرئي والأشعة السينية معًا.'),
  pulsar: p('PIA21085', 'large', 'illustration', 'NASA/JPL-Caltech', 'A pulsar, with its beams shining out like a lighthouse.', 'نجم نابض تنطلق حزمتاه كضوء المنارة.'),
  blackHole: p('PIA22085', 'large', 'illustration', 'NASA/JPL-Caltech', 'A black hole pulling gas from a companion star into a disc, with a jet shooting out.', 'ثقب أسود يسحب الغاز من نجم مرافق إلى قرص، وتنطلق منه نفاثة.'),
  quasar: p('PIA16114', 'orig', 'illustration', 'NASA/ESA', 'A quasar: a giant black hole shining because gas is falling towards it.', 'كوازار: ثقب أسود عملاق يسطع لأن الغاز يسقط نحوه.'),
  dwarfs: p('PIA14722', 'large', 'illustration', 'NASA/JPL-Caltech', 'Three types of brown dwarf, from the warmest to the coolest.', 'ثلاثة أنواع من الأقزام البنية، من الأدفأ إلى الأبرد.'),
  andromeda: p('PIA04921', 'large', 'enhanced', 'NASA/JPL/Caltech', 'The Andromeda Galaxy in ultraviolet light, where hot young stars trace its arms.', 'مجرة أندروميدا بالأشعة فوق البنفسجية، حيث ترسم النجوم الحارة الفتية أذرعها.'),
  antennae: p('GSFC_20171208_Archive_e001327', 'orig', 'photo', 'ESA/Hubble & NASA', 'The Antennae: two galaxies in the middle of a collision, seen by Hubble.', 'مجرتا الهوائيات: مجرتان في أثناء تصادمهما كما رصدهما هابل.'),
  milkyWay: p('PIA10748', 'large', 'illustration', 'NASA/JPL-Caltech', 'The Milky Way as we think it looks from above. No spacecraft has ever been outside it to check.', 'درب التبانة كما نظن أنها تبدو من أعلى. لم تغادرها أي مركبة لتتحقق من ذلك.'),
  deepField: p('GSFC_20171208_Archive_e001651', 'large', 'photo', 'NASA, ESA and the HUDF09 team', 'The Hubble eXtreme Deep Field: almost every point of light is a galaxy.', 'حقل هابل العميق للغاية: كل نقطة ضوء تقريبًا مجرة.'),
  cmb: p('PIA16873', 'medium', 'map', 'ESA and the Planck Collaboration', 'The oldest light in the universe over the whole sky. Red and blue differ by about one part in 100,000.', 'أقدم ضوء في الكون على كامل السماء. يختلف الأحمر عن الأزرق بنحو جزء من 100,000.'),
  trappist: p('PIA22093', 'large', 'illustration', 'NASA/JPL-Caltech', 'The seven planets of TRAPPIST-1. Their sizes are measured; how they look is imagined.', 'كواكب ترابيست-1 السبعة. أحجامها مقيسة، أما مظهرها فمتخيَّل.'),
  trappistZone: p('PIA21421', 'large', 'illustration', 'NASA/JPL-Caltech', 'An abstract picture of the TRAPPIST-1 system, running from steam to ice with distance from the star.', 'صورة تجريدية لنظام ترابيست-1 تتدرج من البخار إلى الجليد مع البعد عن النجم.'),
  io: p('PIA02308', 'large', 'photo', 'NASA/JPL/University of Arizona', 'Io in close to true colour, from Galileo in July 1999. The yellows and reds are sulfur deposits around the volcanoes.', 'آيو بألوان قريبة من الحقيقية، من غاليليو في يوليو 1999. والأصفر والأحمر رواسب كبريت حول البراكين.'),
  europa: p('PIA19048', 'orig', 'photo', 'NASA/JPL-Caltech/SETI Institute', 'Europa’s ice, rebuilt from Galileo images of the late 1990s. Dark lines are cracks; reddish patches hold material that is not pure ice.', 'جليد يوروبا، أُعيد بناؤه من صور غاليليو في أواخر التسعينيات. والخطوط الداكنة شقوق، والبقع المحمرّة فيها مادة ليست جليدًا نقيًا.'),
  ganymede: p('PIA01666', 'orig', 'enhanced', 'NASA/JPL', 'Ganymede’s trailing side, from Galileo in 1998. The colours are strengthened to show frost at the poles and the mix of dark and grooved ground.', 'الجانب الخلفي لغانيميد، من غاليليو عام 1998. قُوّيت الألوان لإظهار الصقيع عند القطبين ومزيج الأرض الداكنة والمخددة.'),
  callisto: p('PIA03456', 'orig', 'photo', 'NASA/JPL/DLR', 'Callisto, covered in impact scars, from Galileo. Bright spots are thought to be crater peaks still holding frost.', 'كاليستو تغطيه ندوب الاصطدام، من غاليليو. ويُظن أن البقع الفاتحة قمم فوهات ما زال الصقيع عليها.'),
  titan: p('PIA20016', 'large', 'enhanced', 'NASA/JPL/University of Arizona/University of Idaho', 'Titan in infrared light, from Cassini in November 2015. Ordinary light would show only the orange haze; these wavelengths reach the surface.', 'تيتان بالأشعة تحت الحمراء، من كاسيني في نوفمبر 2015. الضوء العادي كان سيُظهر الضباب البرتقالي فقط، وهذه الأطوال الموجية تصل إلى السطح.'),
  enceladus: p('PIA06254', 'large', 'enhanced', 'NASA/JPL/Space Science Institute', 'Enceladus from Cassini in July 2005. The colours are added to show ice differences; the long fractures near the south are the source of the jets.', 'إنسيلادوس من كاسيني في يوليو 2005. أُضيفت الألوان لإظهار اختلاف الجليد، والشقوق الطويلة قرب الجنوب مصدر النفاثات.'),
  triton: p('PIA00317', 'large', 'enhanced', 'NASA/JPL/USGS', 'Triton, from Voyager 2 in 1989. The pale south is nitrogen frost; the darker patches are older ground.', 'ترايتون من فوياجر 2 عام 1989. والجنوب الشاحب صقيع نيتروجين، والبقع الأدكن أرض أقدم.'),
  charon: p('PIA19968', 'large', 'enhanced', 'NASA/Johns Hopkins APL/Southwest Research Institute', 'Charon in enhanced colour, from New Horizons in July 2015. The reddish north pole is the most striking feature.', 'شارون بألوان مقوّاة، من نيوهورايزنز في يوليو 2015. والقطب الشمالي المحمرّ أبرز معالمه.'),
  phobos: p('PIA10368', 'large', 'enhanced', 'NASA/JPL-Caltech/University of Arizona', 'Phobos, from the HiRISE camera on Mars Reconnaissance Orbiter in March 2008. The large crater is Stickney.', 'فوبوس من كاميرا هايرايز على مركبة استطلاع المريخ في مارس 2008. والفوهة الكبيرة هي ستيكني.'),
  deimos: p('PIA11826', 'orig', 'enhanced', 'NASA/JPL-Caltech/University of Arizona', 'Deimos in enhanced colour, from Mars Reconnaissance Orbiter in February 2009. Dust has softened many of the craters.', 'ديموس بألوان مقوّاة، من مركبة استطلاع المريخ في فبراير 2009. وقد ليّن الغبار كثيرًا من الفوهات.'),
  ceres: p('PIA21079', 'orig', 'photo', 'NASA/JPL-Caltech/UCLA/MPS/DLR/IDA', 'Ceres in colours close to what the eye would see, from Dawn in 2015. The bright spots sit in Occator crater.', 'سيريس بألوان قريبة مما تراه العين، من مركبة دون عام 2015. والبقع اللامعة في فوهة أوكاتور.'),
  eris: remote('opo0724b', 'https://cdn.esahubble.org/archives/images/large/opo0724b.jpg', 'https://esahubble.org/images/opo0724b/', 'photo', 'NASA, ESA, and M. Brown (Caltech)', 'Eris at the centre and its moon Dysnomia to the left, from Hubble on 30 August 2006. Both are only points of light.', 'إيريس في الوسط وقمره ديسنوميا إلى اليسار، من هابل في 30 أغسطس 2006. وكلاهما مجرد نقطتي ضوء.'),
  haumea: remote('haumea-hubble', 'https://assets.science.nasa.gov/dynamicimage/assets/science/cds/general/images/2024/03/haumea-30jun2015-22-28ok2-final-16x9-1.jpg?w=1600', 'https://science.nasa.gov/image-detail/haumea-30jun2015-22-28ok2-final-16x9/', 'photo', 'NASA, ESA, and D. Ragozzine; processing Gladys Kober', 'Haumea in the centre with its moons Hiʻiaka above and Namaka below, from Hubble on 30 June 2015. The world is too small and far to show its stretched shape.', 'هاوميا في الوسط وقمراه هياكا أعلاه وناماكا أسفله، من هابل في 30 يونيو 2015. والعالم أصغر وأبعد من أن يظهر شكله المستطيل.'),
  makemake: remote('opo1618b', 'https://cdn.esahubble.org/archives/images/large/opo1618b.jpg', 'https://esahubble.org/images/opo1618b/', 'photo', 'NASA, ESA, and A. Parker and M. Buie (SwRI)', 'Makemake and its faint moon MK 2, just above it, from Hubble in April 2015. The moon is almost lost in the glare.', 'ماكيماكي وقمره الخافت MK 2 فوقه مباشرة، من هابل في أبريل 2015. ويكاد القمر يضيع في الوهج.'),
  halley: p('PIA17485', 'orig', 'photo', 'NASA/ESA/Giotto Project', 'The nucleus of Halley’s Comet, photographed by ESA’s Giotto spacecraft in 1986 as the comet moved away from the Sun.', 'نواة مذنب هالي كما صورتها مركبة جيوتو الأوروبية عام 1986 والمذنب يبتعد عن الشمس.'),
  sirius: remote('heic0516a', 'https://cdn.esahubble.org/archives/images/screen/heic0516a.jpg', 'https://esahubble.org/images/heic0516a/', 'photo', 'NASA, ESA, H. Bond and M. Barstow', 'Sirius A overexposed so that the faint white dwarf Sirius B can be seen at lower left. The spikes and rings are from the telescope, not the stars.', 'سيريوس أ معرّض بإفراط حتى يظهر القزم الأبيض الخافت سيريوس ب أسفل اليسار. والأشعة والحلقات من التلسكوب لا من النجمين.'),
  betelgeuse: p('PIA16680', 'orig', 'enhanced', 'ESA/Herschel/PACS/L. Decin et al.', 'Betelgeuse and the clumpy envelope of dust around it, in infrared light from the Herschel Space Observatory.', 'منكب الجوزاء وغلاف الغبار المتكتل حوله، بالأشعة تحت الحمراء من مرصد هيرشل الفضائي.'),
  proxima: remote('potw1343a', 'https://cdn.esahubble.org/archives/images/screen/potw1343a.jpg', 'https://esahubble.org/images/potw1343a/', 'photo', 'ESA/Hubble & NASA', 'Proxima Centauri, the nearest star after the Sun, seen by Hubble. Even this close, it is still a point of light.', 'بروكسيما سنتوري، أقرب نجم بعد الشمس، كما رصده هابل. وحتى على هذا القرب يبقى نقطة ضوء.'),
  polaris: remote('opo0602a', 'https://cdn.esahubble.org/archives/images/large/opo0602a.jpg', 'https://esahubble.org/images/opo0602a/', 'photo', 'NASA, ESA, N. Evans and H. Bond', 'Polaris is a triple star. The left frame marks it near the north celestial pole; Hubble later separated the close companion.', 'النجم القطبي نظام ثلاثي. الإطار الأيسر يحدده قرب القطب السماوي الشمالي، ثم فصل هابل الرفيق القريب.'),
  orion: p('PIA01322', 'large', 'enhanced', 'NASA/JPL-Caltech/STScI', 'The heart of the Orion Nebula, from Hubble and Spitzer together. Young stars are lighting and carving the cloud.', 'قلب سديم الجبار، من هابل وسبيتزر معًا. والنجوم الفتية تضيء السحابة وتنحتها.'),
  oort: p('PIA23165', 'large', 'enhanced', 'NASA/JPL-Caltech', 'Comet C/2018 Y1 Iwamoto, a long-period comet from the Oort Cloud, in infrared light from NEOWISE. The cloud itself has never been photographed.', 'المذنب C/2018 Y1 إيواموتو، مذنب طويل الدورة من سحابة أورت، بالأشعة تحت الحمراء من نيوايز. ولم تُصوَّر السحابة نفسها قط.'),
  mira: p('PIA09958', 'orig', 'enhanced', 'NASA/JPL-Caltech', 'The red giant Mira racing through space and leaving a long trail of gas, in ultraviolet light from GALEX. Our eyes cannot see this light, so the colour is added.', 'العملاق الأحمر ميرا يندفع في الفضاء تاركًا ذيلًا طويلًا من الغاز، بالأشعة فوق البنفسجية من غالكس. لا ترى أعيننا هذا الضوء، ولذلك أُضيف اللون.'),
  hubble: p('GSFC_20171208_Archive_e002151', 'large', 'photo', 'NASA', 'The Hubble Space Telescope, photographed by a Servicing Mission 4 crew member just after Atlantis captured it on 13 May 2009.', 'تلسكوب هابل الفضائي، صوّره أحد أفراد طاقم مهمة الصيانة الرابعة بعد أن أمسكت أتلانتس به مباشرة في 13 مايو 2009.'),
  webb: p('GSFC_20171208_Archive_e000357', 'large', 'photo', 'NASA', 'The James Webb Space Telescope face-on, seen through the observation window of the cleanroom at NASA Goddard.', 'تلسكوب جيمس ويب الفضائي من الأمام، كما يُرى من نافذة المراقبة في الغرفة النظيفة في مركز غودارد التابع لناسا.'),
  iss: p('s123e009354', 'large', 'photo', 'NASA', 'The International Space Station, seen from Space Shuttle Endeavour as the two spacecraft separated on 24 March 2008.', 'محطة الفضاء الدولية كما رُئيت من مكوك إنديفور عند انفصال المركبتين في 24 مارس 2008.'),
  astronaut: p('s84-27017', 'large', 'photo', 'NASA', 'Bruce McCandless flying free, with no line to the Space Shuttle, on 7 February 1984.', 'بروس ماكاندلس يطير حرًا دون حبل يربطه بالمكوك في 7 فبراير 1984.'),
  aldrin: p('as11-40-5903', 'large', 'photo', 'NASA', 'Buzz Aldrin on the Moon, photographed by Neil Armstrong on 20 July 1969.', 'باز ألدرن على القمر، بعدسة نيل أرمسترونغ في 20 يوليو 1969.'),
  cupola: p('iss042e099123', 'large', 'photo', 'NASA', 'Inside the Cupola of the International Space Station on 4 January 2015. The bay windows look out on Earth.', 'داخل قبة محطة الفضاء الدولية في 4 يناير 2015. والنوافذ الكبيرة تطل على الأرض.'),
  clipper: p('PIA26068', 'large', 'illustration', 'NASA/JPL-Caltech', 'An artist’s idea of Europa Clipper at Jupiter. The spacecraft is real; this view of it beside the planet is imagined.', 'تصوّر فني لمركبة يوروبا كليبر عند المشتري. المركبة حقيقية، أما هذا المشهد بجانب الكوكب فمتخيَّل.'),
  collide: p('GSFC_20171208_Archive_e000415', 'orig', 'illustration', 'NASA', 'An artist’s idea of two black holes colliding. The waves spreading out stand for gravitational waves, which no camera can photograph.', 'تصوّر فني لثقبين أسودين يتصادمان. والأمواج المنتشرة تمثّل موجات الجاذبية، التي لا تستطيع أي كاميرا تصويرها.'),
} as const

/** Page address (without language) to picture. */
export const PICTURE_OF: Record<string, Picture> = {
  sun: P.sun, 'solar-flares': P.flare, 'coronal-mass-ejections': P.eruption, 'space-weather': P.activeSun, 'solar-wind': P.activeSun,
  mercury: P.mercury, venus: P.venus, earth: P.earth, moon: P.moon, 'moon-phases': P.moon, mars: P.mars, jupiter: P.jupiter, saturn: P.saturn, uranus: P.uranus, neptune: P.neptune, pluto: P.pluto,
  'kuiper-belt': P.pluto, 'solar-system': P.family, planets: P.family, asteroids: P.vesta, 'asteroid-belt': P.vesta, comets: P.comet,
  stars: P.cluster, 'star-clusters': P.pleiades, protostars: P.youngStar, 'white-dwarfs': P.helix, nebulae: P.crab, supernovae: P.casA, pulsars: P.pulsar, 'neutron-stars': P.crab,
  'brown-dwarfs': P.dwarfs, 'black-holes': P.blackHole, quasars: P.quasar, galaxies: P.andromeda, 'galaxy-map': P.milkyWay, 'interstellar-medium': P.pleiades,
  'universe-structure': P.deepField, cosmology: P.deepField, 'big-bang': P.cmb, 'cosmic-microwave-background': P.cmb, exoplanets: P.trappist, 'habitable-zone': P.trappistZone,
  io: P.io, europa: P.europa, ganymede: P.ganymede, callisto: P.callisto, titan: P.titan, enceladus: P.enceladus, triton: P.triton, charon: P.charon, phobos: P.phobos, deimos: P.deimos,
  'solar-system-moons': P.family, ceres: P.ceres, eris: P.eris, haumea: P.haumea, makemake: P.makemake, vesta: P.vesta, 'halleys-comet': P.halley,
  sirius: P.sirius, betelgeuse: P.betelgeuse, 'proxima-centauri': P.proxima, polaris: P.polaris, andromeda: P.andromeda, 'orion-nebula': P.orion, pleiades: P.pleiades,
  'dwarf-planets': P.ceres, 'oort-cloud': P.oort,
  'red-giants': P.mira, telescopes: P.hubble, 'space-stations': P.iss, astronauts: P.astronaut, 'space-history': P.aldrin,
  'life-in-space': P.cupola, 'future-missions': P.clipper, 'gravitational-waves': P.collide,
}

export const SECOND_PICTURE: Record<string, Picture> = { galaxies: P.antennae, 'neutron-stars': P.pulsar, stars: P.helix, telescopes: P.webb }

export const pictureUrl = (picture: Picture) => picture.href ?? `https://images-assets.nasa.gov/image/${picture.id}/${picture.id}~${picture.size}.jpg`
/** The agency page for the picture, with its full description. */
export const pictureSource = (picture: Picture) => picture.page ?? `https://images.nasa.gov/details/${picture.id}`
export const ALL_PICTURES: Picture[] = Object.values(P)
