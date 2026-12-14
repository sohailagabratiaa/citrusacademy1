import {
  Award,
  BookOpen,
  Calendar,
  Check,
  Home,
  Info,
  MapPin,
  MessageSquare,
  Play,
  ShieldCheck,
  TrendingUp,
  Users,
  Video,
  ArrowDown,
} from 'lucide-react';
import { BookShowcase } from './components/BookShowcase';
import {
  PricingCountdownBox,
  TopAnnouncementBar,
  TopCountdownStrip,
} from './components/CountdownWidgets';
import { EnrollmentForm } from './components/EnrollmentForm';
import { FaqAccordion } from './components/FaqAccordion';
import { FloatingOverlays } from './components/FloatingOverlays';
import { ResilientImage } from './components/ResilientImage';
import { HeroVideoPlayer, TestimonialsSection } from './components/VideoFacades';
import {
  CURRICULUM_ITEMS,
  DOCTOR_PHOTO_CANDIDATES,
  FALLBACK_DOCTOR_SVG,
  FALLBACK_LOGO_SVG,
  INSTRUCTOR_CREDENTIALS,
  LOGO_CANDIDATES,
  SITE_CONFIG,
  getWhatsAppUrl,
} from './data/courseData';
import { useCountdown } from './hooks/useCountdown';

export default function App() {
  const countdown = useCountdown();
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-white text-slate-800 pb-20 md:pb-0">
      <TopAnnouncementBar />
      <TopCountdownStrip countdown={countdown} />

      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-8">
          <a href="#" className="flex items-center gap-3 whitespace-nowrap shrink-0">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-citrus-gold shadow-sm shrink-0 bg-citrus-greenSoft">
              <ResilientImage
                candidates={LOGO_CANDIDATES}
                fallbackSrc={FALLBACK_LOGO_SVG}
                alt="شعار أكاديمية الموالح – Citrus Academy"
                className="w-full h-full object-cover"
                isBrandLogo
              />
            </div>
            <span className="text-base sm:text-lg font-extrabold text-citrus-green leading-tight">
              أكاديمية الموالح
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-bold text-slate-600">
            <a
              href="#curriculum-section"
              className="hover:text-citrus-green hover:underline underline-offset-4 transition whitespace-nowrap shrink-0"
            >
              محاور الدورة
            </a>
            <a
              href="#testimonials-section"
              className="hover:text-citrus-green hover:underline underline-offset-4 transition whitespace-nowrap shrink-0"
            >
              آراء المتدربين
            </a>
            <a
              href="#pricing-section"
              className="hover:text-citrus-green hover:underline underline-offset-4 transition whitespace-nowrap shrink-0"
            >
              قيمة الاشتراك
            </a>
            <a
              href="#faq-section"
              className="hover:text-citrus-green hover:underline underline-offset-4 transition whitespace-nowrap shrink-0"
            >
              الأسئلة الشائعة
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#register-section"
              className="inline-flex items-center justify-center bg-citrus-orange hover:bg-citrus-orangeHover text-white text-xs sm:text-sm font-bold px-4 sm:px-5 py-2.5 rounded-xl shadow-cta transition active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              احجز مكانك الآن
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-citrus-greenSoft/70 via-white to-white pt-8 pb-14 sm:pt-12 sm:pb-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto text-center space-y-5">
              <div className="inline-flex items-center gap-2.5 text-citrus-greenDark text-xs sm:text-sm font-bold">
                <div className="w-7 h-7 rounded-full overflow-hidden border border-citrus-gold shrink-0 bg-white">
                  <ResilientImage
                    candidates={LOGO_CANDIDATES}
                    fallbackSrc={FALLBACK_LOGO_SVG}
                    alt="شعار أكاديمية الموالح"
                    className="w-full h-full object-cover"
                    isBrandLogo
                  />
                </div>
                <span>أكاديمية الموالح – Citrus Academy</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-citrus-greenDark leading-tight tracking-tight text-balance">
                أسرار إنتاج <span className="text-citrus-orange">30 طن للفدان!</span>
              </h1>

              <p className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-800 leading-relaxed">
                دورة الموالح الشاملة – دليل الإدارة من التأسيس إلى التصدير.
              </p>

              <div className="inline-flex flex-wrap items-center justify-center gap-2 bg-white border border-slate-200 px-4 py-2.5 rounded-2xl shadow-sm">
                <span className="text-sm font-semibold text-slate-500">مع المحاضر:</span>
                <span className="text-base sm:text-lg font-extrabold text-citrus-green">
                  د. أنور عبد العزيز درهاب
                </span>
              </div>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
                تعلم الإدارة الاحترافية لمزارع الموالح، وافهم أسرار التعامل مع الشجرة من التأسيس وحتى
                الحصاد والتصدير.
              </p>
            </div>

            <div className="mt-8 sm:mt-10 max-w-4xl mx-auto">
              <div className="text-center mb-3.5">
                <span className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-citrus-green">
                  <Play className="w-4 h-4 text-citrus-orange fill-current" aria-hidden="true" />
                  <span>شاهد الفيديو التعريفي بالدورة مع د. أنور درهاب</span>
                </span>
              </div>

              <HeroVideoPlayer />

              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="#register-section"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-citrus-orange hover:bg-citrus-orangeHover text-white text-base sm:text-lg font-extrabold px-10 py-4 rounded-2xl shadow-cta transition transform hover:-translate-y-0.5 active:scale-[0.99] whitespace-nowrap"
                >
                  <span>احجز مكانك الآن</span>
                  <ArrowDown className="w-5 h-5" aria-hidden="true" />
                </a>

                <div className="w-full sm:w-auto flex items-center justify-center gap-3 text-sm text-slate-600 bg-slate-50 border border-slate-200/80 px-5 py-3 rounded-2xl">
                  <Calendar className="w-5 h-5 text-citrus-green shrink-0" aria-hidden="true" />
                  <div className="text-right">
                    <div className="text-xs text-slate-500 font-semibold">موعد بداية الدورة</div>
                    <div className="font-bold text-slate-800">الخميس 7 يناير 2027</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Target Audience Section */}
        <section className="py-14 sm:py-20 bg-slate-50 border-y border-slate-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <div className="text-xs sm:text-sm font-bold text-citrus-gold mb-2">
                الفئة المستهدفة
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-citrus-greenDark">
                لمن صُممت هذه الدورة؟
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
                سواء كنت تدير مزرعتك بنفسك أو تعمل في المجال الزراعي، ستتعلم كيف تتخذ قرارات
                إدارية وفنية أفضل.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <article className="bg-white rounded-2xl p-6 sm:p-7 shadow-card border border-slate-100 hover:shadow-card-hover transition flex flex-col items-start">
                <div className="w-12 h-12 rounded-xl bg-citrus-greenSoft text-citrus-green flex items-center justify-center mb-5">
                  <Home className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-citrus-greenDark mb-2.5">
                  أصحاب ومستثمرو مزارع الموالح
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  لبناء رؤية علمية دقيقة تساعدك في متابعة المزرعة، ترشيد التكاليف، وتعظيم العائد
                  وجودة المحصول للتصدير والسوق المحلي.
                </p>
              </article>

              <article className="bg-white rounded-2xl p-6 sm:p-7 shadow-card border border-slate-100 hover:shadow-card-hover transition flex flex-col items-start">
                <div className="w-12 h-12 rounded-xl bg-citrus-goldSoft text-citrus-gold flex items-center justify-center mb-5">
                  <ShieldCheck className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-citrus-greenDark mb-2.5">
                  المهندسون الزراعيون ومديرو المزارع
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  لتطوير مهارات التشخيص الميداني ووضع برامج الري والتسميد والمكافحة والتقليم وفق
                  أسس علمية وخبرة عملية ممتدة.
                </p>
              </article>

              <article className="bg-white rounded-2xl p-6 sm:p-7 shadow-card border border-slate-100 hover:shadow-card-hover transition flex flex-col items-start">
                <div className="w-12 h-12 rounded-xl bg-orange-50 text-citrus-orange flex items-center justify-center mb-5">
                  <TrendingUp className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-citrus-greenDark mb-2.5">
                  المزارعون الطموحون والراغبون في تطوير خبراتهم
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  للانتقال من الاجتهادات التقليدية إلى نظام إدارة شهري منظم يحل مشكلات تساقط الأزهار
                  والثمار وضعف الإنتاجية.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Curriculum Section (11 Modules) */}
        <section id="curriculum-section" className="py-14 sm:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
              <div className="text-xs sm:text-sm font-bold text-citrus-green mb-2">
                المنهج التدريبي الشامل
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-citrus-greenDark">
                ماذا ستتعلم داخل الدورة؟
              </h2>
              <p className="mt-3 text-base text-slate-600">
                منهج متكامل يغطي كل مرحلة من مراحل حياة شجرة الموالح والإدارة الفنية للمزرعة على
                مدار العام.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {CURRICULUM_ITEMS.map((item) => {
                const isFeatured = item.highlight === 'featured';
                const isGold = item.highlight === 'gold';

                return (
                  <div
                    key={item.number}
                    className={`flex items-start gap-4 rounded-2xl p-5 shadow-sm transition ${
                      isFeatured
                        ? 'bg-citrus-greenSoft/60 border border-citrus-green/25 sm:col-span-2 lg:col-span-2'
                        : 'bg-white border border-slate-200/80 hover:border-citrus-green/40 hover:shadow-card'
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-xl text-white text-sm font-extrabold flex items-center justify-center shrink-0 tabular-nums ${
                        isFeatured
                          ? 'bg-citrus-orange'
                          : isGold
                            ? 'bg-citrus-gold'
                            : 'bg-citrus-green'
                      }`}
                    >
                      {item.number}
                    </span>
                    <div>
                      <h3
                        className={`text-base leading-snug ${
                          isFeatured
                            ? 'font-extrabold text-citrus-greenDark'
                            : 'font-bold text-slate-800'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`text-xs sm:text-sm mt-1 ${
                          isFeatured ? 'text-slate-600' : 'text-slate-500'
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Course Benefits Section */}
        <section className="py-14 sm:py-20 bg-citrus-greenSoft/50 border-y border-emerald-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <div className="text-xs sm:text-sm font-bold text-citrus-green mb-2">
                مميزات الاشتراك
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-citrus-greenDark">
                ماذا ستحصل عليه عند الاشتراك؟
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-100 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-citrus-greenSoft text-citrus-green flex items-center justify-center shrink-0">
                  <Video className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-citrus-greenDark">
                    أربع محاضرات مسجلة
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    شرح علمي وعملي منظم متاح للرجوع إليه ومراجعته في الوقت المناسب لك.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-100 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-50 text-citrus-orange flex items-center justify-center shrink-0">
                  <MessageSquare className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-citrus-greenDark">
                    أربعة لقاءات استشارية مباشرة مع د. أنور درهاب
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    تفاعل مباشر لمناقشة مشكلات مزرعتك والإجابة على كافة استفساراتك.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-100 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-citrus-greenSoft text-citrus-green flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-citrus-greenDark">
                    يوم تدريبي عملي داخل مزرعة
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    تطبيق ميداني حقيقي على الأشجار لمعاينة المشكلات والحلول على أرض الواقع.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-100 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-citrus-goldSoft text-citrus-gold flex items-center justify-center shrink-0">
                  <BookOpen className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-citrus-greenDark">
                    الكتاب التدريبي الشامل، 108 صفحات، 11 بابًا
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    مرجعك الدائم والمنظم الذي يضم كافة برامج ومفاهيم الدورة.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-100 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-citrus-greenSoft text-citrus-green flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-citrus-greenDark">
                    جروب خاص للمتابعة وتبادل الخبرات
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    مجتمع عملي يجمع المشتركين للمتابعة المستمرة ومشاركة التجارب الميدانية.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-100 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-citrus-goldSoft text-citrus-gold flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-citrus-greenDark">
                    اختبار مبسط وشهادة اجتياز
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    تقييم عملي مبسط لقياس الاستيعاب يمنحك بعدها شهادة اجتياز للدورة.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-white border border-emerald-200 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-citrus-greenSoft text-citrus-green flex items-center justify-center shrink-0 mt-0.5">
                  <Info className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-sm font-bold text-citrus-green mb-1">
                    نظام الدراسة والمتابعة الأسبوعية:
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-slate-700 leading-relaxed">
                    كل أسبوع محاضرة مسجلة واختبار مبسط لتثبيت المعلومات، يليها لقاء استشاري مباشر
                    لمناقشة المشكلات والاستفسارات.
                  </p>
                </div>
              </div>
              <a
                href="#register-section"
                className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center bg-citrus-orange hover:bg-citrus-orangeHover text-white text-sm font-bold px-6 py-3 rounded-xl shadow-cta transition whitespace-nowrap"
              >
                احجز مقعدك الآن
              </a>
            </div>
          </div>
        </section>

        {/* Book Showcase */}
        <BookShowcase />

        {/* Instructor Section */}
        <section className="py-14 sm:py-20 bg-slate-50 border-y border-slate-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-card border border-slate-100">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                <div className="lg:col-span-5">
                  <div className="relative aspect-square lg:aspect-auto lg:h-full lg:min-h-[420px] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-citrus-greenSoft">
                    <ResilientImage
                      candidates={DOCTOR_PHOTO_CANDIDATES}
                      fallbackSrc={FALLBACK_DOCTOR_SVG}
                      alt="د. أنور عبد العزيز درهاب – استشاري زراعة الموالح والحمضيات"
                      loading="lazy"
                      className="absolute inset-0 block w-full h-full object-cover"
                    />
                    <div className="absolute bottom-3 left-3 z-10 w-12 h-12 rounded-full overflow-hidden border-2 border-citrus-gold shadow-md bg-white">
                      <ResilientImage
                        candidates={LOGO_CANDIDATES}
                        fallbackSrc={FALLBACK_LOGO_SVG}
                        alt="شعار أكاديمية الموالح"
                        className="w-full h-full object-cover"
                        isBrandLogo
                      />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-citrus-green mb-2">
                      تعرف على المحاضر
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black text-citrus-greenDark leading-snug text-balance">
                      من واقع الخبرة الميدانية إلى المعرفة العلمية
                    </h2>
                    <p className="text-lg font-extrabold text-citrus-orange mt-1">
                      د. أنور عبد العزيز درهاب
                    </p>
                  </div>

                  <ul className="space-y-3.5">
                    {INSTRUCTOR_CREDENTIALS.map((cred) => (
                      <li key={cred} className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-citrus-greenSoft text-citrus-green flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span className="text-sm sm:text-base font-semibold text-slate-700">
                          {cred}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <TestimonialsSection />

        {/* Pricing Section */}
        <section
          id="pricing-section"
          className="py-14 sm:py-20 bg-gradient-to-b from-citrus-greenSoft/70 to-white border-t border-emerald-100"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="bg-white rounded-3xl shadow-card-hover border-2 border-citrus-green/15 overflow-hidden">
              <div className="bg-citrus-greenDark text-white px-6 py-7 sm:py-8 text-center">
                <div className="w-16 h-16 mx-auto mb-3 rounded-full overflow-hidden border-2 border-citrus-gold shadow-lg bg-white">
                  <ResilientImage
                    candidates={LOGO_CANDIDATES}
                    fallbackSrc={FALLBACK_LOGO_SVG}
                    alt="شعار أكاديمية الموالح"
                    className="w-full h-full object-cover"
                    isBrandLogo
                  />
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-amber-300 mb-2">
                  عرض خاص – خصم 50%
                </div>
                <h2 className="text-2xl sm:text-3xl font-black">استثمر في تطوير مزرعتك اليوم</h2>
                <p className="text-emerald-200 text-sm sm:text-base mt-2 font-semibold">
                  دورة الموالح الشاملة – سر الـ30 طن للفدان مع د. أنور عبد العزيز درهاب
                </p>
              </div>

              <div className="p-6 sm:p-10 text-center space-y-6">
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="flex items-center gap-3">
                    <span className="text-slate-400 text-lg sm:text-xl font-bold line-through decoration-red-500 decoration-2 tabular-nums">
                      4000 جنيه
                    </span>
                    <span className="text-red-700 text-xs sm:text-sm font-extrabold">
                      (خصم 50%)
                    </span>
                  </div>

                  <div className="flex items-baseline justify-center gap-2 mt-1">
                    <span className="text-5xl sm:text-6xl font-black text-citrus-green tracking-tight tabular-nums">
                      1997
                    </span>
                    <span className="text-xl sm:text-2xl font-extrabold text-citrus-orange">
                      جنيهًا فقط
                    </span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2.5 bg-citrus-goldSoft border border-citrus-gold/35 text-citrus-greenDark px-5 py-3 rounded-2xl text-sm sm:text-base font-extrabold">
                  <Calendar className="w-5 h-5 text-citrus-gold shrink-0" aria-hidden="true" />
                  <span>موعد بداية الدورة: الخميس 7 يناير 2027</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-right max-w-2xl mx-auto pt-2 text-sm text-slate-700">
                  <div className="flex items-center gap-2 bg-slate-50 rounded-xl px-4 py-2.5">
                    <Check className="w-4 h-4 text-citrus-green shrink-0" aria-hidden="true" />
                    <span className="font-semibold">4 محاضرات مسجلة + 4 لقاءات مباشرة</span>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-50 rounded-xl px-4 py-2.5">
                    <Check className="w-4 h-4 text-citrus-green shrink-0" aria-hidden="true" />
                    <span className="font-semibold">يوم تدريبي عملي داخل مزرعة</span>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-50 rounded-xl px-4 py-2.5">
                    <Check className="w-4 h-4 text-citrus-green shrink-0" aria-hidden="true" />
                    <span className="font-semibold">الكتاب التدريبي الشامل (108 صفحات)</span>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-50 rounded-xl px-4 py-2.5">
                    <Check className="w-4 h-4 text-citrus-green shrink-0" aria-hidden="true" />
                    <span className="font-semibold">جروب متابعة + اختبار وشهادة اجتياز</span>
                  </div>
                </div>

                <PricingCountdownBox countdown={countdown} />

                <div className="pt-2">
                  <a
                    href="#register-section"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-citrus-orange hover:bg-citrus-orangeHover text-white text-base sm:text-lg font-extrabold px-10 py-4 rounded-2xl shadow-cta transition transform hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    <span>أريد الاشتراك في الدورة الآن</span>
                    <ArrowDown className="w-5 h-5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Registration Form Section */}
        <EnrollmentForm />

        {/* FAQ Section */}
        <FaqAccordion />

        {/* Final CTA Section */}
        <section className="py-16 sm:py-24 bg-citrus-greenDark text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-full overflow-hidden border-2 border-citrus-gold shadow-lg bg-white">
              <ResilientImage
                candidates={LOGO_CANDIDATES}
                fallbackSrc={FALLBACK_LOGO_SVG}
                alt="شعار أكاديمية الموالح"
                className="w-full h-full object-cover"
                isBrandLogo
              />
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black leading-snug max-w-3xl mx-auto text-balance">
              ابدأ اليوم في إدارة مزرعتك بعلم وخبرة، واتخذ قراراتك الزراعية بثقة
            </h2>

            <div className="inline-flex items-center gap-3 bg-white/10 border border-white/15 px-6 py-3 rounded-2xl">
              <span className="text-sm sm:text-base text-emerald-200 font-semibold">
                قيمة الاشتراك ضمن العرض:
              </span>
              <span className="text-2xl sm:text-3xl font-black text-amber-300 tabular-nums">
                1997 جنيهًا
              </span>
            </div>

            <div className="pt-2">
              <a
                href="#register-section"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-citrus-orange hover:bg-citrus-orangeHover text-white text-lg sm:text-xl font-extrabold px-12 py-4 rounded-2xl shadow-cta transition transform hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>احجز مكانك الآن</span>
              </a>
            </div>

            <p className="text-xs sm:text-sm text-emerald-200/80">
              تبدأ الدورة يوم الخميس 7 يناير 2027 • للاستفسار عبر واتساب:{' '}
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-bold text-white tabular-nums"
                dir="ltr"
              >
                {SITE_CONFIG.whatsappNumberDisplay}
              </a>
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="site-footer" className="bg-slate-900 text-slate-400 py-8 text-center text-xs sm:text-sm">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-citrus-gold bg-white shrink-0">
              <ResilientImage
                candidates={LOGO_CANDIDATES}
                fallbackSrc={FALLBACK_LOGO_SVG}
                alt="شعار أكاديمية الموالح"
                className="w-full h-full object-cover"
                isBrandLogo
              />
            </div>
            <div className="text-right">
              <div className="text-white font-bold">أكاديمية الموالح – Citrus Academy</div>
              <div className="text-xs text-slate-400">
                جميع الحقوق محفوظة © {currentYear} • citrusacademy.online
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="#curriculum-section" className="hover:text-white transition">
              محاور الدورة
            </a>
            <a href="#pricing-section" className="hover:text-white transition">
              قيمة الاشتراك
            </a>
            <a href="#faq-section" className="hover:text-white transition">
              الأسئلة الشائعة
            </a>
          </div>
        </div>
      </footer>

      <FloatingOverlays />
    </div>
  );
}
