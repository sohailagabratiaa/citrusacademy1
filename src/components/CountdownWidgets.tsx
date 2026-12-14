import { Clock } from 'lucide-react';
import type { CountdownState } from '../hooks/useCountdown';
import { getWhatsAppUrl } from '../data/courseData';

interface CountdownProps {
  countdown: CountdownState;
}

export function TopAnnouncementBar() {
  return (
    <div
      id="top-announcement"
      className="sticky top-0 z-50 bg-citrus-alert text-white shadow-md"
    >
      <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-center text-center gap-3 text-xs sm:text-sm font-bold leading-snug">
        <span>عرض خاص بخصم 50% – اغتنم فرصة الاشتراك قبل انتهاء العرض</span>
        <a
          href="#register-section"
          className="hidden sm:inline-flex items-center bg-white/15 hover:bg-white/25 border border-white/30 text-white text-xs font-bold px-3 py-1 rounded-lg transition whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          احجز الآن
        </a>
      </div>
    </div>
  );
}

export function TopCountdownStrip({ countdown }: CountdownProps) {
  return (
    <div
      id="top-countdown-strip"
      className="bg-citrus-greenDark text-white border-b border-citrus-gold/30"
    >
      <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-col md:flex-row items-center justify-center gap-3 md:gap-6">
        {!countdown.expired && (
          <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-bold text-amber-200 text-center">
            <Clock className="w-4 h-4 shrink-0 text-amber-400" aria-hidden="true" />
            <span>ينتهي عرض الخصم 50% خلال:</span>
          </div>
        )}

        {!countdown.expired ? (
          <div
            dir="ltr"
            className="grid grid-cols-4 gap-2 sm:gap-2.5 w-full max-w-[320px] sm:max-w-[340px]"
          >
            <div className="bg-white/10 border border-white/15 rounded-xl px-2 py-2 text-center">
              <div className="text-lg sm:text-xl font-black text-white leading-none tabular-nums">
                {countdown.days}
              </div>
              <div className="text-[10px] sm:text-xs text-emerald-200 mt-1 font-semibold">
                الأيام
              </div>
            </div>
            <div className="bg-white/10 border border-white/15 rounded-xl px-2 py-2 text-center">
              <div className="text-lg sm:text-xl font-black text-white leading-none tabular-nums">
                {countdown.hours}
              </div>
              <div className="text-[10px] sm:text-xs text-emerald-200 mt-1 font-semibold">
                الساعات
              </div>
            </div>
            <div className="bg-white/10 border border-white/15 rounded-xl px-2 py-2 text-center">
              <div className="text-lg sm:text-xl font-black text-white leading-none tabular-nums">
                {countdown.minutes}
              </div>
              <div className="text-[10px] sm:text-xs text-emerald-200 mt-1 font-semibold">
                الدقائق
              </div>
            </div>
            <div className="bg-citrus-orange border border-orange-300/40 rounded-xl px-2 py-2 text-center">
              <div className="text-lg sm:text-xl font-black text-white leading-none tabular-nums">
                {countdown.seconds}
              </div>
              <div className="text-[10px] sm:text-xs text-orange-100 mt-1 font-semibold">
                الثواني
              </div>
            </div>
          </div>
        ) : (
          <div className="text-xs sm:text-sm font-bold text-amber-300 bg-white/10 px-4 py-2 rounded-xl border border-amber-400/30 text-center">
            انتهى وقت العرض الخاص بخصم 50% – يرجى التواصل عبر{' '}
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-white"
            >
              واتساب
            </a>{' '}
            للاستفسار عن التسجيل الحالي.
          </div>
        )}
      </div>
    </div>
  );
}

export function PricingCountdownBox({ countdown }: CountdownProps) {
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 max-w-lg mx-auto">
      {!countdown.expired ? (
        <>
          <div className="text-xs sm:text-sm font-bold text-citrus-alert mb-3">
            الوقت المتبقي على انتهاء خصم الـ 50%:
          </div>
          <div dir="ltr" className="grid grid-cols-4 gap-2 sm:gap-3">
            <div className="bg-white border border-slate-200 rounded-xl py-2.5 shadow-sm">
              <div className="text-xl sm:text-2xl font-black text-citrus-greenDark tabular-nums">
                {countdown.days}
              </div>
              <div className="text-[11px] text-slate-500 font-bold mt-0.5">الأيام</div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl py-2.5 shadow-sm">
              <div className="text-xl sm:text-2xl font-black text-citrus-greenDark tabular-nums">
                {countdown.hours}
              </div>
              <div className="text-[11px] text-slate-500 font-bold mt-0.5">الساعات</div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl py-2.5 shadow-sm">
              <div className="text-xl sm:text-2xl font-black text-citrus-greenDark tabular-nums">
                {countdown.minutes}
              </div>
              <div className="text-[11px] text-slate-500 font-bold mt-0.5">الدقائق</div>
            </div>
            <div className="bg-citrus-alert text-white rounded-xl py-2.5 shadow-sm">
              <div className="text-xl sm:text-2xl font-black tabular-nums">
                {countdown.seconds}
              </div>
              <div className="text-[11px] text-red-100 font-bold mt-0.5">الثواني</div>
            </div>
          </div>
        </>
      ) : (
        <div className="text-sm font-bold text-citrus-alert py-2">
          انتهى عرض الخصم الخاص – يمكنك التواصل معنا عبر واتساب لمعرفة رسوم الاشتراك الحالية.
        </div>
      )}
    </div>
  );
}
