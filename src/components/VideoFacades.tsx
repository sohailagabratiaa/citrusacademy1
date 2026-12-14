import { useState } from 'react';
import { Play } from 'lucide-react';
import {
  extractYouTubeId,
  FALLBACK_LOGO_SVG,
  SITE_CONFIG,
  TESTIMONIAL_VIDEOS,
} from '../data/courseData';
import { ResilientImage } from './ResilientImage';

export function HeroVideoPlayer() {
  const [playing, setPlaying] = useState(false);
  const videoId = extractYouTubeId(SITE_CONFIG.heroVideoUrl);

  if (!videoId) return null;

  const candidates = [
    `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
    `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
  ];

  if (playing) {
    return (
      <div className="relative aspect-video rounded-3xl overflow-hidden bg-citrus-greenDark shadow-card-hover border-4 border-white ring-1 ring-slate-200">
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          title="الفيديو التعريفي لدورة الموالح الشاملة"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="relative w-full aspect-video rounded-3xl overflow-hidden bg-citrus-greenDark shadow-card-hover border-4 border-white ring-1 ring-slate-200 cursor-pointer group block focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-citrus-orange"
      aria-label="تشغيل الفيديو التعريفي لدورة الموالح الشاملة"
    >
      <ResilientImage
        candidates={candidates}
        fallbackSrc={FALLBACK_LOGO_SVG}
        alt="الفيديو التعريفي لدورة الموالح الشاملة - سر الـ30 طن للفدان"
        className="w-full h-full object-cover transition duration-500 group-hover:scale-[1.02]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent flex flex-col items-center justify-center p-4">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-citrus-orange text-white flex items-center justify-center shadow-2xl ring-8 ring-white/25 transition transform group-hover:scale-110">
          <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-current" aria-hidden="true" />
        </div>
        <span className="mt-4 bg-black/60 backdrop-blur-sm text-white text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full border border-white/20">
          اضغط لتشغيل الفيديو التعريفي
        </span>
      </div>
    </button>
  );
}

function TestimonialShortCard({ url, title }: { url: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  const videoId = extractYouTubeId(url);

  if (!videoId) return null;

  if (playing) {
    return (
      <div className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-slate-900 shadow-card border border-slate-200">
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`تشغيل ${title}`}
      className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-slate-900 shadow-card border border-slate-200 cursor-pointer group block text-right focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-citrus-orange"
    >
      <ResilientImage
        candidates={[`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`]}
        fallbackSrc={FALLBACK_LOGO_SVG}
        alt={title}
        loading="lazy"
        className="w-full h-full object-cover scale-[1.35] transition duration-500 group-hover:scale-[1.42]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col items-center justify-between p-4">
        <span className="self-start bg-black/60 backdrop-blur-sm text-white text-[11px] font-bold px-2.5 py-1 rounded-lg">
          تجربة حقيقية
        </span>
        <div className="w-14 h-14 rounded-full bg-citrus-orange text-white flex items-center justify-center shadow-xl ring-4 ring-white/30 transition transform group-hover:scale-110">
          <Play className="w-7 h-7 fill-current" aria-hidden="true" />
        </div>
        <p className="text-white text-xs sm:text-sm font-bold text-center leading-snug">{title}</p>
      </div>
    </button>
  );
}

export function TestimonialsSection() {
  return (
    <section id="testimonials-section" className="py-14 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="text-center max-w-3xl mx-auto">
          <div className="text-xs sm:text-sm font-bold text-citrus-orange mb-2">
            تجارب حقيقية من أرض الواقع
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-citrus-greenDark leading-snug text-balance">
            قبل ما تقرر تشترك... اسمع تجربة اللي سبقوك 🍊
          </h2>
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h3 className="text-lg sm:text-xl font-extrabold text-citrus-greenDark">
              فيديوهات آراء وتجارب المتدربين
            </h3>
            <span className="text-xs sm:text-sm text-slate-500 font-semibold">
              اضغط على أي فيديو للتشغيل
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIAL_VIDEOS.map((video) => (
              <TestimonialShortCard key={video.url} url={video.url} title={video.title} />
            ))}
          </div>
        </div>

        <div className="text-center pt-2">
          <a
            href="#register-section"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-citrus-orange hover:bg-citrus-orangeHover text-white text-base sm:text-lg font-extrabold px-10 py-4 rounded-2xl shadow-cta transition transform hover:-translate-y-0.5 whitespace-nowrap"
          >
            <span>احجز مكانك الآن وانضم للدورة</span>
          </a>
        </div>
      </div>
    </section>
  );
}
