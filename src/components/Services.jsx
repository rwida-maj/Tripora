
import {
  MapPinned,
  Route,
  Wallet,
  Users,
  Mountain,
  Backpack,
  ArrowUpLeft,
  Sparkles,
} from 'lucide-react'

// بيانات الخدمات الاستشارية
const services = [
  {
    id: 'destination',
    number: '01',
    icon: MapPinned,
    title: 'اختيار الوجهة المثالية',
    description:
      'اكتشف الوجهة التي تناسب شخصيتك واهتماماتك وميزانيتك، واجعل رحلتك القادمة استثنائية.',
    image: '/images/services/destination.jpg',
    category: 'اكتشف العالم',
    layout: 'lg:col-span-2',
  },
  {
    id: 'itinerary',
    number: '02',
    icon: Route,
    title: 'تخطيط الرحلات المخصصة',
    description:
      'برنامج سياحي متكامل مصمم خصيصًا لك، من الوصول حتى العودة.',
    image: '/images/services/planning.jpg',
    category: 'خطط بذكاء',
    layout: 'lg:col-span-1',
  },
  {
    id: 'budget',
    number: '03',
    icon: Wallet,
    title: 'تخطيط ميزانية السفر',
    description:
      'وازن بين تكاليف الإقامة والتنقل والطعام والأنشطة دون مفاجآت مالية.',
    image: '/images/services/budget.jpg',
    category: 'ميزانية مدروسة',
    layout: 'lg:col-span-1',
  },
  {
    id: 'family',
    number: '04',
    icon: Users,
    title: 'السياحة العائلية',
    description:
      'اصنع ذكريات جميلة مع عائلتك من خلال رحلات تناسب جميع الأعمار.',
    image: '/images/services/family.jpg',
    category: 'لحظات عائلية',
    layout: 'lg:col-span-1',
  },
  {
    id: 'economy',
    number: '05',
    icon: Backpack,
    title: 'السفر الاقتصادي',
    description:
      'اكتشف العالم بميزانية مناسبة واستمتع بتجارب مميزة دون تكاليف مبالغ فيها.',
    image: '/images/services/economy.jpg',
    category: 'سافر بأقل تكلفة',
    layout: 'lg:col-span-1',
  },
  {
    id: 'adventure',
    number: '06',
    icon: Mountain,
    title: 'المغامرات والاستكشاف',
    description:
      'تجاوز المألوف، واستكشف الجبال والغابات والشلالات، وعش مغامرات مليئة بالحماس والتجارب الجديدة.',
    image: '/images/services/adventure.jpg',
    category: 'تجاوز الحدود',
    layout: 'md:col-span-2 lg:col-span-3',
  },
]

// المكون الرئيسي لقسم الخدمات
export default function Services({ onSelectService }) {
  return (
    <section
      id="services"
      className="relative py-20 lg:py-28 bg-tripora-bg overflow-hidden"
    >

      {/* تأثيرات إضاءة زخرفية */}
      <div
        aria-hidden="true"
        className="absolute top-10 -right-32 w-96 h-96 rounded-full bg-tripora-accent/10 blur-[120px] pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="absolute bottom-0 -left-32 w-96 h-96 rounded-full bg-tripora-sand/10 blur-[120px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">

        {/* عنوان القسم */}
        <div className="max-w-3xl mx-auto text-center mb-14">

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-tripora-accent/30 bg-tripora-accent/10 text-tripora-primary font-bold mb-6">

            <Sparkles size={17} />

            خدماتنا الاستشارية

          </div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-tripora-dark mb-6">

            أنت تختار الحلم،

            <span className="block text-tripora-primary mt-2">
              ونحن نرسم الطريق.
            </span>

          </h2>

          <p className="text-lg text-tripora-muted leading-loose">

            لأن لكل مسافر قصة مختلفة، نقدم لك
            استشارات سياحية مصممة لتناسب تطلعاتك
            واهتماماتك وأسلوب سفرك.

          </p>

        </div>

        {/* توزيع البطاقات بأسلوب Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">

          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelectService={onSelectService}
            />
          ))}

        </div>

        {/* العبارة الختامية */}
        <div className="mt-12 text-center">

          <p className="text-tripora-muted mb-4">
            لست متأكدًا من الخدمة المناسبة لك؟
          </p>

          <a
            href="#booking"
            className="inline-flex items-center gap-2 text-tripora-primary font-extrabold hover:gap-4 transition-all"
          >
            دعنا نساعدك في اختيارها
            <ArrowUpLeft size={20} />
          </a>

        </div>

      </div>
    </section>
  )
}

// مكون مستقل لعرض بطاقة الخدمة
function ServiceCard({ service, onSelectService }) {

  const Icon = service.icon

  return (
    <article
      className={`group relative min-h-[360px] overflow-hidden rounded-[28px] bg-[#102D36] border border-tripora-border shadow-lg hover:shadow-2xl transition-all duration-500 ${service.layout}`}
    >

      {/* صورة الخدمة */}
      <img
        src={service.image}
        alt=""
        loading="lazy"
        onError={(event) => {
          event.currentTarget.style.display = 'none'
        }}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />

      {/* تدرج لوني لحماية وضوح النصوص */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#081C23] via-[#081C23]/65 to-[#081C23]/10" />

      <div className="absolute inset-0 bg-gradient-to-l from-[#081C23]/40 to-transparent" />

      {/* رقم الخدمة والأيقونة */}
      <div className="absolute top-5 right-5 left-5 flex items-center justify-between">

        <div className="w-14 h-14 flex items-center justify-center rounded-2xl border border-white/25 bg-white/15 backdrop-blur-lg text-white group-hover:bg-[#0F766E] transition-colors duration-300">

          <Icon size={27} />

        </div>

        <span className="text-white/90 font-extrabold text-sm border border-white/20 rounded-full bg-black/20 backdrop-blur-md px-4 py-2">

          {service.number}

        </span>

      </div>

      {/* محتوى البطاقة */}
      <div className="relative min-h-[360px] flex flex-col justify-end p-6 lg:p-8 pt-28">

        <span className="text-tripora-sand text-sm font-bold mb-3">

          {service.category}

        </span>

        <h3 className="text-2xl lg:text-3xl font-extrabold text-white mb-3">

          {service.title}

        </h3>

        <p className="text-gray-200 leading-relaxed max-w-xl mb-6">

          {service.description}

        </p>

        {/* اختيار الخدمة والانتقال للحجز */}
        <a
          href="#booking"
          onClick={() => onSelectService?.(service.id)}
          className="inline-flex items-center justify-between gap-4 self-start rounded-xl px-5 py-3 bg-white/15 backdrop-blur-lg border border-white/25 text-white font-bold hover:bg-[#0F766E] hover:border-[#0F766E] transition-all duration-300"
        >

          احجز هذه الاستشارة

          <ArrowUpLeft
            size={19}
            className="group-hover:-translate-x-1 group-hover:-translate-y-1 transition-transform"
          />

        </a>

      </div>

    </article>
  )
}
