import PageTemplate from '@/components-ar/PageTemplate'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/life-in-space')

export default function LifeInSpacePage() {
  return (
    <PageTemplate
      title="الحياة في الفضاء"
      subtitle="التأقلم مع الحدود الأخيرة"
      heroImage="https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=1920"
      heroImageAlt="الحياة في الفضاء"
      didYouKnow={[
        "قد يزداد طول رائد الفضاء بنحو 5 سنتيمترات في الفضاء، لأن العمود الفقري يتمدد!",
        "على رواد الفضاء أن يتمرنوا 2.5 ساعة كل يوم لمنع فقدان العضلات والعظام.",
        "طعم الطعام يختلف في الفضاء، ويفضّل رواد الفضاء الأطعمة الحارة!",
        "يرى رواد الفضاء 16 شروقاً وغروباً كل يوم على محطة الفضاء الدولية!",
      ]}
      sections={[
        {
          title: "آثار انعدام الوزن",
          content: (
            <div className="space-y-4">
              <p>Living in space affects the human body in many ways:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                <li><strong className="text-white">Bone Loss:</strong> Astronauts lose 1-2% of bone mass per month</li>
                <li><strong className="text-white">Muscle Atrophy:</strong> Muscles weaken without gravity's resistance</li>
                <li><strong className="text-white">Fluid Shifts:</strong> Body fluids move upward, causing facial puffiness</li>
                <li><strong className="text-white">Vision Changes:</strong> Some astronauts experience vision problems</li>
                <li><strong className="text-white">Radiation Exposure:</strong> Higher risk from cosmic radiation</li>
              </ul>
            </div>
          ),
        },
        {
          title: "الحياة اليومية",
          content: "يتبع رواد الفضاء روتيناً صارماً للحفاظ على صحتهم وإنتاجيتهم. يتمرنون 2.5 ساعة كل يوم بأجهزة خاصة. وتُخطَّط وجباتهم بعناية وتُعبَّأ في عبوات. وللنوم يربطون أنفسهم داخل أكياس نوم. وللنظافة الشخصية يستخدمون منتجات لا تحتاج إلى شطف ومعدات خاصة. ومع هذه الصعوبات، يصف رواد الفضاء التجربة بأنها تغيّرهم من الداخل، ويتحدثون عن مناظر مذهلة للأرض.",
        },
        {
          title: "مساكن المستقبل",
          content: "يجب أن تكتفي مساكن الفضاء المستقبلية بنفسها، بأنظمة دعم حياة مغلقة تعيد تدوير الهواء والماء والنفايات. وستحتاج إلى حماية من الإشعاع، وجاذبية صناعية (ربما بالدوران)، وإمكانية زراعة الغذاء. ستكون هذه المساكن ضرورية للمهمات الطويلة في الفضاء، ولاستيطان المريخ وما بعده في النهاية. ويمكن للطباعة ثلاثية الأبعاد أن تبني المساكن من مواد محلية.",
        }
      ]}
      facts={[
        { fact: "رواد الفضاء يتمرنون 2.5 ساعة كل يوم", icon: "💪" },
        { fact: "يجب تحضير الطعام بطريقة خاصة للفضاء", icon: "🍽️" },
        { fact: "النوم يحتاج إلى الربط بإحكام", icon: "😴" },
        { fact: "الماء يُعاد تدويره من الهواء والنفايات", icon: "💧" },
      ]}
      relatedLinks={[
        { name: "رواد الفضاء", href: "/ar/astronauts" },
        { name: "محطات الفضاء", href: "/ar/space-stations" },
        { name: "المريخ", href: "/ar/mars" },
        { name: "المهمات المستقبلية", href: "/ar/future-missions" }
      ]}
    />
  )
}

