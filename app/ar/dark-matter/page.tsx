import PageTemplate from '@/components-ar/PageTemplate'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/dark-matter')

export default function DarkMatterPage() {
  return (
    <PageTemplate
      title="المادة المظلمة"
      subtitle="الكون الخفي"
      heroImage="https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=1920"
      heroImageAlt="المادة المظلمة"
      didYouKnow={[
        "المادة المظلمة تشكل 27% من الكون، أي 5 أضعاف المادة العادية!",
        "لا نراها، لكننا نعرف أنها موجودة من أثرها الجذبوي!",
        "المادة المظلمة لا تتفاعل مع الضوء إطلاقًا، فهي خفية تمامًا!",
        "لولا المادة المظلمة لما كانت كتلة المجرات كافية لتبقى متماسكة!",
      ]}
      sections={[
        {
          title: "ما هي المادة المظلمة؟",
          content: "المادة المظلمة مادة غامضة تشكل نحو 27% من الكون. لا تصدر الضوء ولا تمتصه ولا تعكسه، ولهذا لا تراها التلسكوبات. نعرف أنها موجودة من أثر جاذبيتها في المادة المرئية وفي الضوء وفي بنية الكون. فلولاها لما كانت كتلة المجرات كافية لتبقى متماسكة، ولما كانت للكون البنية التي نراها. وهي من أكبر ألغاز الفيزياء.",
        },
        {
          title: "أدلة وجود المادة المظلمة",
          content: (
            <div className="space-y-4">
              <p>Multiple lines of evidence point to dark matter's existence:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                <li><strong className="text-white">Galaxy Rotation Curves:</strong> Stars orbit galaxies faster than expected based on visible matter</li>
                <li><strong className="text-white">Gravitational Lensing:</strong> Light bends around invisible mass</li>
                <li><strong className="text-white">Cosmic Microwave Background:</strong> Patterns in the early universe require dark matter</li>
                <li><strong className="text-white">Galaxy Clusters:</strong> Need dark matter to explain their structure and motion</li>
              </ul>
            </div>
          ),
        },
        {
          title: "البحث مستمر",
          content: "رصد المادة المظلمة مباشرة صعب جدًا لأنها بالكاد تتفاعل مع المادة العادية. تبحث تجارب في مختبرات عميقة تحت الأرض عن تفاعلات نادرة. وتحاول مسرّعات الجسيمات صنع جسيمات المادة المظلمة. وترسم التلسكوبات الفضائية خرائط لتوزعها. وقد يغير حل لغز المادة المظلمة فهمنا للفيزياء وللكون.",
        }
      ]}
      facts={[
        { fact: "المادة المظلمة 27% من الكون", icon: "🌑" },
        { fact: "لا يمكن رؤيتها ولا رصدها مباشرة", icon: "👻" },
        { fact: "هي التي تُبقي المجرات متماسكة", icon: "🌌" },
        { fact: "المادة المظلمة لا تتفاعل مع الضوء", icon: "🚫" },
      ]}
      relatedLinks={[
        { name: "علم الكونيات", href: "/ar/cosmology" },
        { name: "المجرات", href: "/ar/galaxies" },
        { name: "الثقوب السوداء", href: "/ar/black-holes" }
      ]}
    />
  )
}

