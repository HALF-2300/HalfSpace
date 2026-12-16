import PageTemplate from '@/components-ar/PageTemplate'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/space-weather')

export default function SpaceWeatherPage() {
  return (
    <PageTemplate
      title="طقس الفضاء"
      subtitle="تأثير الشمس في الفضاء"
      heroImage="https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=1920"
      heroImageAlt="طقس الفضاء"
      didYouKnow={[
        "قد تُطلق التوهجات الشمسية طاقة تعادل ملايين القنابل النووية!",
        "عطّل حدث كارينغتون عام 1859 أنظمة التلغراف في أنحاء العالم!",
        "يظهر الشفق القطبي حين تتفاعل جسيمات الشمس مع المجال المغناطيسي للأرض!",
        "قد يعطّل طقس الفضاء الأقمار الاصطناعية وشبكات الكهرباء والاتصالات!",
      ]}
      sections={[
        {
          title: "ما طقس الفضاء؟",
          content: "طقس الفضاء هو الظروف في الفضاء التي قد تؤثر في الأرض وفي التقنيات الموجودة في الفضاء. يحركه نشاط الشمس، ومنه التوهجات الشمسية والانبعاثات الكتلية الإكليلية والرياح الشمسية. وقد تعطّل هذه الظواهر الأقمار الاصطناعية وشبكات الكهرباء والاتصالات، وتشكّل خطر إشعاع على رواد الفضاء. ولذلك فإن فهم طقس الفضاء والتنبؤ به أمر حيوي لحماية تقنياتنا ومهماتنا الفضائية.",
        },
        {
          title: "النشاط الشمسي",
          content: (
            <div className="space-y-4">
              <p>The Sun's activity varies in an 11-year cycle:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                <li><strong className="text-white">Solar Flares:</strong> Intense bursts of radiation from the Sun's surface</li>
                <li><strong className="text-white">Coronal Mass Ejections:</strong> Massive clouds of charged particles ejected from the Sun</li>
                <li><strong className="text-white">Solar Wind:</strong> Continuous stream of charged particles from the Sun</li>
                <li><strong className="text-white">Sunspots:</strong> Dark regions on the Sun's surface indicating magnetic activity</li>
              </ul>
            </div>
          ),
        },
        {
          title: "تأثيرها في الأرض",
          content: "حين يصل طقس الفضاء إلى الأرض، قد يُحدث الشفق القطبي (الشمالي والجنوبي)، ويعطّل الاتصالات الراديوية، ويُتلف الأقمار الاصطناعية، ويتسبب في أعطال في شبكات الكهرباء. وقد تسبب أشد أحداث طقس الفضاء انقطاعًا واسعًا للكهرباء وأعطالًا في الأقمار الاصطناعية. ففي عام 1859 عطّل حدث كارينغتون أنظمة التلغراف في أنحاء العالم. ولو وقع حدث مماثل اليوم لألحق أضرارًا كارثية بمجتمعنا الذي يعتمد على التقنية.",
        }
      ]}
      facts={[
        { fact: "تدوم الدورة الشمسية 11 عامًا", icon: "☀️" },
        { fact: "يسبب طقس الفضاء الشفق القطبي", icon: "🌌" },
        { fact: "قد يُتلف طقس الفضاء الأقمار الاصطناعية", icon: "🛰️" },
        { fact: "يزداد نشاط الشمس ويقل كل 11 سنة تقريبًا", icon: "🌍" },
      ]}
      relatedLinks={[
        { name: "النجوم", href: "/ar/stars" },
        { name: "المجموعة الشمسية", href: "/ar/solar-system" },
        { name: "رواد الفضاء", href: "/ar/astronauts" }
      ]}
    />
  )
}

