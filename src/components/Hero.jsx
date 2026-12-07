
import { useState, useEffect } from 'react'
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  Wallet,
  CalendarCheck,
  Plane,
  Pause,
  Play,
} from 'lucide-react'

// بيانات الصور السياحية المتغيرة

const slides = [
  {
    name: 'تركيا',
    location: 'كابادوكيا، تركيا 🇹🇷',
    image: '/images/hero/turkey.jpg',
    title: 'رحلتك تبدأ بحلم،',
    subtitle: 'ونحن نخطط تفاصيلها.',
  },
  {
    name: 'المالديف',
    location: 'جزر المالديف 🇲🇻',
    image: '/images/hero/maldives.jpg',
    title: 'ابتعد عن المألوف،',
    subtitle: 'وعِش لحظات من الصفاء.',
  },
  {
    name: 'سويسرا',
    location: 'جبال الألب، سويسرا 🇨🇭',
    image: '/images/hero/switzerland.jpg',
    title: 'بين الجبال والغيوم،',
    subtitle: 'تبدأ أجمل المغامرات.',
  },
  {
    name: 'إندونيسيا',
    location: 'بالي، إندونيسيا 🇮🇩',
    image: '/images/hero/indonesia.jpg',
    title: 'اكتشف سحر الطبيعة،',
    subtitle: 'وعِش تجربة لا تُنسى.',
  },
]


// المميزات المختصرة أسفل الواجهة
const features = [
  {
    icon: MapPin,
    title: 'وجهات سياحية متنوعة',
    description: 'اكتشف وجهتك المثالية',
  },
  {
    icon: Wallet,
    title: 'تخطيط ذكي للميزانية',
    description: 'قدّر تكاليف رحلتك بسهولة',
  },
  {
    icon: CalendarCheck,
    title: 'استشارات مخصصة',
    description: 'خطط تناسب احتياجاتك',
  },
]

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0)

  const [isPlaying, setIsPlaying] = useState(
    () => !window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
  )

  const [failedImages, setFailedImages] = useState([])

  // تغيير الصور تلقائيًا كل ست ثوانٍ
  useEffect(() => {
    if (!isPlaying) return

    const timer = setInterval(() => {
      setActiveSlide((previous) =>
        (previous + 1) % slides.length
      )
    }, 6000)

    return () => clearInterval(timer)
  }, [isPlaying])

  // الانتقال اليدوي وإيقاف العرض التلقائي
  function changeSlide(index) {
    setIsPlaying(false)

    setActiveSlide(
      (index + slides.length) % slides.length
    )
  }

  const currentSlide = slides[activeSlide]

  return (
    <section id="home" className="relative bg-tripora-bg">

      {/* الواجهة السينمائية الرئيسية */}
      <div className="relative min-h-[650px] flex items-center overflow-hidden bg-[#081C23]">

        {/* الصور السياحية */}
        {slides.map((slide, index) => (
          <div
            key={slide.name}
            aria-hidden="true"
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === activeSlide
                ? 'opacity-100'
                : 'opacity-0'
            }`}
          >
            {!failedImages.includes(index) && (
              <img
                src={slide.image}
                alt=""
                onError={() =>
                  setFailedImages((previous) =>
                    previous.includes(index)
                      ? previous
                      : [...previous, index]
                  )
                }
                className="w-full h-full object-cover"
              />
            )}
          </div>
        ))}

        {/* طبقة تدرج لضمان وضوح النصوص */}
        <div className="absolute inset-0 bg-gradient-to-l from-[#081C23]/95 via-[#081C23]/65 to-[#081C23]/15" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#081C23]/70 via-transparent to-transparent" />

        {/* المحتوى الرئيسي */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-8 pt-16 pb-32">

          <div
            key={activeSlide}
            className="max-w-3xl animate-fade-up"
          >

            {/* العبارة الترحيبية */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-2 text-tripora-sand font-bold mb-7">

              <Plane size={19} />

              اكتشف العالم بطريقتك

            </div>

            {/* عنوان الواجهة */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-7">

              {currentSlide.title}

              <span className="block text-tripora-sand mt-3">
                {currentSlide.subtitle}
              </span>

            </h1>

            {/* وصف المنصة */}
            <p className="text-lg md:text-xl text-gray-200 leading-loose max-w-2xl mb-9">

              استكشف أجمل الوجهات السياحية، وخطط
              لرحلتك بما يناسب ميزانيتك واهتماماتك،
              واحصل على استشارات سفر مخصصة
              لتجربة لا تُنسى.

            </p>

            {/* الأزرار الرئيسية */}
            <div className="flex flex-wrap gap-4">

              <a
                href="#booking"
                className="btn-primary inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl font-bold text-lg shadow-xl"
              >
                احجز استشارتك
                <ArrowLeft size={22} />
              </a>

              <a
                href="#planner"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl border border-white/40 bg-white/10 backdrop-blur-md text-white font-bold text-lg hover:bg-white/20 transition-all"
              >
                <Compass size={22} />
                خطط لرحلتك
              </a>

            </div>

          </div>

          {/* أدوات التحكم بالصور */}
          <div className="flex flex-wrap items-center gap-4 mt-12">

            <button
              type="button"
              onClick={() => changeSlide(activeSlide - 1)}
              aria-label="الصورة السابقة"
              className="w-11 h-11 rounded-full bg-white/10 border border-white/30 text-white flex items-center justify-center hover:bg-white/25 transition-all"
            >
              <ChevronRight size={24} />
            </button>

            {/* مؤشرات الصور */}
            <div className="flex items-center gap-2">

              {slides.map((slide, index) => (
                <button
                  key={slide.name}
                  type="button"
                  onClick={() => changeSlide(index)}
                  aria-label={`عرض ${slide.name}`}
                  aria-pressed={index === activeSlide}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    index === activeSlide
                      ? 'w-10 bg-tripora-sand'
                      : 'w-3 bg-white/40 hover:bg-white'
                  }`}
                />
              ))}

            </div>

            <button
              type="button"
              onClick={() => changeSlide(activeSlide + 1)}
              aria-label="الصورة التالية"
              className="w-11 h-11 rounded-full bg-white/10 border border-white/30 text-white flex items-center justify-center hover:bg-white/25 transition-all"
            >
              <ChevronLeft size={24} />
            </button>

            {/* إيقاف وتشغيل العرض */}
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              aria-label={
                isPlaying
                  ? 'إيقاف العرض التلقائي'
                  : 'تشغيل العرض التلقائي'
              }
              className="w-11 h-11 rounded-full bg-white/10 border border-white/30 text-white flex items-center justify-center hover:bg-white/25"
            >
              {isPlaying
                ? <Pause size={18} />
                : <Play size={18} />
              }
            </button>

          </div>

          {/* اسم الوجهة الحالية */}
          <div className="flex items-center gap-2 text-gray-200 mt-5">

            <MapPin
              size={19}
              className="text-tripora-sand"
            />

            {currentSlide.location}

          </div>

        </div>
      </div>

      {/* شريط المميزات الداعم للوضعين */}
      <div className="relative z-20 max-w-6xl mx-auto px-5 -mt-12 pb-12">

        <div className="grid grid-cols-1 md:grid-cols-3 bg-tripora-white border border-tripora-border rounded-3xl shadow-xl overflow-hidden">

          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <div
                key={feature.title}
                className={`flex items-center gap-4 p-7 ${
                  index !== 0
                    ? 'border-t md:border-t-0 md:border-r border-tripora-border'
                    : ''
                }`}
              >

                <div className="w-14 h-14 shrink-0 rounded-2xl bg-tripora-accent/10 text-tripora-primary flex items-center justify-center">

                  <Icon size={28} />

                </div>

                <div>

                  <h3 className="font-extrabold text-tripora-dark mb-1">
                    {feature.title}
                  </h3>

                  <p className="text-sm text-tripora-muted">
                    {feature.description}
                  </p>

                </div>

              </div>
            )
          })}

        </div>
      </div>

    </section>
  )
}
