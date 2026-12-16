import PageTemplate from '@/components-ar/PageTemplate'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/space-technology')

export default function SpaceTechnologyPage() {
  return (
    <PageTemplate
      title="تقنيات الفضاء"
      subtitle="ابتكارات لاستكشاف الفضاء"
      heroImage="https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=1920"
      heroImageAlt="تقنيات الفضاء"
      didYouKnow={[
        "يستخدم الدفع الأيوني الوقود بكفاءة تصل إلى 10 أضعاف كفاءة الصواريخ الكيميائية!",
        "قد تبني الطباعة ثلاثية الأبعاد في الفضاء منشآت على المريخ!",
        "تستخدم الأشرعة الشمسية ضغط الضوء للدفع، ولا تحتاج إلى وقود!",
        "جعلت الصواريخ القابلة لإعادة الاستخدام عمليات الإطلاق أرخص بكثير!",
      ]}
      sections={[
        {
          title: "تقنيات الصواريخ",
          content: (
            <div className="space-y-4">
              <p>Modern rockets use advanced propulsion systems:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                <li><strong className="text-white">Chemical Rockets:</strong> Use liquid or solid propellants for thrust - most common today</li>
                <li><strong className="text-white">Ion Propulsion:</strong> More efficient for long missions, used by deep space probes - 10x more efficient</li>
                <li><strong className="text-white">Reusable Rockets:</strong> SpaceX's Falcon 9 and Starship reduce launch costs by 90%</li>
                <li><strong className="text-white">Nuclear Propulsion:</strong> Being developed for faster interplanetary travel</li>
              </ul>
            </div>
          ),
        },
        {
          title: "استخدام الموارد في موقعها",
          content: "تتيح تقنية استخدام الموارد في موقعها (ISRU) للمهمات المقبلة الاستفادة من موارد موجودة في الفضاء بدل نقل كل شيء من الأرض. ويشمل ذلك استخراج الماء من جليد القمر، وإنتاج الأكسجين من الغلاف الجوي للمريخ، وبناء منشآت بالطباعة ثلاثية الأبعاد من مواد محلية. وهذه التقنية ضرورية لاستكشاف مستدام للفضاء وللاستيطان فيه. وقد تتيح إقامة مستوطنات دائمة على القمر والمريخ.",
        },
        {
          title: "تقنيات المستقبل",
          content: "تَعِد تقنيات ناشئة بإحداث ثورة في السفر عبر الفضاء. فالأشرعة الشمسية تستخدم ضغط الضوء للدفع. وقد توفّر المصاعد الفضائية وصولًا رخيصًا إلى المدار. وقد تتيح صواريخ الاندماج رحلات سريعة في أرجاء المجموعة الشمسية. وقد توفّر الاتصالات الكمومية اتصالًا آمنًا عبر مسافات شاسعة. وقد تجعل هذه التقنيات السفر في الفضاء أمرًا معتادًا كما هو السفر بالطائرة اليوم.",
        }
      ]}
      facts={[
        { fact: "تعمل المحركات الأيونية سنوات", icon: "⚡" },
        { fact: "تعمل الطباعة ثلاثية الأبعاد في انعدام الجاذبية الظاهري", icon: "🖨️" },
        { fact: "الأشرعة الشمسية لا تحتاج إلى وقود", icon: "⛵" },
        { fact: "الصواريخ القابلة لإعادة الاستخدام تهبط بنفسها", icon: "🚀" },
      ]}
      relatedLinks={[
        { name: "المهمات الفضائية", href: "/ar/missions" },
        { name: "مهمات المستقبل", href: "/ar/future-missions" },
        { name: "المحطات الفضائية", href: "/ar/space-stations" }
      ]}
    />
  )
}

