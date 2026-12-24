import Link from 'next/link'
import CosmicOrder from '@/components/play/CosmicOrder'
import QuietPage from '@/components/QuietPage'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import Faq from '@/components/seo/Faq'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/play/daily')

export default function DailyPage() {
  return (
    <div className="relative z-10 mx-auto max-w-3xl px-4 pb-16 pt-28 sm:px-6">
      <QuietPage />
      <Breadcrumbs lang="ar" items={[['العب', '/ar/play'], ['ترتيب الكون', '/ar/play/daily']]} />
      <h1 className="mb-6 mt-3 text-4xl font-bold text-white">ترتيب الكون</h1>
      <CosmicOrder lang="ar" />
      <div className="mt-14">
        <Faq
          title="عن التحدي"
          items={[
            ['كيف ألعب؟', 'رتّب العناصر الخمسة من الأعلى إلى الأسفل ثم تحقق. تثبت العناصر الموجودة في مكانها الصحيح، ولديك أربع محاولات. ويتغير الموضوع كل يوم: الحجم والجاذبية وطول السنة والتاريخ وغيرها.'],
            ['متى يأتي لغز جديد؟', 'عند منتصف الليل بتوقيتك. ويحصل الجميع على اللغز نفسه في التاريخ نفسه، فيمكنكم مقارنة نتائجكم.'],
            ['ما الذي يقطع السلسلة؟', 'تفويت يوم أو نفاد المحاولات. تُحفظ سلسلتك في هذا المتصفح، فمسح بياناته يعيدها إلى الصفر.'],
            ['من أين تأتي الأرقام؟', 'الأحجام والسنوات والدوران والجاذبية ودرجات الحرارة من جداول ناسا للكواكب. أما مسافات النجوم والمجرات فهي أفضل التقديرات الحالية.'],
          ]}
        />
        <p className="mt-8 font-semibold text-purple-300"><Link href="/ar/questions">أسئلة الفضاء وإجاباتها</Link></p>
      </div>
    </div>
  )
}
