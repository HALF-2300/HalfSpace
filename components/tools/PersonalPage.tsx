import Link from 'next/link'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import Faq from '@/components/seo/Faq'
import type { Lang } from '@/lib/tools/personal'
import { AgeTool, BirthMoonTool, WeightTool } from './PersonalTools'

type Page = { title: string; intro: string; body: [heading: string, text: string][]; faq: [string, string][] }
const PAGES: Record<'age' | 'weight' | 'moon', { path: string; en: Page; ar: Page }> = {
  age: {
    path: '/tools/age-on-other-planets',
    en: {
      title: 'Your age on other planets',
      intro: 'A year is one trip around the Sun, and every planet takes a different time to make it. Enter your date of birth to see how many trips you would have made on each.',
      body: [
        ['Why your age changes', 'On Earth you turn a year older every 365 days because that is how long our planet takes to go around the Sun. Mercury, close in and fast, needs only 88 days. Neptune, 30 times farther out than Earth, needs almost 165 of our years, so nobody has ever lived to be one there.'],
        ['How it is worked out', 'Your age in days is divided by the length of each planet’s year. The length of the year grows with distance from the Sun, by a rule that Johannes Kepler found in 1619: the square of the period goes with the cube of the distance.'],
      ],
      faq: [
        ['On which planet would I be oldest?', 'Mercury. Its year is about a quarter of ours, so your age there is just over four times your age on Earth.'],
        ['Would I really age more slowly on Neptune?', 'No. Your body would age as it does here. Only the number of birthdays changes, because the year is longer.'],
        ['Does Pluto still have a year?', 'Yes. It is a dwarf planet, but it goes around the Sun like the others, once every 248 Earth years. It was discovered in 1930 and has not yet completed one trip since.'],
      ],
    },
    ar: {
      title: 'عمرك على الكواكب الأخرى',
      intro: 'السنة دورة واحدة حول الشمس، ولكل كوكب مدة مختلفة لإتمامها. أدخل تاريخ ميلادك لترى كم دورة كنت ستتم على كل كوكب.',
      body: [
        ['لماذا يتغير عمرك؟', 'على الأرض يزيد عمرك سنة كل 365 يومًا، لأن هذه هي المدة التي يحتاجها كوكبنا ليدور حول الشمس. أما عطارد القريب والسريع فيحتاج إلى 88 يومًا فقط. ونبتون، الأبعد من الأرض بنحو 30 مرة، يحتاج إلى قرابة 165 سنة من سنواتنا، فلم يعش أحد قط حتى يبلغ سنة واحدة هناك.'],
        ['كيف يُحسب ذلك؟', 'يُقسم عمرك بالأيام على طول السنة في كل كوكب. ويزداد طول السنة مع البعد عن الشمس وفق قاعدة اكتشفها يوهانس كبلر عام 1619: مربع مدة الدوران يتناسب مع مكعب المسافة.'],
      ],
      faq: [
        ['على أي كوكب أكون أكبر عمرًا؟', 'على عطارد. فسنته نحو ربع سنتنا، ولذلك يكون عمرك هناك أكثر بقليل من أربعة أضعاف عمرك على الأرض.'],
        ['هل سأشيخ أبطأ فعلًا على نبتون؟', 'لا. يشيخ جسمك كما يشيخ هنا. يتغير عدد أعياد الميلاد فقط لأن السنة أطول.'],
        ['هل لبلوتو سنة؟', 'نعم. هو كوكب قزم، لكنه يدور حول الشمس مثل غيره مرة كل 248 سنة أرضية. وقد اكتُشف عام 1930 ولم يكمل دورة واحدة منذ ذلك الحين.'],
      ],
    },
  },
  weight: {
    path: '/tools/weight-on-other-planets',
    en: {
      title: 'Your weight on other planets',
      intro: 'You would feel light as a child on the Moon and heavy as a piano on Jupiter. Enter your weight to see what a bathroom scale would show on each world, and how high you could jump.',
      body: [
        ['Weight is not mass', 'Your mass is how much matter you are made of, and it is the same everywhere. Your weight is how hard gravity pulls on it. A scale measures the pull, so it shows a different number on each planet.'],
        ['What decides the pull', 'Two things: how much mass the planet has, and how far you are from its centre. Saturn has 95 times Earth’s mass, but it is so wide that the pull at the top of its clouds is slightly weaker than ours.'],
      ],
      faq: [
        ['Where would I weigh the least?', 'Of the worlds here, on Pluto: about 7% of your weight on Earth. On a small asteroid you would weigh almost nothing, and a jump could carry you into space.'],
        ['Could I stand on Jupiter?', 'No. It has no solid surface. The figure is for the height in its clouds where the pressure equals that at sea level on Earth, and you would sink on down.'],
        ['Why are Mars and Mercury the same?', 'Mars is larger and has twice the mass, but Mercury is much denser, so its surface is closer to its centre. The two effects happen to cancel out almost exactly.'],
      ],
    },
    ar: {
      title: 'وزنك على الكواكب الأخرى',
      intro: 'ستشعر بخفة طفل على القمر وبثقل كبير على المشتري. أدخل وزنك لترى ما سيُظهره الميزان على كل عالم، وإلى أي ارتفاع تستطيع القفز.',
      body: [
        ['الوزن ليس الكتلة', 'الكتلة هي مقدار المادة في جسمك، وهي نفسها في كل مكان. أما الوزن فهو شدة جذب الجاذبية لهذه المادة. ويقيس الميزان هذا الجذب، فيُظهر رقمًا مختلفًا على كل كوكب.'],
        ['ما الذي يحدد قوة الجذب؟', 'أمران: كتلة الكوكب وبعدك عن مركزه. فكتلة زحل 95 ضعف كتلة الأرض، لكنه عريض جدًا حتى إن الجذب عند أعلى سحبه أضعف قليلًا من جذب الأرض.'],
      ],
      faq: [
        ['أين يكون وزني أقل؟', 'من بين العوالم هنا على بلوتو: نحو 7٪ من وزنك على الأرض. وعلى كويكب صغير لن تزن شيئًا تقريبًا، وقد تحملك قفزة واحدة إلى الفضاء.'],
        ['هل أستطيع الوقوف على المشتري؟', 'لا، فليس له سطح صلب. والرقم هنا محسوب عند الارتفاع الذي يساوي فيه ضغط سحبه ضغط الهواء عند سطح البحر على الأرض، وستواصل الهبوط بعده.'],
        ['لماذا يتساوى الوزن على المريخ وعطارد؟', 'المريخ أكبر وكتلته ضعف كتلة عطارد، لكن عطارد أكثر كثافة فسطحه أقرب إلى مركزه. ويصادف أن التأثيرين يلغي أحدهما الآخر تقريبًا.'],
      ],
    },
  },
  moon: {
    path: '/tools/birthday-moon',
    en: {
      title: 'The Moon on your birthday',
      intro: 'See how the Moon looked on the day you were born, drawn from NASA’s map of its surface. Save the picture, and find out when your birthday next meets a full Moon.',
      body: [
        ['How the Moon changes', 'The Moon is always half lit by the Sun. As it goes around us we see more or less of the lit half, from new Moon to full Moon and back in 29.5 days. The picture shows it as seen from the northern hemisphere; from the south it appears upside down.'],
        ['How it is worked out', 'The Moon’s position is computed for noon Universal Time on your birth date, so the lit share can differ by a few percent from what was seen at the hour you were born. The surface comes from NASA’s Lunar Reconnaissance Orbiter.'],
      ],
      faq: [
        ['How often is there a full Moon on your birthday?', 'About once every 29 or 30 years on average, though not evenly. Every 19 years the phases fall on nearly the same dates again, so a full Moon birthday is often followed by another 19 years later.'],
        ['Does the Moon’s phase affect a baby’s character?', 'There is no scientific evidence that it does. It is simply a nice thing to know about the day you arrived.'],
        ['Are more babies born at full Moon?', 'No. Studies of millions of births have found no link with the phases of the Moon.'],
      ],
    },
    ar: {
      title: 'القمر يوم ولادتك',
      intro: 'شاهد كيف كان القمر يوم ولدت، مرسومًا من خريطة ناسا لسطحه. احفظ الصورة، واعرف متى يوافق عيد ميلادك بدرًا.',
      body: [
        ['كيف يتغير القمر؟', 'تضيء الشمس نصف القمر دائمًا. وأثناء دورانه حولنا نرى من النصف المضاء أكثر أو أقل، من المحاق إلى البدر ثم إلى المحاق في 29.5 يومًا. تُظهر الصورة القمر كما يُرى من نصف الكرة الشمالي، أما من الجنوب فيبدو مقلوبًا.'],
        ['كيف يُحسب ذلك؟', 'يُحسب موقع القمر عند الظهر بالتوقيت العالمي في تاريخ ميلادك، فقد تختلف نسبة الإضاءة قليلًا عما كانت عليه ساعة ولادتك. أما صورة السطح فمن مسبار ناسا «لونار ريكونيسانس أوربيتر».'],
      ],
      faq: [
        ['كل كم سنة يوافق البدر عيد ميلادي؟', 'مرة كل 29 أو 30 سنة في المتوسط، لكن دون انتظام. وتعود الأطوار إلى التواريخ نفسها تقريبًا كل 19 سنة، فكثيرًا ما يتكرر البدر في عيد ميلادك بعد 19 سنة.'],
        ['هل يؤثر طور القمر في شخصية المولود؟', 'لا يوجد دليل علمي على ذلك. إنها فقط معلومة جميلة عن اليوم الذي جئت فيه.'],
        ['هل تزداد الولادات عند اكتمال القمر؟', 'لا. لم تجد دراسات شملت ملايين الولادات أي صلة بأطوار القمر.'],
      ],
    },
  },
}

export default function PersonalPage({ tool, lang }: { tool: keyof typeof PAGES; lang: Lang }) {
  const page = PAGES[tool][lang]
  const base = lang === 'ar' ? '/ar' : ''
  const Tool = { age: AgeTool, weight: WeightTool, moon: BirthMoonTool }[tool]
  const others = (Object.keys(PAGES) as (keyof typeof PAGES)[]).filter((key) => key !== tool)
  return (
    <div className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-28 text-gray-200 sm:px-6">
      <Breadcrumbs lang={lang} items={[...(lang === 'en' ? ([['Tools', '/tools']] as [string, string][]) : []), [page.title, `${base}${PAGES[tool].path}`]]} />
      <h1 className="mt-4 text-4xl font-bold leading-tight text-white sm:text-5xl">{page.title}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-300">{page.intro}</p>
      <div className="mt-8">
        <Tool lang={lang} />
      </div>
      <div className="mt-14 max-w-3xl text-lg leading-relaxed">
        {page.body.map(([heading, text]) => (
          <section key={heading} className="mt-10">
            <h2 className="text-2xl font-bold text-white">{heading}</h2>
            <p className="mt-3">{text}</p>
          </section>
        ))}
        <div className="mt-12">
          <Faq title={lang === 'ar' ? 'أسئلة' : 'Questions'} items={page.faq} />
        </div>
        <nav aria-label={lang === 'ar' ? 'المزيد' : 'More'} className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-base font-semibold text-purple-300">
          {others.map((key) => <Link key={key} href={`${base}${PAGES[key].path}`} className="py-1 hover:text-purple-200">{PAGES[key][lang].title}</Link>)}
          <Link href={`${base}/play/daily`} className="py-1 hover:text-purple-200">{lang === 'ar' ? 'تحدي اليوم' : 'Today’s challenge'}</Link>
          <Link href={`${base}/questions`} className="py-1 hover:text-purple-200">{lang === 'ar' ? 'أسئلة الفضاء' : 'Space questions, answered'}</Link>
          <Link href={`${base}/planets`} className="py-1 hover:text-purple-200">{lang === 'ar' ? 'الكواكب' : 'The planets'}</Link>
        </nav>
      </div>
    </div>
  )
}
