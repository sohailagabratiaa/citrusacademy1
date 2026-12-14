import { useState, type FormEvent } from 'react';
import { Lock, Copy, Check } from 'lucide-react';
import {
  GOVERNORATES,
  JOB_ROLES,
  SITE_CONFIG,
  getWhatsAppUrl,
  normalizeDigits,
} from '../data/courseData';

interface FormErrors {
  fullName?: string;
  whatsapp?: string;
  jobRole?: string;
  governorate?: string;
}

export function EnrollmentForm() {
  const [fullName, setFullName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [jobRole, setJobRole] = useState('');
  const [governorate, setGovernorate] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedWaLink, setSubmittedWaLink] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.whatsappNumberDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== '') return;

    const cleanName = fullName.trim();
    const cleanPhone = normalizeDigits(whatsapp.trim()).replace(/[\s\-()]/g, '');
    const cleanRole = jobRole.trim();
    const cleanGov = governorate.trim();

    const nextErrors: FormErrors = {};

    if (cleanName.length < 3) {
      nextErrors.fullName = 'يرجى إدخال الاسم بالكامل (3 أحرف على الأقل).';
    }

    const phoneRegex = /^(?:\+?\d{10,15}|01[0125]\d{8})$/;
    if (!phoneRegex.test(cleanPhone)) {
      nextErrors.whatsapp = 'يرجى إدخال رقم واتساب صحيح (مثال: 01069339503 أو رقم دولي).';
    }

    if (!cleanRole) {
      nextErrors.jobRole = 'يرجى اختيار طبيعة العمل.';
    }

    if (!cleanGov) {
      nextErrors.governorate = 'يرجى اختيار المحافظة.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmittedWaLink(null);
      return;
    }

    const msg = [
      'أريد الاشتراك في دورة الموالح الشاملة (سر الـ30 طن للفدان):',
      `الاسم: ${cleanName}`,
      `رقم واتساب: ${cleanPhone}`,
      `طبيعة العمل: ${cleanRole}`,
      `المحافظة: ${cleanGov}`,
    ].join('\n');

    setSubmittedWaLink(getWhatsAppUrl(msg));
  };

  return (
    <section id="register-section" className="py-14 sm:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <div className="text-xs sm:text-sm font-bold text-citrus-green mb-2">
            خطوة واحدة لتأكيد مقعدك
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-citrus-greenDark text-balance">
            نموذج الاشتراك في دورة الموالح الشاملة
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            سجّل بياناتك بدقة أو اضغط مباشرة على زر واتساب أدناه لإرسال رسالة «أريد الاشتراك» وتأكيد حجزك فورًا.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200/90 rounded-3xl p-6 sm:p-9 shadow-card">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website_hp">لا تملأ هذا الحقل</label>
              <input
                type="text"
                id="website_hp"
                name="website_hp"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="fullName" className="block text-sm font-bold text-slate-700 mb-1.5">
                الاسم بالكامل <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                required
                minLength={3}
                maxLength={100}
                autoComplete="name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                placeholder="مثال: أحمد محمد عبد الله"
                className={`w-full rounded-xl border ${
                  errors.fullName ? 'border-red-500' : 'border-slate-300'
                } bg-white px-4 py-3.5 text-sm sm:text-base text-slate-800 placeholder:text-slate-400 focus:border-citrus-green focus:ring-2 focus:ring-citrus-green/20 outline-none transition`}
              />
              {errors.fullName && (
                <p className="text-xs font-semibold text-red-600 mt-1.5">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label htmlFor="whatsapp" className="block text-sm font-bold text-slate-700 mb-1.5">
                رقم واتساب <span className="text-red-600">*</span>
              </label>
              <input
                type="tel"
                id="whatsapp"
                name="whatsapp"
                required
                inputMode="tel"
                autoComplete="tel"
                dir="ltr"
                value={whatsapp}
                onChange={(e) => {
                  setWhatsapp(e.target.value);
                  if (errors.whatsapp) setErrors((prev) => ({ ...prev, whatsapp: undefined }));
                }}
                placeholder="010XXXXXXXX"
                className={`w-full rounded-xl border ${
                  errors.whatsapp ? 'border-red-500' : 'border-slate-300'
                } bg-white px-4 py-3.5 text-sm sm:text-base text-slate-800 text-right placeholder:text-slate-400 focus:border-citrus-green focus:ring-2 focus:ring-citrus-green/20 outline-none transition`}
              />
              <p className="text-xs text-slate-500 mt-1">
                يرجى إدخال رقم واتساب فعّال للتواصل وإرسال تفاصيل الاشتراك.
              </p>
              {errors.whatsapp && (
                <p className="text-xs font-semibold text-red-600 mt-1">{errors.whatsapp}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="jobRole" className="block text-sm font-bold text-slate-700 mb-1.5">
                  طبيعة العمل <span className="text-red-600">*</span>
                </label>
                <select
                  id="jobRole"
                  name="jobRole"
                  required
                  value={jobRole}
                  onChange={(e) => {
                    setJobRole(e.target.value);
                    if (errors.jobRole) setErrors((prev) => ({ ...prev, jobRole: undefined }));
                  }}
                  className={`w-full rounded-xl border ${
                    errors.jobRole ? 'border-red-500' : 'border-slate-300'
                  } bg-white px-4 py-3.5 text-sm sm:text-base text-slate-800 focus:border-citrus-green focus:ring-2 focus:ring-citrus-green/20 outline-none transition`}
                >
                  <option value="">اختر طبيعة العمل...</option>
                  {JOB_ROLES.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
                {errors.jobRole && (
                  <p className="text-xs font-semibold text-red-600 mt-1.5">{errors.jobRole}</p>
                )}
              </div>

              <div>
                <label htmlFor="governorate" className="block text-sm font-bold text-slate-700 mb-1.5">
                  المحافظة <span className="text-red-600">*</span>
                </label>
                <select
                  id="governorate"
                  name="governorate"
                  required
                  value={governorate}
                  onChange={(e) => {
                    setGovernorate(e.target.value);
                    if (errors.governorate) {
                      setErrors((prev) => ({ ...prev, governorate: undefined }));
                    }
                  }}
                  className={`w-full rounded-xl border ${
                    errors.governorate ? 'border-red-500' : 'border-slate-300'
                  } bg-white px-4 py-3.5 text-sm sm:text-base text-slate-800 focus:border-citrus-green focus:ring-2 focus:ring-citrus-green/20 outline-none transition`}
                >
                  <option value="">اختر المحافظة...</option>
                  {GOVERNORATES.map((gov) => (
                    <option key={gov} value={gov}>
                      {gov}
                    </option>
                  ))}
                </select>
                {errors.governorate && (
                  <p className="text-xs font-semibold text-red-600 mt-1.5">{errors.governorate}</p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-citrus-orange hover:bg-citrus-orangeHover text-white text-base sm:text-lg font-extrabold py-4 px-6 rounded-2xl shadow-cta transition flex items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-citrus-orange/30"
            >
              <span>تأكيد طلب الاشتراك</span>
            </button>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#25D366] hover:bg-[#1FB857] text-white text-base font-extrabold py-3.5 px-6 rounded-2xl shadow-md transition flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.47 0 .11 5.36.11 11.95c0 2.1.55 4.15 1.59 5.96L0 24l6.26-1.64a11.9 11.9 0 005.8 1.48h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.41zM12.07 21.82h-.01a9.89 9.89 0 01-5.04-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.88 9.88 0 01-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 012.89 7c0 5.46-4.44 9.87-9.9 9.87zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
              </svg>
              <span>أريد الاشتراك مباشرة عبر واتساب</span>
            </a>

            {submittedWaLink && (
              <div
                className="rounded-2xl p-4 sm:p-5 text-sm sm:text-base border bg-emerald-50 border-emerald-300 text-emerald-900"
                role="alert"
                aria-live="polite"
              >
                <div className="font-extrabold mb-1.5">أكمل تأكيد حجزك الآن عبر واتساب:</div>
                <p className="text-xs sm:text-sm leading-relaxed mb-3">
                  تم تجهيز بيانات اشتراكك بنجاح. اضغط على الزر أدناه لإرسالها عبر واتساب على الرقم{' '}
                  <strong dir="ltr">{SITE_CONFIG.whatsappNumberDisplay}</strong> لتأكيد مقعدك فورًا.
                </p>
                <a
                  href={submittedWaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1FB857] text-white font-bold px-4 py-2.5 rounded-xl text-sm transition"
                >
                  إرسال بيانات الاشتراك عبر واتساب الآن
                </a>
              </div>
            )}

            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-citrus-green shrink-0" aria-hidden="true" />
                <span>بياناتك محمية وتُستخدم فقط للتواصل بخصوص الاشتراك.</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-citrus-green hover:underline tabular-nums"
                  dir="ltr"
                >
                  {SITE_CONFIG.whatsappNumberDisplay}
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-1 bg-white hover:bg-citrus-greenSoft text-citrus-green border border-emerald-200 text-xs font-bold px-2.5 py-1 rounded-lg transition cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>تم النسخ</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>نسخ الرقم</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
