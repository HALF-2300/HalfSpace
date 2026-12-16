import PageTemplate from '@/components-ar/PageTemplate'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/astronauts')

export default function AstronautsPage() {
  return (
    <PageTemplate
      title="رواد الفضاء"
      subtitle="أبطال استكشاف الفضاء"
      heroImage="https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=1920"
      heroImageAlt="رائد فضاء"
      didYouKnow={[
        "قد يزداد طول رائد الفضاء حتى 2 بوصة في الفضاء لأن العمود الفقري يتمدد!",
        "أطول رحلة فضائية واحدة استمرت 437 يومًا، قام بها فاليري بولياكوف على متن المحطة مير.",
        "على رواد الفضاء أن يمارسوا الرياضة 2.5 ساعة يوميًا لمنع ضمور العضلات وهشاشة العظام.",
        "سافر إلى الفضاء أكثر من 600 شخص منذ رحلة يوري غاغارين التاريخية!",
      ]}
      sections={[
        {
          title: "رواد الفضاء الأوائل",
          content: (
            <div className="space-y-4">
              <p>Astronauts are the brave individuals who venture into space, pushing the boundaries of human exploration:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                <li><strong className="text-white">Yuri Gagarin (1961):</strong> First human in space - "Let's go!"</li>
                <li><strong className="text-white">Neil Armstrong (1969):</strong> First person to walk on the Moon - "That's one small step..."</li>
                <li><strong className="text-white">Valentina Tereshkova (1963):</strong> First woman in space</li>
                <li><strong className="text-white">Sally Ride (1983):</strong> First American woman in space</li>
                <li><strong className="text-white">John Glenn (1962):</strong> First American to orbit Earth</li>
              </ul>
            </div>
          ),
        },
        {
          title: "الاختيار والتدريب",
          content: "يحتاج من يريد أن يصبح رائد فضاء إلى تدريب وإعداد طويلين. يجب أن يحمل المرشح شهادات عليا في العلوم أو الهندسة أو الرياضيات، وأن تكون له سنوات من الخبرة المهنية. ثم يخضع لاختبارات بدنية ونفسية صارمة، ويتدرب سنوات في أجهزة المحاكاة وفي مرافق تحت الماء وفي بيئات قاسية استعدادًا للمهمات الفضائية. ويتعلم قيادة المركبات الفضائية، والقيام بالسير في الفضاء، وإجراء التجارب العلمية.",
        },
        {
          title: "الحياة في الفضاء",
          content: "الحياة في الفضاء مليئة بالتحديات. يعيش الرواد في انعدام الجاذبية تقريبًا، وهذا يؤثر في أجسامهم بطرق عدة. عليهم أن يمارسوا الرياضة كل يوم لمنع ضمور العضلات وهشاشة العظام. وتحتاج الأعمال اليومية، مثل الأكل والنوم والنظافة الشخصية، إلى معدات وطرق خاصة. ورغم ذلك يجري الرواد أبحاثًا علمية مهمة ويصونون محطة الفضاء الدولية. ويصف كثيرون رؤية الأرض من الفضاء بأنها تجربة تغيّر النظرة إلى الحياة.",
        }
      ]}
      facts={[
        { fact: "مشى 12 شخصًا على سطح القمر", icon: "🌙" },
        { fact: "يرى رواد محطة الفضاء الدولية 16 شروقًا للشمس كل يوم", icon: "☀️" },
        { fact: "قد تستمر مهمة السير في الفضاء حتى 8 ساعات", icon: "🚶" },
        { fact: "أكبر من دار حول الأرض سنًا هو جون غلين، وكان عمره 77 عامًا", icon: "👴" },
      ]}
      relatedLinks={[
        { name: "محطات الفضاء", href: "/ar/space-stations" },
        { name: "الحياة في الفضاء", href: "/ar/life-in-space" },
        { name: "المهمات الفضائية", href: "/ar/missions" },
        { name: "تاريخ الفضاء", href: "/ar/space-history" }
      ]}
    />
  )
}

