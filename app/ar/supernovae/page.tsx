import PageTemplate from '@/components-ar/PageTemplate'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/supernovae')

export default function SupernovaePage() {
  return (
    <PageTemplate
      title="المستعرات العظمى"
      subtitle="انفجارات النجوم"
      heroImage="https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=1920"
      heroImageAlt="المستعرات العظمى"
      didYouKnow={[
        "قد يفوق المستعر الأعظم في سطوعه مجرة كاملة لعدة أسابيع!",
        "تصنع المستعرات العظمى كثيرًا من العناصر الثقيلة في الكون!",
        "آخر مستعر أعظم في مجرتنا شوهد بالعين المجردة كان في عام 1604!",
        "يطلق المستعر الأعظم في ثوانٍ طاقة أكبر مما ستطلقه الشمس طوال عمرها!",
      ]}
      sections={[
        {
          title: "ما المستعرات العظمى؟",
          content: "المستعرات العظمى هي موت انفجاري للنجوم الضخمة، وهي من أشد الأحداث طاقة في الكون. حين ينفد وقود النجم الضخم ينهار قلبه، فيحدث انفجار هائل قد يفوق سطوعه لفترة وجيزة سطوع مجرة كاملة. والمستعرات العظمى مهمة للكون، لأنها تصنع عناصر مثل الأكسجين والسيليكون والحديد وتنشرها في الفضاء. أما أثقل العناصر كالذهب فيأتي معظمها من تصادم النجوم النيوترونية.",
          image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800",
          imageAlt: "مستعر أعظم"
        },
        {
          title: "أنواع المستعرات العظمى",
          content: (
            <div className="space-y-4">
              <p>There are two main types of supernovae:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                <li><strong className="text-white">Type I:</strong> Occur in binary star systems when a white dwarf accumulates too much mass</li>
                <li><strong className="text-white">Type II:</strong> Occur when massive stars (8+ solar masses) exhaust their nuclear fuel and collapse</li>
              </ul>
              <p>Both types release enormous amounts of energy and create heavy elements that enrich the universe.</p>
            </div>
          ),
        },
        {
          title: "البقايا والنجوم النيوترونية",
          content: "بعد انفجار المستعر الأعظم، يعتمد ما يتبقى على كتلة النجم الأصلي. فالنجوم التي تتراوح كتلتها بين 8 و20 كتلة شمسية تترك نجومًا نيوترونية، وهي أجرام شديدة الكثافة يبلغ عرضها 20 كم فقط. أما النجوم الأضخم فتكوّن ثقوبًا سوداء. وتصبح القشرة المتمددة من مادة الانفجار بقايا مستعر أعظم، وقد تبقى آلاف السنين وتواصل التمدد في الفضاء.",
        }
      ]}
      facts={[
        { fact: "يحدث مستعر أعظم مرة كل قرن تقريبًا في مجرتنا", icon: "💥" },
        { fact: "قد يتجاوز عرض بقايا المستعر الأعظم 100 سنة ضوئية", icon: "🌌" },
        { fact: "سديم السرطان بقايا مستعر أعظم حدث عام 1054 م", icon: "🦀" },
        { fact: "تصنع المستعرات العظمى عناصر أثقل من الحديد", icon: "⚛️" },
      ]}
      relatedLinks={[
        { name: "النجوم", href: "/ar/stars" },
        { name: "النجوم النيوترونية", href: "/ar/neutron-stars" },
        { name: "الثقوب السوداء", href: "/ar/black-holes" }
      ]}
    />
  )
}

