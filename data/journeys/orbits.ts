import type { Journey } from './types.ts'

const NEWTON: [string, string] = ['NASA: What is an orbit?', 'https://spaceplace.nasa.gov/orbits/en/']
const SHEET: [string, string] = ['NASA: Earth fact sheet', 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html']
const CATALOG: [string, string] = ['NASA: Catalog of Earth satellite orbits', 'https://earthobservatory.nasa.gov/features/OrbitsCatalog']
const BASICS: [string, string] = ['NASA: Basics of space flight, trajectories', 'https://science.nasa.gov/learn/basics-of-space-flight/chapter4-1/']

export const orbits: Journey = {
  slug: 'understanding-orbits',
  minutes: 15,
  image: '/images/explorer/earth.jpg',
  en: {
    title: 'Understanding orbits',
    question: 'Why doesn’t the space station fall down?',
    summary: 'Throw a ball all the way around Earth, find the height where a satellite hangs still in the sky, and then plan your own trip to it with two pushes of an engine.',
    end: 'You threw something into orbit, changed an orbit, and planned a trip between two of them. Every satellite, Moon mission and Mars probe is flown with these same ideas.',
  },
  ar: {
    title: 'كيف تعمل المدارات؟',
    question: 'لماذا لا تسقط محطة الفضاء؟',
    summary: 'ارمِ كرة حول الأرض كلها، وجد الارتفاع الذي يبدو فيه القمر الصناعي ثابتًا في السماء، ثم خطط لرحلتك إليه بدفعتين من المحرك.',
    end: 'وضعت جسمًا في المدار وغيّرت مدارًا وخططت لرحلة بين مدارين. وكل قمر صناعي وكل رحلة إلى القمر أو المريخ تطير بهذه الأفكار نفسها.',
  },
  steps: [
    {
      id: 'throw', activity: 'throw',
      predict: {
        answer: 2,
        en: { q: 'The space station flies only 400 km up. How strong is gravity there?', options: ['There is none', 'About half as strong', 'Almost as strong as on the ground'], why: 'Almost as strong: about 89%. The station is falling all the time. So are the astronauts in it, and that is why they float.' },
        ar: { q: 'تطير محطة الفضاء على ارتفاع 400 كم فقط. ما قوة الجاذبية هناك؟', options: ['لا توجد جاذبية', 'نحو النصف', 'تكاد تساوي ما على الأرض'], why: 'تكاد تساويها: نحو 89٪. المحطة تسقط طوال الوقت، وكذلك الرواد داخلها، ولهذا يطفون.' },
      },
      sources: [NEWTON, SHEET],
      en: {
        nav: 'Throw', title: 'Throw a ball around the world', question: 'You stand on a tower 400 km high and throw a ball sideways. How fast must it go to miss the ground completely?',
        discover: 'An orbit is a fall that never reaches the ground. The ball drops all the time, but if it moves sideways fast enough, the round Earth curves away beneath it just as quickly.',
        understand: [
          'At 7.67 km/s the ball’s fall matches Earth’s curve exactly, and it flies in a circle. A little faster and it climbs on the far side before coming back, so the path is an oval, called an ellipse. From 10.85 km/s it never comes back.',
          'Isaac Newton drew this same picture in the 1680s, with a cannon on an impossibly high mountain. It showed that the force that drops an apple is the one that keeps the Moon in its orbit.',
        ],
        investigate: [
          'Circular speed: v = √(GM ÷ r), with r measured from Earth’s centre: √(398,600 ÷ 6,778) = 7.67 km/s. Escape speed is √2 times that.',
          'The path is calculated in small steps and checked against the exact solution. Left out: air, the Moon, the Sun, and Earth’s slightly flattened shape. A real ball at 400 km would slowly lose height, because a trace of air reaches that far.',
        ],
      },
      ar: {
        nav: 'الرمي', title: 'ارمِ كرة حول العالم', question: 'تقف على برج ارتفاعه 400 كم وترمي كرة جانبيًا. ما السرعة اللازمة كي لا تلمس الأرض أبدًا؟',
        discover: 'المدار سقوط لا يصل إلى الأرض أبدًا. تسقط الكرة طوال الوقت، لكن إذا تحركت جانبيًا بسرعة كافية انحنت الأرض الكروية تحتها بالسرعة نفسها.',
        understand: [
          'عند 7.67 كم/ث يوافق سقوط الكرة انحناء الأرض تمامًا، فتطير في دائرة. وإذا زادت السرعة قليلًا ارتفعت في الجهة المقابلة قبل أن تعود، فيصبح المسار بيضويًا ويسمى «إهليلجًا». ومن 10.85 كم/ث فصاعدًا لا تعود أبدًا.',
          'رسم إسحاق نيوتن هذه الصورة نفسها في ثمانينيات القرن السابع عشر، بمدفع على جبل شاهق مستحيل. وبيّنت أن القوة التي تُسقط التفاحة هي نفسها التي تُبقي القمر في مداره.',
        ],
        investigate: [
          'سرعة المدار الدائري: v = √(GM ÷ r)، حيث تقاس r من مركز الأرض: √(398,600 ÷ 6,778) = 7.67 كم/ث. وسرعة الإفلات تساوي √2 ضعفها.',
          'يُحسب المسار بخطوات صغيرة وقد قورن بالحل الدقيق. وأُهمل الهواء والقمر والشمس وتفلطح الأرض الطفيف. والكرة الحقيقية على ارتفاع 400 كم تفقد ارتفاعها ببطء، لأن أثرًا من الهواء يصل إلى هناك.',
        ],
      },
    },
    {
      id: 'height', activity: 'height',
      predict: {
        answer: 1,
        en: { q: 'A satellite moves to a higher orbit. Does it travel faster or slower there?', options: ['Faster', 'Slower', 'At the same speed'], why: 'Slower. Gravity is weaker higher up, so less speed is needed to keep missing the ground. The path is longer too, so one orbit takes much more time.' },
        ar: { q: 'انتقل قمر صناعي إلى مدار أعلى. هل يسير هناك أسرع أم أبطأ؟', options: ['أسرع', 'أبطأ', 'بالسرعة نفسها'], why: 'أبطأ. فالجاذبية أضعف في الأعلى، ويكفي مقدار أقل من السرعة كي لا يسقط. والمسار أطول أيضًا، فتحتاج الدورة إلى وقت أطول بكثير.' },
      },
      sources: [CATALOG, SHEET],
      en: {
        nav: 'Height', title: 'Higher is slower', question: 'Where would you put a satellite so that it seems to stand still in the sky?',
        discover: 'Every height has its own speed and its own time for one trip around. Low satellites race round in an hour and a half. The Moon, nearly a thousand times higher, needs 27 days.',
        understand: [
          'Earth itself turns once in just under 24 hours. A satellite above the equator that takes exactly as long stays over one spot. A dish on a roof can point at it and never move.',
          'Every use has its own height. Pictures and the space station are low, where the view is sharp and launches are cheaper. Navigation satellites are in the middle, going round twice a day. Television and weather watching are high up, where one satellite sees a third of the planet.',
        ],
        investigate: [
          'Johannes Kepler found the rule in 1619, for planets: T² is proportional to r³. For Earth, T = 2π√(r³ ÷ 398,600).',
          'The day that counts is the 23 h 56 min Earth takes to turn against the stars, which gives a height of 35,786 km. “The Moon” here is a light object at the Moon’s distance. The real Moon’s own mass makes its orbit a few hours shorter.',
        ],
      },
      ar: {
        nav: 'الارتفاع', title: 'الأعلى أبطأ', question: 'أين تضع قمرًا صناعيًا حتى يبدو ثابتًا في السماء؟',
        discover: 'لكل ارتفاع سرعته وزمن دورته. الأقمار المنخفضة تدور في ساعة ونصف. أما القمر، وهو أعلى منها بنحو ألف مرة، فيحتاج إلى 27 يومًا.',
        understand: [
          'تدور الأرض نفسها دورة في أقل من 24 ساعة بقليل. والقمر الصناعي فوق خط الاستواء الذي يستغرق الزمن نفسه يبقى فوق نقطة واحدة. فيوجَّه إليه الصحن على السطح ولا يتحرك أبدًا.',
          'لكل غرض ارتفاعه. التصوير ومحطة الفضاء في الأسفل حيث الرؤية أوضح والإطلاق أرخص. وأقمار الملاحة في الوسط تدور مرتين في اليوم. والبث ورصد الطقس في الأعلى حيث يرى القمر الواحد ثلث الكوكب.',
        ],
        investigate: [
          'اكتشف يوهانس كبلر القاعدة للكواكب عام 1619: T² تتناسب مع r³. وللأرض T = 2π√(r³ ÷ 398,600).',
          'اليوم المقصود هو 23 ساعة و56 دقيقة، وهو زمن دوران الأرض بالنسبة إلى النجوم، ومنه الارتفاع 35,786 كم. و«القمر» هنا جسم خفيف على بعد القمر. أما القمر الحقيقي فكتلته تجعل دورته أقصر بضع ساعات.',
        ],
      },
    },
    {
      id: 'push', activity: 'push',
      predict: {
        answer: 1,
        en: { q: 'You are in a circular orbit and fire your engine once to go faster. Which part of the orbit rises?', options: ['The place where you fired', 'The opposite side', 'All of it'], why: 'The opposite side. You always come back to the place where you pushed, because nothing has changed there except your speed.' },
        ar: { q: 'أنت في مدار دائري وشغّلت محركك مرة لتسرع. أي جزء من المدار يرتفع؟', options: ['المكان الذي دفعت فيه', 'الجهة المقابلة', 'المدار كله'], why: 'الجهة المقابلة. فأنت تعود دائمًا إلى المكان الذي دفعت فيه، لأن شيئًا لم يتغير هناك سوى سرعتك.' },
      },
      sources: [BASICS],
      en: {
        nav: 'Push', title: 'Push here, move there', question: 'Fire the engine forwards, then backwards. What happens to the rest of the orbit?',
        discover: 'In space you can’t steer like a car. A push at one point reshapes the whole path, and the biggest change is on the far side of the planet.',
        understand: [
          'This leads to one of the strangest rules of space flight. If you want to catch up with something ahead of you in the same orbit, speeding up is wrong: you rise, take a longer way round, and fall behind. You slow down instead, drop to a shorter path, and gain on it.',
          'Spacecraft come home with the same trick. The space station’s visitors brake by only about a hundred metres per second. That lowers the far side of their orbit into the air, and the air does the rest.',
        ],
        investigate: [
          'The speed and distance at one point fix the size of the orbit: 1 ÷ a = 2 ÷ r − v² ÷ GM, where a is half its longest width. The far side is then at 2a − r.',
          'The push is treated as instant. Real engines burn for minutes, which costs a little more fuel.',
        ],
      },
      ar: {
        nav: 'الدفع', title: 'ادفع هنا يتحرك هناك', question: 'شغّل المحرك إلى الأمام ثم إلى الخلف. ماذا يحدث لباقي المدار؟',
        discover: 'لا تستطيع التوجيه في الفضاء كما في السيارة. فدفعة في نقطة واحدة تعيد تشكيل المسار كله، وأكبر تغيير يكون في الجهة المقابلة من الكوكب.',
        understand: [
          'ينتج عن ذلك واحدة من أغرب قواعد الطيران الفضائي. إذا أردت اللحاق بجسم أمامك في المدار نفسه فالإسراع خطأ: سترتفع وتسلك طريقًا أطول فتتأخر. بل عليك أن تبطئ فتهبط إلى مسار أقصر وتقترب منه.',
          'وبالحيلة نفسها تعود المركبات إلى الأرض. فزوار محطة الفضاء يبطئون بنحو مئة متر في الثانية فقط. وهذا يخفض الجهة المقابلة من مدارهم إلى داخل الهواء، ويتولى الهواء الباقي.',
        ],
        investigate: [
          'السرعة والبعد في نقطة واحدة يحددان حجم المدار: 1 ÷ a = 2 ÷ r − v² ÷ GM، حيث a نصف أطول عرض له. وتكون الجهة المقابلة عند 2a − r.',
          'نعدّ الدفعة لحظية. أما المحركات الحقيقية فتعمل دقائق، وهذا يكلّف وقودًا أكثر قليلًا.',
        ],
      },
    },
    {
      id: 'transfer', activity: 'transfer',
      sources: [BASICS, CATALOG],
      en: {
        nav: 'Plan', title: 'Plan a trip', question: 'Your satellite is 400 km up. Can you bring it to the height where it hangs still, using just two pushes?',
        discover: 'The first push stretches the orbit until its far side touches the target. Coast up there. The second push, at the top, lifts the low side to match.',
        understand: [
          'Without the second push the satellite would simply fall back to where it started. At the top it is moving too slowly to stay, so it needs more speed: first faster, then faster again, and yet it ends up moving more slowly than it began.',
          'This route uses the least fuel of any with two pushes between two circles. It is also how we reach Mars, with the Sun in the place of Earth: one push to leave, months of coasting, and one to arrive.',
        ],
        investigate: [
          'The route is named after Walter Hohmann, who published it in 1925. From 400 km to 35,786 km it takes 2,397 + 1,457 = 3,854 m/s and 5 hours 18 minutes.',
          'You succeed here if the final orbit is within 1,000 km of the right height all the way round. A real satellite must be far closer, and usually has to tilt its orbit to lie above the equator as well, which costs more.',
        ],
      },
      ar: {
        nav: 'الخطة', title: 'خطط لرحلة', question: 'قمرك الصناعي على ارتفاع 400 كم. هل تستطيع إيصاله إلى الارتفاع الذي يبدو فيه ثابتًا بدفعتين فقط؟',
        discover: 'تمدد الدفعة الأولى المدار حتى تلمس جهته البعيدة الهدف. ثم تنساب صاعدًا إلى هناك. والدفعة الثانية عند القمة ترفع الجهة المنخفضة لتساويها.',
        understand: [
          'لولا الدفعة الثانية لعاد القمر الصناعي ببساطة إلى حيث بدأ. فهو عند القمة أبطأ من أن يبقى هناك، ويحتاج إلى سرعة أكبر. نزيد سرعته مرتين، ومع ذلك ينتهي أبطأ مما بدأ.',
          'هذا المسار أوفر المسارات ذات الدفعتين بين دائرتين في الوقود. وبه نصل إلى المريخ أيضًا، والشمس مكان الأرض: دفعة للمغادرة، وأشهر من الانسياب، ودفعة للوصول.',
        ],
        investigate: [
          'سُمي المسار باسم فالتر هومان الذي نشره عام 1925. ومن 400 كم إلى 35,786 كم يحتاج إلى 2,397 + 1,457 = 3,854 م/ث و5 ساعات و18 دقيقة.',
          'تنجح هنا إذا كان المدار النهائي ضمن 1,000 كم من الارتفاع الصحيح في كل مكان. أما القمر الحقيقي فيجب أن يكون أدق بكثير، وعليه غالبًا أن يميل مداره ليصبح فوق خط الاستواء، وهذا يكلّف أكثر.',
        ],
      },
    },
  ],
  next: [
    { href: '/journeys/earth-and-moon', en: 'Land on the Moon', ar: 'اهبط على القمر', why: { en: 'You are in orbit. Now bring a lander down.', ar: 'أنت في المدار، والآن اهبط بمركبة.' } },
    { href: '/tools/orbit-calculator', en: 'Orbit calculator', ar: 'حاسبة المدارات', why: { en: 'The same physics around Mars, Jupiter or the Sun.', ar: 'الفيزياء نفسها حول المريخ أو المشتري أو الشمس.' } },
    { href: '/play/gravity', en: 'Bend a path with gravity', ar: 'احنِ مسارًا بالجاذبية', why: { en: 'A game with planets in the way.', ar: 'لعبة فيها كواكب تعترض الطريق.' } },
    { href: '/solar-system', en: 'The Solar System', ar: 'النظام الشمسي', why: { en: 'Eight planets that follow Kepler’s rule.', ar: 'ثمانية كواكب تتبع قاعدة كبلر.' } },
    { href: '/exoplanets', en: 'Planets around other stars', ar: 'كواكب حول نجوم أخرى', why: { en: 'Set a planet’s distance and see its year and warmth.', ar: 'حدد بعد كوكب وشاهد سنته وحرارته.' } },
    { href: '/questions/how-long-does-it-take-to-get-to-mars', en: 'How long does it take to get to Mars?', ar: 'كم يستغرق السفر إلى المريخ؟', why: { en: 'The same two pushes, seven months apart.', ar: 'الدفعتان نفسهما، وبينهما سبعة أشهر.' } },
  ],
}
