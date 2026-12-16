import PageTemplate from '@/components-ar/PageTemplate'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/big-bang')

export default function BigBangPage() {
  return (
    <PageTemplate
      title="الانفجار العظيم"
      subtitle="أصل كل شيء"
      heroImage="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1920"
      heroImageAlt="الانفجار العظيم"
      didYouKnow={[
        "حدث الانفجار العظيم قبل 13.8 مليار سنة!",
        "في اللحظة الأولى كان كل ما نراه اليوم محشورًا في حيّز أصغر من الذرة!",
        "إشعاع الخلفية الكونية الميكروي بقايا إشعاع من الانفجار العظيم!",
        "تمدد الكون أسرع من الضوء في الجزء الأول من الثانية!",
      ]}
      sections={[
        {
          title: "البداية",
          content: "تصف نظرية الانفجار العظيم كيف بدأ الكون نقطةً شديدة الحرارة والكثافة قبل نحو 13.8 مليار سنة، وما زال يتمدد منذ ذلك الحين. في لحظة الانفجار العظيم كان الكون كله مضغوطًا في نقطة تفرد، أي نقطة كثافتها لا نهائية. وفي الجزء الأول من الثانية تمدد الكون بسرعة أكبر من سرعة الضوء في حدث يسمى التضخم.",
          image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800",
          imageAlt: "الانفجار العظيم"
        },
        {
          title: "الأدلة",
          content: "تدعم نظرية الانفجار العظيم أدلة كثيرة: إشعاع الخلفية الكونية الميكروي (حرارة متبقية من الانفجار العظيم)، وتمدد الكون الذي نرصده، ووفرة العناصر الخفيفة (الهيدروجين والهيليوم)، والبنية الواسعة النطاق للكون. ويُعد إشعاع الخلفية الكونية الميكروي، الذي اكتُشف عام 1965، «الدليل القاطع» على الانفجار العظيم.",
        },
        {
          title: "الخط الزمني",
          content: (
            <div className="space-y-4">
              <p>Key moments in the Big Bang timeline:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                <li><strong className="text-white">0 seconds:</strong> Big Bang - universe begins</li>
                <li><strong className="text-white">10⁻³⁶ seconds:</strong> Inflation - rapid expansion</li>
                <li><strong className="text-white">3 minutes:</strong> First atoms form (hydrogen, helium)</li>
                <li><strong className="text-white">380,000 years:</strong> Universe becomes transparent - light can travel</li>
                <li><strong className="text-white">200 million years:</strong> First stars form</li>
                <li><strong className="text-white">9 billion years:</strong> Our Solar System forms</li>
              </ul>
            </div>
          ),
        }
      ]}
      facts={[
        { fact: "عمر الكون 13.8 مليار سنة", icon: "⏰" },
        { fact: "درجة حرارة إشعاع الخلفية الكونية الميكروي 2.7 كلفن", icon: "🌡️" },
        { fact: "ما زال الكون يتمدد اليوم", icon: "📈" },
        { fact: "خلق الانفجار العظيم المكان والزمان", icon: "🌌" },
      ]}
      timeline={[
        { year: '0', title: 'Big Bang', description: 'Universe begins from a singularity', icon: '💥' },
        { year: '10⁻³⁶ s', title: 'Inflation', description: 'Universe expands faster than light', icon: '📈' },
        { year: '3 min', title: 'Nucleosynthesis', description: 'First atoms form', icon: '⚛️' },
        { year: '380,000 yr', title: 'Recombination', description: 'Universe becomes transparent', icon: '💡' },
        { year: '200M yr', title: 'First Stars', description: 'Stars begin to form', icon: '⭐' },
      ]}
      relatedLinks={[
        { name: "علم الكونيات", href: "/ar/cosmology" },
        { name: "الطاقة المظلمة", href: "/ar/dark-energy" },
        { name: "المادة المظلمة", href: "/ar/dark-matter" }
      ]}
    />
  )
}

