import type { Journey } from './types.ts'

const MOON_FACTS: [string, string] = ['NASA: Moon facts', 'https://science.nasa.gov/moon/facts/']
const FACT_SHEET: [string, string] = ['NASA: Moon fact sheet', 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html']
const APOLLO: [string, string] = ['NASA: Apollo 11', 'https://www.nasa.gov/mission/apollo-11/']
const ROCKET: [string, string] = ['NASA Glenn: The rocket equation', 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/ideal-rocket-equation/']

export const earthMoon: Journey = {
  slug: 'earth-and-moon',
  minutes: 12,
  image: '/images/moon-near-side.jpg',
  en: {
    title: 'Land on the Moon',
    question: 'Why is it so hard to land on the Moon?',
    summary: 'Find out how far the Moon really is, feel its gravity, bring a lander down by hand, and then design a better way to do it.',
    end: 'You went to the Moon, landed on it, and worked out how to do it better. That is how engineers think: try, look at what happened, change one thing, and try again.',
  },
  ar: {
    title: 'اهبط على القمر',
    question: 'لماذا يصعب الهبوط على القمر؟',
    summary: 'اكتشف كم يبعد القمر فعلًا، وجرّب جاذبيته، واهبط بمركبة بيدك، ثم صمّم طريقة أفضل للهبوط.',
    end: 'سافرت إلى القمر وهبطت عليه واكتشفت كيف تفعل ذلك بطريقة أفضل. هكذا يفكر المهندسون: جرّب، وانظر ماذا حدث، وغيّر شيئًا واحدًا، ثم جرّب من جديد.',
  },
  steps: [
    {
      id: 'distance',
      activity: 'distance',
      sources: [MOON_FACTS, FACT_SHEET],
      en: {
        nav: 'Distance', title: 'How far away is it?', question: 'Earth and the Moon are drawn here at their true sizes. Where does the Moon belong?',
        discover: 'Most pictures show the Moon far too close, because the true distance doesn’t fit nicely on a page. Put it where you think it is, then check.',
        understand: [
          'The Moon is on average 384,400 km away, about 30 times the width of Earth. When it is near its farthest point, all the other planets of the Solar System would just fit side by side in the gap.',
          'It took the Apollo astronauts about three days to cross it. A radio message takes 1.3 seconds each way, so a conversation with someone on the Moon has a gap of more than two and a half seconds. A pilot on Earth could not land a craft there by remote control in real time: it would be answering too late.',
        ],
        investigate: [
          'The orbit is an ellipse, so the distance runs from about 356,500 km to 406,700 km. “30 Earths” is the average divided by Earth’s equatorial diameter: 384,400 ÷ 12,756 = 30.1.',
          'In the picture the sizes of both bodies and the gap share one scale. Nothing is enlarged.',
        ],
      },
      ar: {
        nav: 'المسافة', title: 'كم يبعد القمر؟', question: 'الأرض والقمر مرسومان هنا بحجميهما الحقيقيين. أين يجب أن يكون القمر؟',
        discover: 'تُظهر معظم الصور القمر أقرب بكثير مما هو عليه، لأن المسافة الحقيقية لا تتسع لها الصفحة. ضعه حيث تظن أنه يقع، ثم تحقق.',
        understand: [
          'يبعد القمر في المتوسط 384,400 كم، أي نحو 30 ضعف عرض الأرض. وحين يكون قرب أبعد نقطة تتسع المسافة بالكاد لكل كواكب النظام الشمسي الأخرى جنبًا إلى جنب.',
          'احتاج رواد أبولو إلى نحو ثلاثة أيام لقطعها. وتستغرق رسالة لاسلكية 1.3 ثانية في كل اتجاه، فيكون في أي محادثة مع شخص على القمر تأخر يزيد على ثانيتين ونصف. ولذلك لا يستطيع طيار على الأرض أن يهبط بمركبة هناك بالتحكم عن بعد لحظة بلحظة: ستصل أوامره متأخرة.',
        ],
        investigate: [
          'المدار بيضوي، ولذلك تتراوح المسافة بين نحو 356,500 كم و406,700 كم. ورقم «30 أرضًا» هو المتوسط مقسومًا على قطر الأرض الاستوائي: 384,400 ÷ 12,756 = 30.1.',
          'في الرسم يخضع حجما الجرمين والمسافة بينهما لمقياس واحد، ولا شيء مكبّر.',
        ],
      },
    },
    {
      id: 'gravity',
      activity: 'drop',
      predict: {
        answer: 2,
        en: { q: 'On the Moon there is no air. If you drop a hammer and a feather together, what happens?', options: ['The hammer lands first', 'The feather lands first', 'They land together'], why: 'They land together. Gravity speeds everything up equally; on Earth it is the air that holds the feather back. Astronaut David Scott did exactly this on the Moon in 1971.' },
        ar: { q: 'لا هواء على القمر. إذا أسقطت مطرقة وريشة معًا، ماذا يحدث؟', options: ['تصل المطرقة أولًا', 'تصل الريشة أولًا', 'تصلان معًا'], why: 'تصلان معًا. فالجاذبية تسرّع كل الأشياء بالقدر نفسه، أما على الأرض فالهواء هو الذي يبطئ الريشة. وقد فعل رائد الفضاء ديفيد سكوت ذلك بالضبط على القمر عام 1971.' },
      },
      sources: [FACT_SHEET, ['NASA: Apollo 15', 'https://www.nasa.gov/mission/apollo-15/']],
      en: {
        nav: 'Gravity', title: 'What does its gravity feel like?', question: 'Drop the same ball on Earth, on Mars and on the Moon. How different is the fall?',
        discover: 'The Moon pulls about one sixth as hard as Earth. Things still fall, but slowly, so everything takes more time.',
        understand: [
          'The Moon is smaller than Earth and made of lighter rock, with only 1.2% of Earth’s mass. At its surface, falling things gain 1.62 metres per second of speed every second. On Earth they gain 9.81.',
          'Weak gravity sounds like good news for landing. But there is a catch: with no air, a parachute is useless, and nothing slows you down except an engine.',
        ],
        investigate: [
          'From rest, the fall takes t = √(2h ÷ g) and ends at v = √(2gh). Six times less gravity makes the fall about 2.5 times longer (√6), not six times.',
          'Air resistance is left out on all three worlds so that only gravity differs. For a small heavy ball on Earth that changes little over these heights.',
        ],
      },
      ar: {
        nav: 'الجاذبية', title: 'كيف تبدو جاذبيته؟', question: 'أسقط الكرة نفسها على الأرض والمريخ والقمر. كم يختلف السقوط؟',
        discover: 'يجذب القمر الأشياء بنحو سدس قوة جذب الأرض. تسقط الأشياء هناك، لكن ببطء، فيحتاج كل شيء إلى وقت أطول.',
        understand: [
          'القمر أصغر من الأرض وصخوره أخف، وكتلته 1.2٪ فقط من كتلتها. وعلى سطحه تزداد سرعة الجسم الساقط 1.62 متر في الثانية كل ثانية، بينما تزداد على الأرض 9.81.',
          'تبدو الجاذبية الضعيفة خبرًا جيدًا للهبوط. لكن هناك مشكلة: من دون هواء لا فائدة من المظلة، ولا شيء يبطئك إلا محرك.',
        ],
        investigate: [
          'من السكون يستغرق السقوط t = √(2h ÷ g) وينتهي بسرعة v = √(2gh). وجاذبية أقل بست مرات تجعل السقوط أطول بنحو 2.5 مرة (√6)، لا ست مرات.',
          'أُهملت مقاومة الهواء في العوالم الثلاثة حتى لا تختلف إلا الجاذبية. ولكرة صغيرة ثقيلة على الأرض لا يغيّر ذلك الكثير على هذه الارتفاعات.',
        ],
      },
    },
    {
      id: 'landing',
      activity: 'landing',
      sources: [APOLLO],
      en: {
        nav: 'Land', title: 'Bring the lander down', question: 'You are 400 metres up, falling and drifting sideways. Can you land gently?',
        discover: 'Only your engine can slow you down, and it uses fuel you can’t replace. Touch down slower than 3 metres per second, upright, without drifting.',
        understand: [
          'Your engine pushes the way the craft points. To stop drifting you have to lean, and while you lean, less of the push holds you up. That is why drift is best removed early, while there is height to spare.',
          'In 1969 Neil Armstrong flew the last part of the Apollo 11 landing by hand, because the computer was heading for a field of boulders. They touched down with less than a minute of fuel left for the descent.',
        ],
        investigate: [
          'The craft has a mass of 6,800 kg without fuel and an engine of 30,000 newtons, much like the Apollo lunar module near the ground. The engine gives a push of force ÷ mass, less the Moon’s 1.62 m/s².',
          'Simplified: the ground is flat, the engine reaches full power at once, and the craft levels itself when you let go of the controls, as a flight computer would.',
        ],
      },
      ar: {
        nav: 'الهبوط', title: 'اهبط بالمركبة', question: 'أنت على ارتفاع 400 متر، تسقط وتنجرف جانبًا. هل تستطيع الهبوط برفق؟',
        discover: 'لا يبطئك إلا محركك، وهو يستهلك وقودًا لا يمكن تعويضه. المس السطح بسرعة أقل من 3 أمتار في الثانية، معتدلًا، ودون انجراف.',
        understand: [
          'يدفع المحرك في الاتجاه الذي تشير إليه المركبة. ولتوقف الانجراف عليك أن تميل، وأثناء الميل يقل الجزء الذي يحملك من الدفع. لذلك يحسن التخلص من الانجراف مبكرًا، ما دام لديك ارتفاع كافٍ.',
          'في عام 1969 قاد نيل أرمسترونغ الجزء الأخير من هبوط أبولو 11 بيده، لأن الحاسوب كان يتجه نحو حقل من الصخور. ولامسوا السطح وقد بقي من وقود الهبوط ما يكفي لأقل من دقيقة.',
        ],
        investigate: [
          'كتلة المركبة 6,800 كغ دون الوقود، وقوة محركها 30,000 نيوتن، وهي قريبة من مركبة أبولو القمرية عند اقترابها من السطح. ويساوي تسارع الدفع القوة ÷ الكتلة، مطروحًا منه 1.62 م/ث² للقمر.',
          'تبسيطات: السطح مستوٍ، ويبلغ المحرك قوته الكاملة فورًا، وتعتدل المركبة وحدها حين تترك أدوات التحكم كما يفعل حاسوب الطيران.',
        ],
      },
    },
    {
      id: 'why',
      activity: 'review',
      predict: {
        answer: 1,
        en: { q: 'You want to use as little fuel as possible. When should you brake?', options: ['Gently, all the way down', 'Late, and at full power', 'It makes no difference'], why: 'Late and hard. Every second you spend in the air, gravity adds speed that the engine has to take away again. Falling first and braking once keeps that time short.' },
        ar: { q: 'تريد استخدام أقل قدر من الوقود. متى يجب أن تكبح؟', options: ['برفق طوال الطريق', 'متأخرًا وبكامل القوة', 'لا فرق'], why: 'متأخرًا وبقوة. ففي كل ثانية تقضيها في الجو تضيف الجاذبية سرعة على المحرك أن يزيلها من جديد. والسقوط أولًا ثم الكبح مرة واحدة يقصّر هذا الوقت.' },
      },
      sources: [ROCKET],
      en: {
        nav: 'Why', title: 'What made it hard?', question: 'Look at your own flight. Where did the fuel go?',
        discover: 'You fight two things at once: the speed you arrive with, and the speed gravity keeps adding. Going slowly feels safe, but hovering burns fuel without getting you anywhere.',
        understand: [
          'To hover for one second, the engine must cancel one second of gravity: 1.62 m/s on the Moon. Hover for a minute and you have spent as much fuel as it takes to stop from nearly 100 m/s, and you are still in the air. Engineers call this gravity loss.',
          'So the cheapest landing falls freely and brakes at the last moment. It is also the most dangerous, because there is nothing left over if the engine starts a second late.',
        ],
        investigate: [
          'The speed an engine can take away follows the rocket equation: Δv = 3,050 × ln(mass before ÷ mass after). The speed it has to take away is your starting speed plus gravity multiplied by the time of flight.',
          'The graph is drawn from your last landing on this page. If you skipped the landing, it shows an example.',
        ],
      },
      ar: {
        nav: 'لماذا', title: 'ما الذي جعله صعبًا؟', question: 'انظر إلى رحلتك أنت. أين ذهب الوقود؟',
        discover: 'أنت تقاوم شيئين معًا: السرعة التي وصلت بها، والسرعة التي تواصل الجاذبية إضافتها. يبدو البطء آمنًا، لكن التحليق في مكانك يحرق الوقود دون أن تتقدم.',
        understand: [
          'لتحلّق ثانية واحدة يجب أن يلغي المحرك أثر ثانية من الجاذبية: 1.62 م/ث على القمر. وإذا حلّقت دقيقة فقد أنفقت من الوقود ما يكفي للتوقف من سرعة تقارب 100 م/ث، وما زلت في الجو. ويسمي المهندسون ذلك «فاقد الجاذبية».',
          'ولذلك فإن أوفر هبوط هو السقوط الحر ثم الكبح في اللحظة الأخيرة. وهو أيضًا أخطرها، إذ لا يبقى أي هامش إذا تأخر تشغيل المحرك ثانية واحدة.',
        ],
        investigate: [
          'السرعة التي يستطيع المحرك إزالتها تتبع معادلة الصاروخ: Δv = 3,050 × ln(الكتلة قبل ÷ الكتلة بعد). والسرعة التي عليه إزالتها هي سرعتك الأولى مضافًا إليها الجاذبية مضروبة في زمن الطيران.',
          'الرسم البياني مأخوذ من آخر هبوط لك في هذه الصفحة. وإذا تخطيت الهبوط فهو يعرض مثالًا.',
        ],
      },
    },
    {
      id: 'design',
      activity: 'design',
      sources: [ROCKET, APOLLO],
      en: {
        nav: 'Design', title: 'Design a better landing', question: 'Now let a computer fly. When should it start braking, and how strong should the engine be?',
        discover: 'The craft falls from 1,000 metres, then brakes at full power from the height you choose. Brake too late and it crashes. Too early and it hovers until the tank is empty.',
        understand: [
          'A stronger engine can wait longer, so it spends less time fighting gravity and saves fuel. Real engines that are stronger are also heavier, which this model leaves out.',
          'Real missions don’t choose the cheapest plan. They start braking a little early and carry spare fuel, so that they can dodge a boulder or recover from a mistake. The best design is the one that still works when something goes wrong.',
        ],
        investigate: [
          'The lowest safe height is where the distance needed to stop, v² ÷ 2(a − g), equals the height left. Here a is thrust ÷ mass, and v² = 40² + 2 × 1.62 × (1,000 − height).',
          'After braking to 2 m/s the craft holds that speed to the ground. The tank holds 600 kg. The motion is worked out in steps of 1/60 of a second and has been checked against the exact equations.',
        ],
      },
      ar: {
        nav: 'التصميم', title: 'صمّم هبوطًا أفضل', question: 'دع الحاسوب يقود الآن. متى يبدأ الكبح، وما قوة المحرك المناسبة؟',
        discover: 'تسقط المركبة من ارتفاع 1,000 متر ثم تكبح بكامل القوة من الارتفاع الذي تختاره. إذا تأخر الكبح تحطمت، وإذا بكّر حلّقت حتى يفرغ الخزان.',
        understand: [
          'يستطيع المحرك الأقوى أن ينتظر أكثر، فيقضي وقتًا أقل في مقاومة الجاذبية ويوفر الوقود. لكن المحركات الأقوى في الواقع أثقل أيضًا، وهذا ما يهمله النموذج.',
          'لا تختار البعثات الحقيقية أوفر خطة. بل تبدأ الكبح أبكر قليلًا وتحمل وقودًا احتياطيًا، حتى تتفادى صخرة أو تصحح خطأ. فأفضل تصميم هو الذي يظل يعمل حين يقع خلل.',
        ],
        investigate: [
          'أدنى ارتفاع آمن هو الذي تتساوى عنده المسافة اللازمة للتوقف، v² ÷ 2(a − g)، مع الارتفاع المتبقي. وهنا a هي الدفع ÷ الكتلة، وv² = 40² + 2 × 1.62 × (1,000 − الارتفاع).',
          'بعد الكبح إلى 2 م/ث تحافظ المركبة على هذه السرعة حتى السطح. ويتسع الخزان لـ 600 كغ. وتُحسب الحركة بخطوات مقدارها 1/60 من الثانية، وقد قورنت بالمعادلات الدقيقة.',
        ],
      },
    },
  ],
  next: [
    { href: '/journeys/understanding-orbits', en: 'Understanding orbits', ar: 'كيف تعمل المدارات؟', why: { en: 'Throw a ball around the world, and find out why satellites don’t fall.', ar: 'ارمِ كرة حول العالم، واكتشف لماذا لا تسقط الأقمار الصناعية.' } },
    { href: '/play/gravity', en: 'Bend a path with gravity', ar: 'احنِ مسارًا بالجاذبية', why: { en: 'You fought gravity. Now let it do the work.', ar: 'قاومت الجاذبية، والآن دعها تعمل لصالحك.' } },
    { href: '/tools/weight-on-other-planets', en: 'Your weight on the Moon', ar: 'وزنك على القمر', why: { en: 'And how high you could jump there.', ar: 'وإلى أي ارتفاع تستطيع القفز هناك.' } },
    { href: '/questions/why-do-we-see-only-one-side-of-the-moon', en: 'Why do we see only one side of the Moon?', ar: 'لماذا نرى وجهًا واحدًا فقط من القمر؟', why: { en: 'All the Apollo landings were on it.', ar: 'كل هبوط لأبولو كان عليه.' } },
    { href: '/questions/why-does-the-moon-turn-red', en: 'Why does the Moon turn red in an eclipse?', ar: 'لماذا يصبح القمر أحمر أثناء الخسوف؟', why: { en: 'When Earth gets in the way of the Sun.', ar: 'حين تقف الأرض بينه وبين الشمس.' } },
    { href: '/tools/orbit-calculator', en: 'Put something in orbit around the Moon', ar: 'ضع جسمًا في مدار حول القمر', why: { en: 'Choose a height and a speed, and see what happens.', ar: 'اختر ارتفاعًا وسرعة وانظر ماذا يحدث.' } },
    { href: '/future-missions', en: 'Who is going back?', ar: 'من سيعود إلى هناك؟', why: { en: 'The Artemis missions and what they plan.', ar: 'بعثات أرتميس وما تخطط له.' } },
  ],
}
