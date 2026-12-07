
import {
  MapPin,
  SlidersHorizontal,
  CalendarCheck,
  Plane,
  ArrowLeft,
  Compass,
} from 'lucide-react'

// مراحل الاستفادة من خدمات الموقع
const steps = [
  {
    number: '01',
    icon: MapPin,
    title: 'اكتشف وجهتك',
    description:
      'استكشف أجمل الوجهات الطبيعية واختر المكان الذي يناسب أحلامك واهتماماتك.',
    color: '#14B8A6',
  },
  {
    number: '02',
    icon: SlidersHorizontal,
    title: 'خصص رحلتك',
    description:
      'حدد ميزانيتك ومدة الرحلة وعدد المسافرين، وأنشئ برنامجك السياحي الخاص.',
    color: '#E9B872',
  },
  {
    number: '03',
    icon: CalendarCheck,
    title: 'احجز استشارتك',
    description:
      'أرسل طلب استشارة لمناقشة خطتك والحصول على توجيهات تناسب احتياجاتك.',
    color: '#60A5FA',
  },
  {
    number: '04',
    icon: Plane,
    title: 'استعد للمغامرة',
    description:
      'استعد لاستكشاف العالم بثقة، مع خطة واضحة وتجربة تناسب تطلعاتك.',
    color: '#A78BFA',
  },
]

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative py-20 lg:py-28 bg-tripora-bg overflow-hidden scroll-mt-24"
    >

      {/* الإضاءة الخلفية */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-96 h-96 bg-tripora-accent/10 rounded-full blur-[140px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">

        {/* عنوان القسم */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-tripora-accent/10 border border-tripora-accent/30 text-tripora-primary font-bold mb-5">

            <Compass size={18} />

            رحلتك معنا بكل سهولة

          </span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-tripora-dark leading-tight mb-5">

            من الفكرة إلى

            <span className="text-tripora-primary">
              {' '}المغامرة.
            </span>

          </h2>

          <p className="text-tripora-muted text-lg leading-loose">

            أربع خطوات بسيطة تفصلك عن التخطيط
            لرحلتك القادمة، لأن التجارب الجميلة
            تبدأ بتخطيط ذكي.

          </p>

        </div>

        {/* بطاقات المراحل */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* الخط الواصل بين المراحل */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-16 right-[12%] left-[12%] border-t-2 border-dashed border-tripora-accent/30"
          />

          {steps.map((step) => {

            const Icon = step.icon

            return (
              <article
                key={step.number}
                className="group relative bg-tripora-white border border-tripora-border rounded-3xl p-7 shadow-lg hover:-translate-y-2 hover:border-tripora-accent/50 transition-all duration-500"
              >

                {/* رقم المرحلة والأيقونة */}
                <div className="flex items-center justify-between mb-8">

                  <div
                    style={{
                      color: step.color,
                      backgroundColor: `${step.color}18`,
                      borderColor: `${step.color}40`,
                    }}
                    className="w-16 h-16 rounded-2xl border flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                  >

                    <Icon size={30} />

                  </div>

                  <span
                    style={{ color: step.color }}
                    className="text-4xl font-extrabold opacity-60"
                  >

                    {step.number}

                  </span>

                </div>

                {/* عنوان المرحلة */}
                <h3 className="text-2xl font-extrabold text-tripora-dark mb-4">

                  {step.title}

                </h3>

                {/* وصف المرحلة */}
                <p className="text-tripora-muted leading-loose text-sm">

                  {step.description}

                </p>

                {/* خط زخرفي */}
                <div
                  style={{ backgroundColor: step.color }}
                  className="w-10 h-1 rounded-full mt-7 group-hover:w-20 transition-all duration-500"
                />

              </article>
            )
          })}

        </div>

        {/* دعوة المستخدم للبدء */}
        <div className="text-center mt-12">

          <a
            href="#booking"
            className="btn-primary inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-extrabold text-lg"
          >

            ابدأ رحلتك الآن

            <ArrowLeft size={21} />

          </a>

          <p className="text-sm text-tripora-muted mt-4">

            رحلتك القادمة تستحق تخطيطًا استثنائيًا.

          </p>

        </div>

      </div>

    </section>
  )
}
