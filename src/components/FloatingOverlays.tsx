import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  FALLBACK_LOGO_SVG,
  LOGO_CANDIDATES,
  MEMBER_JOIN_NOTIFICATIONS,
  SITE_CONFIG,
  getWhatsAppUrl,
} from '../data/courseData';
import { ResilientImage } from './ResilientImage';

export function FloatingOverlays() {
  const [hideStickyBar, setHideStickyBar] = useState(false);
  const [toastIndex, setToastIndex] = useState<number | null>(null);
  const [dismissedToast, setDismissedToast] = useState(false);

  useEffect(() => {
    const registerSection = document.getElementById('register-section');
    const footerSection = document.getElementById('site-footer');
    if (!('IntersectionObserver' in window)) return;

    const visibleSections = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.add(entry.target.id);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });
        setHideStickyBar(visibleSections.size > 0);
      },
      { threshold: 0.12 }
    );

    if (registerSection) observer.observe(registerSection);
    if (footerSection) observer.observe(footerSection);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (dismissedToast || MEMBER_JOIN_NOTIFICATIONS.length === 0) return;

    let cycleIdx = 0;
    let intervalId: number | undefined;
    let hideTimeoutId: number | undefined;

    const showNext = () => {
      setToastIndex(cycleIdx % MEMBER_JOIN_NOTIFICATIONS.length);
      cycleIdx += 1;
      hideTimeoutId = window.setTimeout(() => {
        setToastIndex(null);
      }, SITE_CONFIG.socialProofDisplayMs);
    };

    const startTimeoutId = window.setTimeout(() => {
      showNext();
      intervalId = window.setInterval(showNext, SITE_CONFIG.socialProofIntervalMs);
    }, SITE_CONFIG.socialProofFirstDelayMs);

    return () => {
      window.clearTimeout(startTimeoutId);
      if (intervalId) window.clearInterval(intervalId);
      if (hideTimeoutId) window.clearTimeout(hideTimeoutId);
    };
  }, [dismissedToast]);

  const currentMember =
    toastIndex !== null ? MEMBER_JOIN_NOTIFICATIONS[toastIndex] : null;

  return (
    <>
      {/* Floating WhatsApp CTA */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`تواصل معنا عبر واتساب للاشتراك على الرقم ${SITE_CONFIG.whatsappNumberDisplay}`}
        className="fixed bottom-[72px] md:bottom-6 left-3 md:left-6 z-40 inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1FB857] text-white font-bold text-sm w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-3 rounded-full shadow-lg transition transform hover:scale-105"
      >
        <svg className="w-6 h-6 sm:w-5 sm:h-5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.47 0 .11 5.36.11 11.95c0 2.1.55 4.15 1.59 5.96L0 24l6.26-1.64a11.9 11.9 0 005.8 1.48h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.41zM12.07 21.82h-.01a9.89 9.89 0 01-5.04-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.88 9.88 0 01-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 012.89 7c0 5.46-4.44 9.87-9.9 9.87zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
        </svg>
        <span className="hidden sm:inline whitespace-nowrap">أريد الاشتراك</span>
      </a>

      {/* Mobile Sticky Bottom CTA */}
      <div
        className={`md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-2 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] transition-transform duration-300 ${
          hideStickyBar ? 'translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-[11px] text-slate-500 font-semibold line-through tabular-nums">
              4000 جنيه
            </div>
            <div className="text-base font-black text-citrus-green leading-none tabular-nums">
              1997 جنيهًا
            </div>
          </div>
          <a
            href="#register-section"
            className="flex-1 bg-citrus-orange hover:bg-citrus-orangeHover text-white text-sm font-extrabold py-2.5 px-4 rounded-xl text-center shadow-cta transition whitespace-nowrap"
          >
            احجز مكانك الآن
          </a>
        </div>
      </div>

      {/* Social Proof Notification Toast */}
      {currentMember && !dismissedToast && (
        <div
          className="toast-animate-in fixed bottom-[136px] inset-x-3 sm:inset-x-auto sm:bottom-6 sm:right-6 z-40 sm:max-w-xs bg-white border border-emerald-200 rounded-2xl shadow-card-hover p-3.5 flex items-center gap-3"
          role="status"
          aria-live="polite"
        >
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-citrus-gold bg-citrus-greenSoft shrink-0">
            <ResilientImage
              candidates={LOGO_CANDIDATES}
              fallbackSrc={FALLBACK_LOGO_SVG}
              alt="شعار أكاديمية الموالح"
              className="w-full h-full object-cover"
              isBrandLogo
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-xs sm:text-sm font-extrabold text-citrus-greenDark leading-snug">
              تم انضمام عضو جديد: {currentMember.name} 🍊
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5 font-semibold">
              انضم لدورة الموالح الشاملة • {currentMember.governorate} • {currentMember.timeAgo}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDismissedToast(true)}
            aria-label="إغلاق الإشعار"
            className="text-slate-400 hover:text-slate-600 p-1 shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </>
  );
}
