import { useEffect, useState } from 'react';
import { ZoomIn, X } from 'lucide-react';
import {
  BOOK_TOC_PAGES,
  DOCTOR_PHOTO_CANDIDATES,
  FALLBACK_DOCTOR_SVG,
  FALLBACK_LOGO_SVG,
  LOGO_CANDIDATES,
  type BookTocItem,
} from '../data/courseData';
import { ResilientImage } from './ResilientImage';

function DesignedBookCover({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative rounded-r-lg rounded-l-2xl overflow-hidden bg-gradient-to-br from-[#164E31] via-[#0D3520] to-[#082214] text-white shadow-[12px_18px_36px_-8px_rgba(13,53,32,0.5)] border border-citrus-gold/50 transition duration-300 ${
        compact ? '' : 'group-hover:-translate-y-1'
      }`}
    >
      <div className="absolute inset-y-0 right-0 w-4 bg-gradient-to-l from-black/45 via-white/10 to-black/25 border-l border-citrus-gold/30" />
      <div className="absolute -top-12 -left-12 w-40 h-40 rounded-full bg-citrus-gold/10 blur-2xl pointer-events-none" />
      <div className="absolute -bottom-10 -right-8 w-36 h-36 rounded-full bg-citrus-orange/15 blur-2xl pointer-events-none" />

      <div className="relative m-3 mr-6 border border-citrus-gold/60 rounded-xl p-4 sm:p-5 flex flex-col items-center justify-between min-h-[455px] sm:min-h-[485px]">
        <div className="absolute inset-1 border border-citrus-gold/25 rounded-lg pointer-events-none" />

        <div className="relative z-10 w-full flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-citrus-gold shadow-md bg-white">
            <ResilientImage
              candidates={LOGO_CANDIDATES}
              fallbackSrc={FALLBACK_LOGO_SVG}
              alt="شعار أكاديمية الموالح"
              className="w-full h-full object-cover"
              isBrandLogo
            />
          </div>
          <div className="text-amber-200 text-[11px] font-extrabold tracking-wide">
            أكاديمية الموالح • Citrus Academy
          </div>
        </div>

        <div className="relative z-10 my-2.5 space-y-2 w-full text-center">
          <h3 className="text-2xl sm:text-[26px] font-black text-white leading-tight drop-shadow-sm">
            دورة الموالح الشاملة
          </h3>

          <div className="bg-gradient-to-r from-[#C6972C] via-[#EA580C] to-[#C6972C] text-white font-black text-base sm:text-lg py-1.5 px-3 rounded-lg shadow-md border border-amber-200/40">
            سر الوصول لـ 30 طن للفدان
          </div>

          <p className="text-xs sm:text-sm font-bold text-amber-100/95 leading-snug pt-0.5">
            دليل الإدارة من التأسيس إلى التصدير
          </p>
        </div>

        <div className="relative z-10 my-1.5 flex flex-col items-center">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-tr from-citrus-gold via-amber-200 to-citrus-gold shadow-lg">
            <div className="w-full h-full rounded-full overflow-hidden bg-citrus-greenDark border-2 border-citrus-greenDark">
              <ResilientImage
                candidates={DOCTOR_PHOTO_CANDIDATES}
                fallbackSrc={FALLBACK_DOCTOR_SVG}
                alt="د. أنور عبد العزيز درهاب"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="mt-2 text-center">
            <div className="text-[10px] text-emerald-200/85 font-semibold">إعداد وتأليف</div>
            <div className="text-sm sm:text-base font-black text-amber-300">
              د. أنور عبد العزيز درهاب
            </div>
            <div className="text-[10px] text-emerald-100/75 mt-0.5">
              جمع وتنسيق: أ/ سهيله جبر
            </div>
          </div>
        </div>

        <div className="relative z-10 w-full pt-2.5 mt-2 border-t border-citrus-gold/30 flex items-center justify-between text-[11px] font-bold text-emerald-100">
          <span>108 صفحات</span>
          <span className="text-citrus-gold">✦</span>
          <span>11 بابًا عمليًا</span>
          <span className="text-citrus-gold">✦</span>
          <span>المرجع الشامل</span>
        </div>
      </div>
    </div>
  );
}

function BookPagePreview({
  item,
  isFullView,
}: {
  item: BookTocItem;
  isFullView: boolean;
}) {
  if (item.previewType === 'titlePage') {
    return (
      <div
        className={`w-full h-full bg-white text-slate-800 ${
          isFullView ? 'p-8 sm:p-12' : 'p-2.5'
        } flex flex-col justify-between text-center border-2 border-slate-800`}
      >
        <div
          className={`border border-slate-700 h-full flex flex-col items-center justify-between ${
            isFullView ? 'p-8 sm:p-12 min-h-[500px]' : 'p-2.5'
          }`}
        >
          <div className={isFullView ? 'mt-8 space-y-4' : 'mt-2 space-y-1'}>
            <div className={`${isFullView ? 'text-3xl sm:text-4xl' : 'text-[11px]'} font-black text-slate-800`}>
              دورة الموالح الشاملة
            </div>
            <div className={`${isFullView ? 'text-xl sm:text-2xl' : 'text-[9px]'} font-bold text-slate-600`}>
              سر الـ 30 طن للفدان
            </div>
            <div className={`${isFullView ? 'text-lg sm:text-xl' : 'text-[8px]'} font-bold text-slate-600`}>
              (دليل الإدارة من التأسيس إلى التصدير)
            </div>
          </div>

          <div className={isFullView ? 'space-y-4 my-8' : 'space-y-1 my-2'}>
            <div>
              <div className={`${isFullView ? 'text-base' : 'text-[8px]'} font-extrabold text-slate-800`}>
                إعداد وتأليف
              </div>
              <div className={`${isFullView ? 'text-lg' : 'text-[9px]'} font-semibold text-slate-700`}>
                د. أنور درهاب
              </div>
            </div>
            <div>
              <div className={`${isFullView ? 'text-sm' : 'text-[7px]'} font-extrabold text-slate-800`}>
                جمع وتنسيق
              </div>
              <div className={`${isFullView ? 'text-base' : 'text-[8px]'} font-semibold text-slate-700`}>
                أ/ سهيله جبر
              </div>
            </div>
          </div>

          <div
            className={`w-full border-t border-slate-400 pt-1 ${
              isFullView ? 'text-xs' : 'text-[7px]'
            } font-bold text-slate-600 tabular-nums`}
          >
            {item.pageNumber}
          </div>
        </div>
      </div>
    );
  }

  const rows = item.rows ?? [];
  const rowsToShow = isFullView ? rows : rows.slice(0, 9);

  return (
    <div
      className={`w-full h-full bg-white text-slate-800 ${
        isFullView ? 'p-5 sm:p-8' : 'p-2'
      } border-2 border-slate-800 text-right`}
    >
      <div
        className={`border border-slate-700 h-full flex flex-col justify-between ${
          isFullView ? 'p-4 sm:p-6' : 'p-1.5'
        }`}
      >
        <div>
          <div
            className={`${
              item.previewType === 'tocPage1'
                ? isFullView
                  ? 'text-xl sm:text-2xl mb-4 font-black text-slate-900'
                  : 'text-[9px] mb-1.5 font-black text-slate-900'
                : isFullView
                  ? 'text-base sm:text-lg mb-3 font-extrabold text-slate-700'
                  : 'text-[8px] mb-1 font-extrabold text-slate-700'
            } text-center`}
          >
            {item.previewType === 'tocPage1'
              ? 'الفهرس الشامل (جدول المحتويات)'
              : 'تابع الفهرس الشامل'}
          </div>

          <table className="w-full border-collapse border border-slate-400">
            {item.previewType === 'tocPage1' && (
              <thead>
                <tr className="bg-slate-100 border-b border-slate-400">
                  <th
                    className={`${
                      isFullView ? 'px-3 py-2 text-xs sm:text-sm' : 'px-1 py-0.5 text-[7px]'
                    } font-extrabold text-center`}
                  >
                    الموضوع
                  </th>
                  <th
                    className={`${
                      isFullView ? 'px-2 py-2 text-xs sm:text-sm w-16' : 'px-1 py-0.5 text-[7px] w-6'
                    } font-extrabold text-center border-r border-slate-400`}
                  >
                    ص
                  </th>
                </tr>
              </thead>
            )}
            <tbody>
              {rowsToShow.map((r, idx) => (
                <tr key={idx} className="border-b border-slate-300">
                  <td
                    className={`${
                      isFullView
                        ? 'px-3 py-2 text-xs sm:text-sm'
                        : 'px-1 py-0.5 text-[6.5px] leading-tight'
                    } text-right ${
                      r.bold ? 'font-extrabold text-slate-900 bg-slate-50' : 'text-slate-700'
                    }`}
                  >
                    {r.title}
                  </td>
                  <td
                    className={`${
                      isFullView ? 'px-3 py-2 text-xs sm:text-sm w-16' : 'px-1 py-0.5 text-[6.5px] w-6'
                    } text-center font-bold text-slate-800 border-r border-slate-300 tabular-nums`}
                  >
                    {r.page}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {!isFullView && (
            <div className="text-[6.5px] text-center text-citrus-green font-bold mt-1">
              اضغط لقراءة الفهرس كاملاً...
            </div>
          )}
        </div>

        <div
          className={`w-full border-t border-slate-400 pt-1 mt-2 text-center ${
            isFullView ? 'text-xs' : 'text-[7px]'
          } font-bold text-slate-600 tabular-nums`}
        >
          {item.pageNumber}
        </div>
      </div>
    </div>
  );
}

type ModalPreview =
  | { type: 'cover'; caption: string }
  | { type: 'toc'; item: BookTocItem; caption: string };

export function BookShowcase() {
  const [activePreview, setActivePreview] = useState<ModalPreview | null>(null);

  useEffect(() => {
    if (!activePreview) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePreview(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activePreview]);

  return (
    <section className="py-14 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Book Cover */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-br from-citrus-greenSoft via-white to-citrus-goldSoft rounded-3xl p-6 sm:p-8 border border-emerald-100 shadow-card flex flex-col items-center">
              <button
                type="button"
                onClick={() =>
                  setActivePreview({
                    type: 'cover',
                    caption: 'الكتاب التدريبي الشامل – دورة الموالح الشاملة (108 صفحات – 11 بابًا)',
                  })
                }
                className="group relative w-full max-w-[330px] text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-citrus-orange rounded-2xl cursor-pointer"
                aria-label="تكبير معاينة غلاف الكتاب التدريبي الشامل"
              >
                <div className="absolute inset-y-2 -left-2.5 w-3.5 rounded-l-md bg-gradient-to-r from-stone-200 via-white to-stone-300 border-y border-l border-stone-300 shadow-inner" />
                <DesignedBookCover />

                <span className="inline-flex items-center gap-1.5 mt-4 bg-white text-citrus-greenDark border border-emerald-200 text-xs font-bold px-4 py-2 rounded-xl shadow-sm group-hover:bg-citrus-greenSoft transition">
                  <ZoomIn className="w-4 h-4 text-citrus-orange" aria-hidden="true" />
                  <span>اضغط لتكبير غلاف الكتاب</span>
                </span>
              </button>
            </div>
          </div>

          {/* Book Details & TOC */}
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs sm:text-sm font-bold text-citrus-gold">
              مشمول ضمن الاشتراك
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-citrus-greenDark leading-tight text-balance">
              مرجعك العملي لإدارة مزارع الموالح
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              يحصل كل مشترك في الدورة على الكتاب التدريبي الشامل؛ وهو مرجع عملي منظم يساعدك في
              العودة السريعة للمعلومات والبرامج الزراعية في أي وقت داخل المزرعة.
            </p>

            <div className="grid grid-cols-2 gap-4 max-w-md">
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-center">
                <div className="text-2xl sm:text-3xl font-black text-citrus-green tabular-nums">
                  108
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-600 mt-1">
                  صفحة تدريبية شاملة
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-center">
                <div className="text-2xl sm:text-3xl font-black text-citrus-orange tabular-nums">
                  11
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-600 mt-1">
                  بابًا علميًا وعمليًا
                </div>
              </div>
            </div>

            <div className="pt-3">
              <h3 className="text-sm sm:text-base font-extrabold text-citrus-greenDark mb-3">
                استعرض صفحات من فهرس الكتاب (اضغط للتكبير):
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {BOOK_TOC_PAGES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setActivePreview({
                        type: 'toc',
                        item,
                        caption: item.caption,
                      })
                    }
                    aria-label={item.caption}
                    className="group relative rounded-xl overflow-hidden border border-slate-200 bg-white aspect-[3/4] shadow-sm hover:shadow-card transition text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-citrus-green"
                  >
                    <div className="w-full h-full overflow-hidden pointer-events-none">
                      <BookPagePreview item={item} isFullView={false} />
                    </div>
                    <span className="absolute bottom-2 left-2 z-10 bg-citrus-greenDark/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg shadow">
                      تكبير
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePreview && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="معاينة الكتاب بحجم مكبر"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActivePreview(null);
          }}
        >
          <div className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center">
            <button
              type="button"
              onClick={() => setActivePreview(null)}
              aria-label="إغلاق المعاينة"
              className="self-end mb-3 bg-white/15 hover:bg-white/25 text-white rounded-full w-10 h-10 flex items-center justify-center transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-h-[78vh] w-full max-w-2xl overflow-y-auto rounded-2xl shadow-2xl">
              {activePreview.type === 'cover' ? (
                <div className="max-w-md mx-auto p-2">
                  <DesignedBookCover compact />
                </div>
              ) : (
                <BookPagePreview item={activePreview.item} isFullView />
              )}
            </div>

            <p className="mt-3 text-white text-sm sm:text-base font-semibold text-center">
              {activePreview.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
