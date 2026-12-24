import Link from 'next/link'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/play')

const MORE: [href: string, icon: string, name: string, text: string][] = [
  ['/ar/journeys/earth-and-moon', '🌕', 'اهبط على القمر', 'حلّق بمركبة هبوط بيدك، ثم صمّم هبوطًا أفضل.'],
  ['/play/gravity', '🛰️', 'طلقة الجاذبية', 'إطلاق واحد بلا محركات. احنِ المسار حول الكواكب والأقمار وثقب أسود.'],
  ['/play/light-speed', '⚡', 'اركب شعاع ضوء', 'غادر الشمس بسرعة الضوء واكتشف حجم النظام الشمسي حقًا.'],
  ['/ar/tools/birthday-moon', '🌙', 'القمر يوم ولادتك', 'شاهده كما كان يوم وُلدت، واحتفظ بالصورة.'],
  ['/ar/tools/age-on-other-planets', '🎂', 'عمرك على الكواكب', 'أكثر من مئة على عطارد، وربما لم تبلغ السنة بعد على نبتون.'],
  ['/universe', '🌌', 'حلّق في الكون ثلاثي الأبعاد', 'من الأرض مرورًا بكل كوكب إلى حافة ما يمكن رؤيته.'],
  ['/ar/half', '◐', 'نصف سمائك', 'انظر أي نصف من الكون فوقك الآن.'],
  ['/ar/light-now', '💫', 'الضوء الذي يصل الآن', 'اعرف كم عمر ضوء القمر والكواكب والنجوم.'],
  ['/ar/you-are-here', '📍', 'أنت هنا', 'اقرأ عنوانك في الكون، بدءًا من مدينتك.'],
  ['/tonight', '🔭', 'سماء الليلة', 'استدر تحت النجوم الحقيقية فوق مدينتك.'],
  ['/space/black-hole-lab', '🕳️', 'مختبر الثقب الأسود', 'غيّر كتلته وانظر ماذا يحدث حوله.'],
  ['/ar/play/rocket', '🚀', 'ساحة الصواريخ', 'ابنِ صاروخًا وحلّق به إلى المدار. بعد الاحتراق تقرر الجاذبية.'],
  ['/ar/play/planet', '🪐', 'مصنع الكواكب', 'اصنع عالمًا، واحكم على مناخه، وحاول إبقاء مستوطنة حيّة.'],
  ['/ar/play/mars', '🛞', 'قيادة المريخ', 'اجمع ثلاث عينات بجوّال، وراقب البطارية.'],
  ['/ar/play/station', '🛰️', 'محطة الفضاء', 'تجوّل في الوحدات وأنجز مهمة في كل منها.'],
  ['/ar/play/telescope', '🔭', 'ليلة التلسكوب', 'اعثر على قمر الليلة والكواكب والجبار من مدينتك.'],
  ['/ar/play/echo', '📡', 'صدى القمر', 'قِس نبضة إلى القمر وحوّل التأخير إلى كيلومترات.'],
  ['/ar/play/spectrum', '🌈', 'محقق ضوء النجوم', 'اقرأ الخطوط الداكنة في ضوء النجم لتعرف ممّ يتكون.'],
  ['/ar/day-on-another-world', '🌅', 'يوم على عالم آخر', 'شاهد الشمس تعبر سماء المريخ أو تيتان أو بلوتو، واعرف كم تزن هناك.'],
  ['/ar/what-if', '❓', 'ماذا لو؟', 'حرّك الأرض أو القمر، أو اضغط الشمس حتى تصير ثقبًا أسود، وشاهد الأرقام تتغيّر.'],
  ['/ar/passport', '🛂', 'جواز الفضاء', 'شاهد أختام التجارب التي أنهيتها.'],
]

export default function ArabicPlayPage() {
  return (
    <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6" dir="rtl">
      <Breadcrumbs lang="ar" items={[['العب', '/ar/play']]} />
      <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">العب مع الفضاء</h1>
      <p className="mt-4 max-w-2xl text-lg text-gray-300">ألعاب ومحاكاة فيها علم حقيقي. مجانًا في المتصفح، بلا حساب.</p>
      <Link href="/ar/play/daily" className="mt-8 flex flex-col gap-6 rounded-3xl border border-purple-300/40 bg-gradient-to-br from-purple-700/60 to-blue-800/60 p-6 transition-colors hover:border-purple-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:flex-row sm:items-center sm:p-10">
        <span aria-hidden="true" className="text-6xl">🪐</span>
        <span className="flex-1">
          <span className="block text-3xl font-bold text-white">ترتيب الكون</span>
          <span className="mt-2 block text-lg text-purple-100">تحدي اليوم: رتّب خمسة أشياء بالترتيب الصحيح. أربع محاولات، ولغز جديد كل يوم، وهو نفسه للجميع.</span>
        </span>
        <span className="self-start rounded-xl bg-white px-6 py-3 font-bold text-purple-900 sm:self-center">العب لغز اليوم</span>
      </Link>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {MORE.map(([href, icon, name, text]) => (
          <li key={href}>
            <Link href={href} className="flex h-full gap-5 rounded-3xl border border-white/10 bg-white/[0.05] p-6 transition-colors hover:border-purple-400/60 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400">
              <span aria-hidden="true" className="text-4xl">{icon}</span>
              <span>
                <span className="block text-xl font-bold text-white">{name}</span>
                <span className="mt-1 block leading-relaxed text-gray-300">{text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
