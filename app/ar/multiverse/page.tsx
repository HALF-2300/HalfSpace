import PageTemplate from '@/components-ar/PageTemplate'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/multiverse')

export default function MultiversePage() {
  return (
    <PageTemplate
      title="الأكوان المتعددة"
      subtitle="أكوان كثيرة"
      heroImage="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1920"
      heroImageAlt="الأكوان المتعددة"
      didYouKnow={[
        "تقترح نظرية الأكوان المتعددة أن عدد الأكوان قد يكون لا نهائياً!",
        "قد تكون لكل كون قوانين فيزيائية مختلفة!",
        "الأكوان المتعددة فكرة نظرية لم يثبتها أحد!",
        "تقترح بعض النظريات أن كوننا مجرد فقاعة واحدة ضمن أكوان متعددة!",
      ]}
      sections={[
        {
          title: "ما هي الأكوان المتعددة؟",
          content: "الأكوان المتعددة فكرة نظرية تقترح أن كوننا قد يكون واحداً من أكوان كثيرة. وتقدّم نسخ النظرية آليات مختلفة. فبعضها يرى عدداً لا نهائياً من الأكوان بثوابت فيزيائية مختلفة، وبعضها يرى أكواناً موازية في أبعاد أعلى، وبعضها يرى أن كوننا فقاعة واحدة في «رغوة» أكبر من الأكوان.",
          image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800",
          imageAlt: "الأكوان المتعددة"
        },
        {
          title: "النظريات",
          content: (
            <div className="space-y-4">
              <p>Several theories propose different types of multiverses:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                <li><strong className="text-white">Inflationary Multiverse:</strong> Eternal inflation creates bubble universes</li>
                <li><strong className="text-white">Many-Worlds:</strong> Quantum mechanics suggests all possible outcomes occur in parallel universes</li>
                <li><strong className="text-white">Brane Multiverse:</strong> Our universe exists on a membrane in higher-dimensional space</li>
                <li><strong className="text-white">Mathematical Multiverse:</strong> All mathematically possible universes exist</li>
              </ul>
            </div>
          ),
        },
        {
          title: "المكانة العلمية",
          content: "ما زالت الأكوان المتعددة فكرة تخمينية إلى حد كبير. بعض النظريات في الفيزياء تقود إليها بشكل طبيعي، لكن لا يوجد أي دليل رصدي مباشر على وجود أكوان أخرى. ومن الصعب أو المستحيل اختبار الفكرة، ولهذا تثير جدلاً في الفيزياء. يراها بعض العلماء امتداداً طبيعياً لنظرياتنا، ويرى آخرون أنها لا يمكن اختبارها، وبالتالي ليست علمية.",
        }
      ]}
      facts={[
        { fact: "الأكوان المتعددة فكرة نظرية بحتة", icon: "🧮" },
        { fact: "قد تكون لكل كون قوانين مختلفة", icon: "⚖️" },
        { fact: "من الصعب اختبار فكرة الأكوان المتعددة", icon: "🔍" },
        { fact: "بعض النظريات تتوقع الأكوان المتعددة بشكل طبيعي", icon: "📊" },
      ]}
      relatedLinks={[
        { name: "علم الكونيات", href: "/ar/cosmology" },
        { name: "الانفجار العظيم", href: "/ar/big-bang" },
        { name: "الطاقة المظلمة", href: "/ar/dark-energy" }
      ]}
    />
  )
}

