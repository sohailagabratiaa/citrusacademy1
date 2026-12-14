import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, SITE_CONFIG, getWhatsAppUrl, type FaqItem } from '../data/courseData';

function FaqAnswerContent({ item }: { item: FaqItem }) {
  if (item.answerType === 'payment') {
    return (
      <div className="space-y-3">
        <p>
          للاشتراك وتأكيد مقعدك، تواصل معنا مباشرة عبر واتساب على الرقم{' '}
          <strong dir="ltr">{SITE_CONFIG.whatsappNumberDisplay}</strong> برسالة «أريد الاشتراك»
          لتوضيح وسيلة الدفع المناسبة لك وإضافتك فورًا لجروب المشتركين.
        </p>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1FB857] text-white font-extrabold px-5 py-2.5 rounded-xl text-sm shadow-sm transition"
        >
          <span>اضغط هنا لإرسال «أريد الاشتراك» عبر واتساب</span>
        </a>
      </div>
    );
  }

  if (item.answerType === 'value') {
    return (
      <p>
        إذا نظرت للأمر من زاوية التكلفة الحقيقية داخل المزرعة، فإن خطأً واحدًا غير مقصود في رشة غير
        مناسبة أو برنامج تسميد غير متوازن أو معالجة تساقط الأزهار والثمار يكلفك أضعاف قيمة الاشتراك
        في موسم واحد. مقابل <strong>1997 جنيهًا فقط</strong> (بعد خصم 50% من السعر الأساسي 4000
        جنيه) ستحصل على خلاصة خبرة ميدانية تتجاوز 26 عامًا مع د. أنور درهاب، وتشمل 4 محاضرات مسجلة،
        و4 لقاءات استشارية مباشرة لمناقشة مشكلات مزرعتك، ويومًا تدريبيًا عمليًا داخل المزرعة،
        والكتاب التدريبي الشامل (108 صفحات)، وجروب متابعة وشهادة اجتياز — فهي استثمار عملي يعود عليك
        بوفورات وزيادة إنتاجية طوال مواسمك القادمة.
      </p>
    );
  }

  if (item.answerType === 'student') {
    return (
      <p>
        السعر الحالي (1997 جنيهًا) يشمل بالفعل خصمًا استثنائيًا بنسبة 50% من القيمة الأساسية (4000
        جنيه) ليكون في متناول الجميع، كما نحرص على دعم طلاب كليات الزراعة الطموحين — يرجى التواصل معنا
        مباشرة عبر واتساب على الرقم{' '}
        <a
          href={getWhatsAppUrl('أريد الاشتراك (طالب)')}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-citrus-green underline"
          dir="ltr"
        >
          {SITE_CONFIG.whatsappNumberDisplay}
        </a>{' '}
        مع إرسال صورة الكارنيه الجامعي للاستفسار عن الخصومات والتسهيلات المتاحة للطلاب.
      </p>
    );
  }

  if (item.answerType === 'installments') {
    return (
      <p>
        نعم، تيسيرًا على المشتركين متاح الدفع على دفعتين؛ يمكنك دفع جزء الآن لتأكيد مقعدك والاستفادة
        بسعر العرض الحالي (1997 جنيهًا)، ثم استكمال المبلغ المتبقي قبل موعد بداية الدورة. تواصل معنا
        مباشرة على واتساب (
        <a
          href={getWhatsAppUrl('أريد الاشتراك على دفعتين')}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-citrus-green underline"
          dir="ltr"
        >
          {SITE_CONFIG.whatsappNumberDisplay}
        </a>
        ) لتنسيق الدفعة الأولى وتأكيد حجزك فورًا.
      </p>
    );
  }

  return <p>{item.answer}</p>;
}

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="faq-section" className="py-14 sm:py-20 bg-slate-50 border-t border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <div className="text-xs sm:text-sm font-bold text-citrus-green mb-2">
            إجابات واضحة ومباشرة
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-citrus-greenDark">
            الأسئلة الشائعة
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-right flex items-center justify-between gap-4 font-bold text-slate-800 hover:text-citrus-green transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-citrus-green"
                >
                  <span className="text-sm sm:text-base">{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-citrus-green shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    <FaqAnswerContent item={item} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
