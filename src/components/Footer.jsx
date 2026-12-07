
import {
  Compass,
  ArrowLeft,
  ArrowUp,
  Plane,
  Mail,
  Globe2,
  ShieldCheck,
  Heart,
  MapPin,
} from 'lucide-react'

// روابط التنقل السريع
const quickLinks = [
  { label: 'الرئيسية', href: '#home' },
  { label: 'خدماتنا', href: '#services' },
  { label: 'الوجهات السياحية', href: '#destinations' },
  { label: 'خطط لرحلتك', href: '#planner' },
  { label: 'كيف نعمل', href: '#how-it-works' },
]

// الخدمات السياحية
const services = [
  'اختيار الوجهة المثالية',
  'تخطيط الرحلات المخصصة',
  'تخطيط ميزانية السفر',
  'السياحة العائلية',
  'السفر الاقتصادي',
  'رحلات المغامرات',
]

export default function Footer() {
  const year = new Date().getFullYear()
  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL

  // العودة إلى أعلى الصفحة
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <footer
      dir="rtl"
      className="relative overflow-hidden bg-[#0B2028] text-white"
    >
      {/* القسم التشجيعي لحجز الاستشارة */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16">
        <div className="relative overflow-hidden rounded-[32px] min-h-[340px] flex items-center justify-center">

          {/* صورة الخلفية */}
          <img
            src="/images/hero/switzerland.jpg"
            alt="الطبيعة والوجهات السياحية"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* طبقة لتوضيح النص */}
          <div className="absolute inset-0 bg-gradient-to-l from-[#0B2028]/95 via-[#123B45]/85 to-[#0B2028]/60" />

          <div className="relative z-10 text-center px-6 py-12">

            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">
              <Plane size={30} className="text-[#E9B872]" />
            </div>

            <p className="text-[#E9B872] font-bold mb-3">
              مغامرتك القادمة تبدأ هنا
            </p>

            <h2 className="text-3xl md:text-5xl font-extrabold leading-relaxed mb-4">
              العالم ينتظر اكتشافك.
            </h2>

            <p className="text-slate-200 text-base md:text-lg mb-8">
              دعنا نحول أحلامك بالسفر إلى خطة تستحق أن تعيشها.
            </p>

            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-3 bg-[#0F766E] hover:bg-[#14B8A6] text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 hover:-translate-y-1"
            >
              ابدأ رحلتك الآن
              <ArrowLeft size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* محتوى التذييل الرئيسي */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* هوية الموقع */}
          <div>
            <a href="#home" className="inline-flex items-center gap-3 mb-6">

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#14B8A6] to-[#0F766E] flex items-center justify-center shadow-lg">
                <Compass size={32} />
              </div>

              <div>
                <h2 dir="ltr" className="text-3xl font-extrabold">
                  Trip<span className="text-[#5EEAD4]">ora</span>
                </h2>

                <p className="text-xs text-slate-300">
                  اكتشف العالم بطريقتك
                </p>
              </div>
            </a>

            <p className="text-slate-300 leading-8 text-sm">
              رفيقك لاكتشاف العالم وتخطيط رحلات استثنائية،
              من خلال استشارات سياحية مخصصة تناسب ميزانيتك
              واهتماماتك وتطلعاتك.
            </p>

            <div className="flex items-center gap-2 mt-6 text-[#E9B872] text-sm">
              <Globe2 size={18} />
              <span>العالم أقرب مما تتخيل</span>
            </div>
          </div>

          {/* روابط التنقل */}
          <div>
            <h3 className="text-lg font-extrabold mb-6">
              روابط سريعة
            </h3>

            <div className="space-y-4">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-2 text-slate-300 hover:text-[#5EEAD4] hover:-translate-x-1 transition-all duration-300 text-sm"
                >
                  <ArrowLeft size={14} />
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* الخدمات */}
          <div>
            <h3 className="text-lg font-extrabold mb-6">
              خدماتنا
            </h3>

            <div className="space-y-4">
              {services.map((service) => (
                <a
                  key={service}
                  href="#services"
                  className="flex items-center gap-2 text-slate-300 hover:text-[#5EEAD4] hover:-translate-x-1 transition-all duration-300 text-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6]" />
                  {service}
                </a>
              ))}
            </div>
          </div>

          {/* التواصل والخصوصية */}
          <div>
            <h3 className="text-lg font-extrabold mb-6">
              تواصل معنا
            </h3>

            <div className="space-y-5">

              <a
                href={contactEmail ? `mailto:${contactEmail}` : '#booking'}
                className="flex items-center gap-3 text-slate-300 hover:text-[#5EEAD4] transition-colors"
              >
                <div className="w-10 h-10 shrink-0 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <Mail size={19} className="text-[#5EEAD4]" />
                </div>

                <span className="text-sm">
                  {contactEmail || 'تواصل عبر نموذج الاستشارة'}
                </span>
              </a>

              <div className="flex items-center gap-3 text-slate-300">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <MapPin size={19} className="text-[#5EEAD4]" />
                </div>

                <span className="text-sm">
                  استشارات سياحية عبر الإنترنت
                </span>
              </div>

              <div className="flex items-start gap-3 text-slate-300">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <ShieldCheck size={19} className="text-[#5EEAD4]" />
                </div>

                <p className="text-sm leading-7">
                  تُستخدم بيانات طلب الاستشارة للتواصل معك
                  بشأن طلبك، وتُرسل عبر خدمة Web3Forms.
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* تنبيه حول طبيعة الخدمة */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-8">
        <div className="rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-center">
          <p className="text-xs md:text-sm text-slate-300 leading-7">
            يقدم Tripora خدمات الاستشارات والتخطيط السياحي.
            الأسعار المعروضة تقديرية ولا تمثل حجوزات أو عروض أسعار مؤكدة.
          </p>
        </div>
      </div>

      {/* حقوق الملكية */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-5">

          <p className="text-sm text-slate-400">
            © {year} Tripora — جميع الحقوق محفوظة.
          </p>

          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Heart size={16} className="text-[#E9B872]" />
            صُمم بشغف لعشاق السفر والاكتشاف
          </div>

          {/* زر العودة للأعلى */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="العودة إلى أعلى الصفحة"
            className="flex items-center gap-2 px-4 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-[#0F766E] transition-all duration-300 text-sm"
          >
            العودة للأعلى
            <ArrowUp size={17} />
          </button>

        </div>
      </div>
    </footer>
  )
}
