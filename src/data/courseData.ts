export interface TocRow {
  title: string;
  page: string;
  bold: boolean;
}

export interface BookTocItem {
  id: string;
  candidates: string[];
  caption: string;
  previewType: 'titlePage' | 'tocPage1' | 'tocPage2';
  pageNumber: string;
  rows?: TocRow[];
}

export interface TestimonialVideo {
  url: string;
  title: string;
}

export interface CurriculumItem {
  number: string;
  title: string;
  description: string;
  highlight?: 'gold' | 'featured';
}

export interface FaqItem {
  id: string;
  question: string;
  answerType: 'text' | 'payment' | 'value' | 'student' | 'installments';
  answer?: string;
}

export interface MemberJoinNotification {
  name: string;
  governorate: string;
  timeAgo: string;
}

export const SITE_CONFIG = {
  countdownDuration: {
    days: 3,
    hours: 17,
    minutes: 0,
    seconds: 20,
  },
  autoRenewCountdown: true,
  countdownStorageKey: 'citrus_academy_offer_end_v3_17_20',
  whatsappNumberIntl: '201069339503',
  whatsappNumberDisplay: '01069339503',
  whatsappDefaultText: 'أريد الاشتراك',
  heroVideoUrl: 'https://youtu.be/SxKTKh3Ti6E?si=s0RRJxKxNpzxuVNO',
  socialProofFirstDelayMs: 3500,
  socialProofIntervalMs: 8500,
  socialProofDisplayMs: 4500,
};

export function getWhatsAppUrl(customMessage?: string): string {
  const text = customMessage ?? SITE_CONFIG.whatsappDefaultText;
  return `https://wa.me/${SITE_CONFIG.whatsappNumberIntl}?text=${encodeURIComponent(text)}`;
}

export function extractYouTubeId(url: string): string {
  if (!url) return '';
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      return parsed.pathname.replace('/', '').trim();
    }
    if (parsed.pathname.includes('/shorts/')) {
      return parsed.pathname.split('/shorts/')[1].split('/')[0].trim();
    }
    const v = parsed.searchParams.get('v');
    if (v) return v.trim();
  } catch {
    const match = url.match(/(?:youtu\.be\/|shorts\/|v=)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : '';
  }
  return '';
}

export function normalizeDigits(str: string): string {
  if (!str) return '';
  return str
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776));
}

export const LOGO_CANDIDATES: string[] = [
  'https://lh3.googleusercontent.com/d/1B6H4MR4HSOfFuYCSeKcytHYlKjsXLur0',
  'https://drive.google.com/thumbnail?id=1B6H4MR4HSOfFuYCSeKcytHYlKjsXLur0&sz=w1000',
  'https://i.ytimg.com/vi/SxKTKh3Ti6E/maxresdefault.jpg',
  'https://i.ytimg.com/vi/SxKTKh3Ti6E/hqdefault.jpg',
];

export const DOCTOR_PHOTO_CANDIDATES: string[] = [
  'https://lh3.googleusercontent.com/d/1B6H4MR4HSOfFuYCSeKcytHYlKjsXLur0',
  'https://drive.google.com/thumbnail?id=1B6H4MR4HSOfFuYCSeKcytHYlKjsXLur0&sz=w1000',
  'https://i.ytimg.com/vi/SxKTKh3Ti6E/maxresdefault.jpg',
  'https://i.ytimg.com/vi/SxKTKh3Ti6E/hqdefault.jpg',
];

export const FALLBACK_LOGO_SVG =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#164E31"/>
          <stop offset="100%" stop-color="#0D3520"/>
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="96" fill="url(#g)" stroke="#C6972C" stroke-width="7"/>
      <circle cx="100" cy="100" r="76" fill="none" stroke="#C6972C" stroke-width="2" stroke-opacity="0.7"/>
      <circle cx="100" cy="84" r="24" fill="#EA580C"/>
      <path d="M100 58 C108 44, 124 46, 120 58 C114 64, 104 64, 100 58 Z" fill="#4ADE80"/>
      <text x="100" y="138" text-anchor="middle" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="18" font-weight="bold">أكاديمية الموالح</text>
      <text x="100" y="160" text-anchor="middle" fill="#FCD34D" font-family="Arial, sans-serif" font-size="12" font-weight="bold">Dr. Anwar Derhab</text>
    </svg>
  `);

export const FALLBACK_DOCTOR_SVG =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#EEF7F2"/>
          <stop offset="100%" stop-color="#D1EAE0"/>
        </linearGradient>
      </defs>
      <rect width="600" height="600" fill="url(#bg)"/>
      <circle cx="300" cy="215" r="95" fill="#164E31" fill-opacity="0.16"/>
      <circle cx="300" cy="195" r="58" fill="#164E31" fill-opacity="0.35"/>
      <path d="M175 420 C175 330, 425 330, 425 420 L425 480 L175 480 Z" fill="#164E31" fill-opacity="0.35"/>
      <rect x="60" y="465" width="480" height="95" rx="20" fill="#0D3520"/>
      <text x="300" y="508" text-anchor="middle" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="26" font-weight="bold">د. أنور عبد العزيز درهاب</text>
    </svg>
  `);

export const TESTIMONIAL_VIDEOS: TestimonialVideo[] = [
  {
    url: 'https://youtube.com/shorts/OiAMyT-baI4?si=-Ths_QWdtl4gP4Lc',
    title: 'تجربة متدرب في دورة الموالح الشاملة (1)',
  },
  {
    url: 'https://youtube.com/shorts/HeGTF9Xmb6I?si=QDukdIsUYJcNOpqm',
    title: 'تجربة متدرب في دورة الموالح الشاملة (2)',
  },
  {
    url: 'https://youtube.com/shorts/WnytTTnxRIk?si=yRc-HykxhntZCshp',
    title: 'تجربة متدرب في دورة الموالح الشاملة (3)',
  },
  {
    url: 'https://youtube.com/shorts/tMmYdg7PwOk?si=hzMwubfAK7DDZ3A-',
    title: 'تجربة متدرب في دورة الموالح الشاملة (4)',
  },
];

export const CURRICULUM_ITEMS: CurriculumItem[] = [
  {
    number: '01',
    title: 'الأصناف التجارية للبرتقال واليوسفي والليمون',
    description: 'خصائص الأصناف التجارية وكيفية اختيار الأنسب لطبيعة أرضك والسوق المستهدف.',
  },
  {
    number: '02',
    title: 'هندسة الأصول واختيار الأصل المناسب',
    description: 'معايير اختيار الأصل الملائم لنوع التربة والملوحة ومقاومة الأمراض.',
  },
  {
    number: '03',
    title: 'تأسيس المزرعة من الصفر',
    description: 'تجهيز الأرض، التخطيط، مسافات الزراعة، واختيار الشتلات السليمة.',
  },
  {
    number: '04',
    title: 'الري وإدارة الملوحة',
    description: 'تنظيم المقننات المائية والتعامل العلمي مع ملوحة التربة والمياه.',
  },
  {
    number: '05',
    title: 'التغذية وإدارة العناصر الغذائية',
    description: 'تصميم برامج التسميد المتوازنة وفهم احتياجات الشجرة في كل مرحلة.',
  },
  {
    number: '06',
    title: 'منظمات النمو والهرمونات',
    description: 'الاستخدام الدقيق والآمن لمنظمات النمو لتحسين العقد والتحجيم والجودة.',
  },
  {
    number: '07',
    title: 'التقليم وتوجيه الشجرة',
    description: 'أساسيات التقليم التربوي والإثماري لفتح قلب الشجرة وزيادة الإثمار.',
  },
  {
    number: '08',
    title: 'مكافحة الآفات والأمراض',
    description: 'التشخيص الصحيح لأهم الآفات الحشرية والفطرية وبرامج المكافحة المتكاملة.',
  },
  {
    number: '09',
    title: 'معالجة تساقط الأزهار والثمار',
    description: 'تحليل الأسباب الفسيولوجية والبيئية للتساقط وكيفية الوقاية والعلاج.',
  },
  {
    number: '10',
    title: 'الأجندة الشهرية لإدارة المزرعة طوال العام',
    description: 'خارطة عمل شهرية منظمة لجميع العمليات الفنية من يناير حتى ديسمبر.',
    highlight: 'gold',
  },
  {
    number: '11',
    title: 'الإدارة من التأسيس إلى التصدير',
    description: 'ربط كافة العمليات الزراعية ومعايير الجودة والجمع لتحقيق أعلى إنتاجية ومواصفات تصديرية متميزة.',
    highlight: 'featured',
  },
];

export const BOOK_TOC_PAGES: BookTocItem[] = [
  {
    id: 'title-page',
    candidates: [],
    caption: 'صفحة العنوان الداخلية – دورة الموالح الشاملة (ص 1)',
    previewType: 'titlePage',
    pageNumber: '1',
  },
  {
    id: 'toc-page-1',
    candidates: [],
    caption: 'الفهرس الشامل (جدول المحتويات) – من المقدمة حتى الباب الخامس (ص 3)',
    previewType: 'tocPage1',
    pageNumber: '3',
    rows: [
      { title: 'مقدمة الدليل: الاستثمار الأخضر وفلسفة إدارة شجرة الموالح', page: '6', bold: false },
      { title: 'الباب الأول: خريطة الأصناف التجارية والأصول الاستراتيجية', page: '7', bold: true },
      { title: 'الفصل الأول: ملوك التصدير والسوق المحلي (أصناف البرتقال)', page: '8', bold: false },
      { title: 'الفصل الثاني: خريطة أصناف اليوسفي والليمون ومحاذيرها الفسيولوجية', page: '10', bold: false },
      { title: 'الفصل الثالث: هندسة الأصول (الجذور الخفية لنجاح المزرعة)', page: '13', bold: false },
      { title: 'الباب الثاني: الظروف البيئية وتأسيس المزرعة من الصفر', page: '17', bold: true },
      { title: 'الفصل الأول: محددات البيئة المثالية لزراعة الموالح (الحرارة، الرطوبة، الضوء)', page: '18', bold: false },
      { title: 'الفصل الثاني: الخطوات التطبيقية التأسيسية (الخندق، الخلطة الكيماوية، التخمير)', page: '25', bold: false },
      { title: 'الباب الثالث: فسيولوجيا تساقط الثمار والأخطاء الحقلية الكارثية', page: '28', bold: true },
      { title: 'الفصل الأول: تفكيك لغز تساقط الثمار وتشخيصه الفني', page: '30', bold: false },
      { title: 'الفصل الثاني: أخطاء حقلية شائعة تدمر مزارع الموالح وتكلفتها الاقتصادية', page: '33', bold: false },
      { title: 'الباب الرابع: هندسة التغذية الذكية وإدارة العناصر الغذائية', page: '37', bold: true },
      { title: 'الفصل الأول: كيف تقرأ قوة مزرعتك بالعين المجردة؟ (المؤشرات الثلاثة)', page: '38', bold: false },
      { title: 'الفصل الثاني: آليات انتقال الغذاء ومدارس التسميد الحديثة', page: '40', bold: false },
      { title: 'الفصل الثالث: شفرة العناصر الكبرى والصغرى والتغذية العلاجية', page: '43', bold: false },
      { title: 'الباب الخامس: الاستخدام الاحترافي لمنظمات النمو (هندسة الهرمونات)', page: '47', bold: true },
    ],
  },
  {
    id: 'toc-page-2',
    candidates: [],
    caption: 'تابع الفهرس الشامل – من الباب السادس حتى الباب الحادي عشر والخاتمة (ص 4)',
    previewType: 'tocPage2',
    pageNumber: '4',
    rows: [
      { title: 'الفصل الأول: الرشات الخمس الحاسمة لتوجيه الشجرة فسيولوجياً', page: '48', bold: false },
      { title: 'الباب السادس: هندسة الري وإدارة ملوحة التربة والمياه', page: '52', bold: true },
      { title: 'الفصل الأول: فلسفة الري (الرطوبة بلا إشباع) ومنحنى الاحتياجات السنوي', page: '53', bold: false },
      { title: 'الفصل الثاني: القواعد الهندسية للري بالتنقيط والتحويل الآمن من الغمر', page: '57', bold: false },
      { title: 'الفصل الثالث: بروتوكول معالجة الملوحة الشامل وإدارة آبار الحديد', page: '61', bold: false },
      { title: 'الباب السابع: هندسة التقليم (إعادة تشكيل قوة الشجرة)', page: '66', bold: true },
      { title: 'الفصل الأول: مواعيد التقليم والقواعد الفسيولوجية الحاكمة', page: '67', bold: false },
      { title: 'الفصل الثاني: المدارس الثلاث للتقليم (التربية، الإثمار، وتجديد الشباب)', page: '70', bold: false },
      { title: 'الباب الثامن: بروتوكولات المكافحة الشاملة للأمراض الفطرية والفيروسية', page: '73', bold: true },
      { title: 'الفصل الأول: أعفان الجذور (القاتل الخفي) والبروتوكول الرباعي', page: '74', bold: false },
      { title: 'الفصل الثاني: الأمراض الخشبية والفيروسية (عفن السرة، التصمغات، وقوباء الموالح)', page: '77', bold: false },
      { title: 'الباب التاسع: بروتوكولات المكافحة المتكاملة للآفات الحشرية والحيوانية', page: '80', bold: true },
      { title: 'الفصل الأول: النيماتودا وإستراتيجية الحقن الفعال', page: '81', bold: false },
      { title: 'الفصل الثاني: الآفات الحشرية والحيوانية (التربس، الصانعات، الذبابة، القواقع)', page: '85', bold: false },
      { title: 'الباب العاشر: الخلاصة التنفيذية والملخص الشامل لثوابت الكتاب', page: '89', bold: true },
      { title: 'خريطة الأجندة الشهرية التطبيقية (من يناير إلى ديسمبر)', page: '90', bold: false },
      { title: 'الباب الحادي عشر: موسوعة الاستشارات الحقلية (الأسئلة والأجوبة الختامية)', page: '98', bold: true },
      { title: 'القسم الأول: استشارات التغذية وهندسة التربة والملوحة والطفلة الكلسية', page: '99', bold: false },
      { title: 'القسم الثاني: استشارات المكافحة الشاملة والنيماتودا وإدارة الأصول والتصويم', page: '100', bold: false },
      { title: 'خاتمة الدليل والرؤية الاستراتيجية لإدارة الموسم الجديد', page: '107', bold: true },
    ],
  },
];

export const INSTRUCTOR_CREDENTIALS: string[] = [
  'دكتوراه في العلوم الزراعية – تخصص البساتين.',
  'خبرة أكثر من 26 عامًا في زراعة الحمضيات.',
  'مستشار سابق في عدد من الشركات الزراعية.',
  'خبرة استشارية في إدارة مزارع الموالح.',
  'أشرف واستشار أكثر من 30,000 حالة ومشروع وفق المعلومات التعريفية المقدمة.',
  'خبرة في متابعة التطورات الزراعية الدولية.',
];

export const JOB_ROLES: string[] = [
  'صاحب مزرعة',
  'مهندس زراعي',
  'مدير مزرعة',
  'أخرى',
];

export const GOVERNORATES: string[] = [
  'البحيرة',
  'المنوفية',
  'القليوبية',
  'الشرقية',
  'الإسماعيلية',
  'القاهرة',
  'الجيزة',
  'الإسكندرية',
  'الغربية',
  'الدقهلية',
  'كفر الشيخ',
  'دمياط',
  'الفيوم',
  'بني سويف',
  'المنيا',
  'أسيوط',
  'سوهاج',
  'قنا',
  'الأقصر',
  'أسوان',
  'مطروح',
  'الوادي الجديد',
  'السويس',
  'بورسعيد',
  'شمال سيناء',
  'جنوب سيناء',
  'البحر الأحمر',
  'خارج مصر',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: '1. هل الدورة مناسبة للمبتدئين؟',
    answerType: 'text',
    answer:
      'نعم، تبدأ الدورة بالتدرج العلمي والعملي من تأسيس المزرعة من الصفر واختيار الأصول والأصناف وحتى الحصاد والتصدير، مما يجعلها مناسبة للمزارعين الطموحين وأصحاب المزارع والمهندسين الزراعيين على حد سواء.',
  },
  {
    id: 'faq-2',
    question: '2. هل المحاضرات مسجلة ويمكن الرجوع إليها؟',
    answerType: 'text',
    answer:
      'نعم، تتضمن الدورة 4 محاضرات مسجلة يمكنك مشاهدتها في الوقت الذي يناسب جدولك والرجوع إليها لمراجعة التفاصيل الفنية بسهولة.',
  },
  {
    id: 'faq-3',
    question: '3. هل اللقاءات الاستشارية مباشرة؟',
    answerType: 'text',
    answer:
      'نعم، يوجد 4 لقاءات استشارية مباشرة مع د. أنور عبد العزيز درهاب، حيث يتبع كل أسبوع بعد المحاضرة المسجلة والاختبار المبسط لقاءٌ استشاري مباشر لمناقشة المشكلات والاستفسارات.',
  },
  {
    id: 'faq-4',
    question: '4. هل يوجد تدريب عملي داخل مزرعة؟',
    answerType: 'text',
    answer:
      'نعم، تشمل الدورة يومًا تدريبيًا عمليًا داخل مزرعة موالح للتطبيق الميداني ومناقشة الحالات الواقعية بشكل مباشر.',
  },
  {
    id: 'faq-5',
    question: '5. هل سأحصل على الكتاب التدريبي؟',
    answerType: 'text',
    answer:
      'نعم، ستحصل على الكتاب التدريبي الشامل والمكون من 108 صفحات موزعة على 11 بابًا ليكون مرجعك العملي لإدارة مزارع الموالح.',
  },
  {
    id: 'faq-6',
    question: '6. هل توجد شهادة اجتياز؟',
    answerType: 'text',
    answer:
      'نعم، تتضمن الدورة اختبارًا مبسطًا لتثبيت المعلومات يحصل المتدرب بعد إتمامه على شهادة اجتياز للدورة.',
  },
  {
    id: 'faq-7',
    question: '7. كيف يتم الاشتراك والدفع؟',
    answerType: 'payment',
  },
  {
    id: 'faq-8',
    question: '8. هل تشمل الدورة جميع أصناف الموالح التجارية؟',
    answerType: 'text',
    answer:
      'نعم، تغطي الدورة الأصناف التجارية الرئيسية للبرتقال واليوسفي والليمون، مع شرح هندسة الأصول وإدارة البرامج الزراعية الشهرية لكل مرحلة.',
  },
  {
    id: 'faq-9',
    question: '9. أشعر أن السعر غالي، هل الدورة تستحق فعلاً هذه القيمة؟',
    answerType: 'value',
  },
  {
    id: 'faq-10',
    question: '10. هل يوجد خصم خاص للطلاب؟',
    answerType: 'student',
  },
  {
    id: 'faq-11',
    question: '11. هل متاح الدفع على مرتين؟',
    answerType: 'installments',
  },
];

export const MEMBER_JOIN_NOTIFICATIONS: MemberJoinNotification[] = [
  { name: 'أحمد محمود', governorate: 'البحيرة', timeAgo: 'منذ لحظات' },
  { name: 'عمرو السيد', governorate: 'المنوفية', timeAgo: 'منذ دقيقة' },
  { name: 'منى حسن', governorate: 'الشرقية', timeAgo: 'منذ دقيقتين' },
  { name: 'ندى إبراهيم', governorate: 'القاهرة', timeAgo: 'منذ 3 دقائق' },
  { name: 'عمر عبد الله', governorate: 'الإسماعيلية', timeAgo: 'منذ 4 دقائق' },
  { name: 'عبد الرحمن علي', governorate: 'القليوبية', timeAgo: 'منذ 5 دقائق' },
  { name: 'محمد مصطفى', governorate: 'الغربية', timeAgo: 'منذ 6 دقائق' },
  { name: 'أحمد طارق', governorate: 'الدقهلية', timeAgo: 'منذ 8 دقائق' },
  { name: 'محمود سعيد', governorate: 'الجيزة', timeAgo: 'منذ 9 دقائق' },
  { name: 'كريم أشرف', governorate: 'كفر الشيخ', timeAgo: 'منذ 11 دقيقة' },
  { name: 'مصطفى كامل', governorate: 'المنيا', timeAgo: 'منذ 12 دقيقة' },
  { name: 'سارة جمال', governorate: 'الإسكندرية', timeAgo: 'منذ 14 دقيقة' },
];
