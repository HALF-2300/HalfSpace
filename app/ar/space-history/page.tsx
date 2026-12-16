import PageTemplate from '@/components-ar/PageTemplate'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/space-history')

export default function SpaceHistoryPage() {
  return (
    <PageTemplate
      title="تاريخ الفضاء"
      subtitle="رحلة الإنسان في استكشاف الفضاء"
      heroImage="https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=1920"
      heroImageAlt="تاريخ الفضاء"
      timeline={[
        { year: '1957', title: 'Sputnik 1', description: 'First artificial satellite launched by the Soviet Union, beginning the Space Age', icon: '🛰️' },
        { year: '1961', title: 'Yuri Gagarin', description: 'First human in space - "هيا بنا!"', icon: '👨‍🚀' },
        { year: '1969', title: 'Apollo 11', description: 'First humans land on the Moon - "هذه خطوة صغيرة..."', icon: '🌙' },
        { year: '1971', title: 'Salyut 1', description: 'First space station launched', icon: '🛰️' },
        { year: '1981', title: 'Space Shuttle', description: 'First reusable spacecraft launches', icon: '🚀' },
        { year: '1990', title: 'Hubble Launch', description: 'Space telescope revolutionizes astronomy', icon: '🔭' },
        { year: '1998', title: 'ISS Assembly', description: 'International Space Station assembly begins', icon: '🌍' },
        { year: '2021', title: 'James Webb', description: 'Most powerful space telescope launches', icon: '🌌' },
      ]}
      sections={[
        {
          title: "سباق الفضاء",
          content: (
            <div className="space-y-4">
              <p>The Space Race began during the Cold War between the United States and the Soviet Union, driving rapid advances in space technology:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                <li><strong className="text-white">1957:</strong> Sputnik 1 becomes the first artificial satellite</li>
                <li><strong className="text-white">1961:</strong> Yuri Gagarin becomes the first human in space</li>
                <li><strong className="text-white">1969:</strong> Apollo 11 lands humans on the Moon</li>
                <li><strong className="text-white">1971:</strong> First space station, Salyut 1, launched</li>
                <li><strong className="text-white">1981:</strong> First Space Shuttle flight</li>
              </ul>
            </div>
          ),
        },
        {
          title: "التعاون الدولي",
          content: "تحوّل استكشاف الفضاء من المنافسة إلى التعاون. فمحطة الفضاء الدولية ثمرة تعاون بين ناسا ووكالة الفضاء الروسية (روسكوزموس) ووكالة الفضاء الأوروبية ووكالة الفضاء اليابانية ووكالة الفضاء الكندية. وتقوم مهمات مثل تلسكوب جيمس ويب الفضائي (James Webb) على شراكات دولية. وهذا التعاون العالمي ضروري لمواجهة تحديات استكشاف الفضاء وتكاليفه، ولتبادل المعرفة والاكتشافات. واليوم لدى أكثر من 70 دولة برامج فضائية.",
        }
      ]}
      facts={[
        { fact: "كان حجم سبوتنيك 1 مثل حجم كرة الشاطئ", icon: "🏐" },
        { fact: "مشى 12 إنسانًا على القمر", icon: "👣" },
        { fact: "نفّذ مكوك الفضاء 135 مهمة", icon: "🚀" },
        { fact: "سافر أكثر من 600 شخص إلى الفضاء", icon: "👨‍🚀" },
      ]}
      relatedLinks={[
        { name: "المهمات الفضائية", href: "/ar/missions" },
        { name: "رواد الفضاء", href: "/ar/astronauts" },
        { name: "المحطات الفضائية", href: "/ar/space-stations" },
        { name: "مهمات المستقبل", href: "/ar/future-missions" }
      ]}
    />
  )
}

