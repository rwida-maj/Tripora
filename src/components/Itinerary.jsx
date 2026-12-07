
import {
  PlaneLanding,
  PlaneTakeoff,
  Mountain,
  Compass,
  Palmtree,
  Landmark,
  ShoppingBag,
  Waves,
  CalendarDays,
  Users,
  Wallet,
  Sparkles,
  ArrowUpLeft,
  MapPin,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react'

import {
  destinations,
  interestLabels,
} from '../data/destinations'

import { formatCurrency } from '../utils/budgetCalculator'

// تحديد الأيقونة واللون المناسب لكل نشاط
const activityStyles = {
  arrival: {
    icon: PlaneLanding,
    color: '#14B8A6',
  },
  departure: {
    icon: PlaneTakeoff,
    color: '#14B8A6',
  },
  nature: {
    icon: Mountain,
    color: '#22C55E',
  },
  adventure: {
    icon: Compass,
    color: '#F59E0B',
  },
  relaxation: {
    icon: Palmtree,
    color: '#14B8A6',
  },
  culture: {
    icon: Landmark,
    color: '#A78BFA',
  },
  shopping: {
    icon: ShoppingBag,
    color: '#EC4899',
  },
  beach: {
    icon: Waves,
    color: '#38BDF8',
  },
}

// أسماء مستويات الإقامة
const accommodationLabels = {
  economy: 'اقتصادي',
  standard: 'متوسط',
  luxury: 'فاخر',
}

// المكون الرئيسي لعرض البرنامج السياحي
export default function Itinerary({
  plan,
  onBookConsultation,
}) {

  // عدم عرض القسم قبل توليد الخطة
  if (!plan) return null

  const destination = destinations.find(
    (item) => item.id === plan.destinationId
  )

  if (!destination) return null

  return (
    <section
      id="itinerary"
      className="py-20 lg:py-28 bg-tripora-white border-y border-tripora-border scroll-mt-24"
    >

      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* عنوان القسم */}
        <div className="text-center max-w-3xl mx-auto mb-12">

          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-tripora-accent/10 border border-tripora-accent/30 text-tripora-primary font-bold mb-5">

            <Sparkles size={18} />

            خطتك السياحية جاهزة

          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold text-tripora-dark mb-5">

            مغامرتك تبدأ

            <span className="text-tripora-primary">
              {' '}من هنا.
            </span>

          </h2>

          <p className="text-tripora-muted text-lg leading-loose">

            برنامج سياحي مقترح صُمم وفق اهتماماتك
            ومدة رحلتك، لتستمتع بتجربة تناسبك.

          </p>

        </div>

        {/* صورة الوجهة وملخص الرحلة */}
        <div className="relative min-h-[350px] rounded-[32px] overflow-hidden bg-[#102D36] mb-10 shadow-xl">

          <img
            key={destination.id}
            src={destination.image}
            alt={`مناظر سياحية في ${destination.name}`}
            onError={(event) => {
              event.currentTarget.style.display = 'none'
            }}
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-l from-[#081C23] via-[#081C23]/70 to-[#081C23]/10" />

          <div className="relative p-8 lg:p-12 text-white">

            <span className="inline-flex items-center gap-2 text-tripora-sand font-bold mb-5">

              <MapPin size={20} />

              وجهتك القادمة

            </span>

            <h3 className="text-4xl md:text-6xl font-extrabold mb-4">

              {destination.flag} {destination.name}

            </h3>

            <p className="text-gray-200 max-w-xl leading-loose mb-8">

              {destination.description}

            </p>

            {/* إحصائيات الرحلة */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">

              <SummaryItem
                icon={CalendarDays}
                label="مدة الرحلة"
                value={`${plan.days} أيام`}
              />

              <SummaryItem
                icon={Users}
                label="عدد المسافرين"
                value={`${plan.travelers} مسافر`}
              />

              <SummaryItem
                icon={Wallet}
                label="التكلفة التقديرية"
                value={formatCurrency(plan.result.total)}
              />

            </div>

          </div>

        </div>

        {/* البرنامج اليومي وملخص الخطة */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* القائمة الزمنية للبرنامج السياحي */}
          <div className="lg:col-span-2">

            <h3 className="text-3xl font-extrabold text-tripora-dark mb-8">

              برنامج رحلتك يومًا بيوم

            </h3>

            <div className="relative">

              {/* الخط الزمني */}
              <div className="absolute right-[27px] top-7 bottom-7 w-0.5 bg-tripora-accent/25" />

              <div className="space-y-6">

                {plan.itinerary.map((day) => (

                  <TimelineDay
                    key={day.day}
                    day={day}
                  />

                ))}

              </div>

            </div>

          </div>

          {/* تفاصيل الخطة */}
          <aside className="bg-tripora-bg border border-tripora-border rounded-3xl p-6 lg:p-8 lg:sticky lg:top-28 shadow-lg">

            <div className="flex items-center gap-3 mb-7">

              <div className="w-12 h-12 rounded-2xl bg-tripora-accent/10 text-tripora-primary flex items-center justify-center">

                <Compass size={25} />

              </div>

              <h3 className="text-2xl font-extrabold text-tripora-dark">

                ملخص خطتك

              </h3>

            </div>

            <div className="space-y-5 mb-7">

              <DetailRow
                label="الوجهة"
                value={destination.name}
              />

              <DetailRow
                label="مدة الرحلة"
                value={`${plan.days} أيام`}
              />

              <DetailRow
                label="عدد المسافرين"
                value={plan.travelers}
              />

              <DetailRow
                label="مستوى الإقامة"
                value={accommodationLabels[plan.accommodation]}
              />

              <DetailRow
                label="ميزانيتك"
                value={formatCurrency(plan.budget)}
              />

            </div>

            {/* الاهتمامات المختارة */}
            <h4 className="font-bold text-tripora-dark mb-3">

              اهتماماتك السياحية

            </h4>

            <div className="flex flex-wrap gap-2 mb-7">

              {plan.interests.map((interest) => (

                <span
                  key={interest}
                  className="px-3 py-2 rounded-full bg-tripora-accent/10 text-tripora-primary text-sm font-bold"
                >

                  {interestLabels[interest]}

                </span>

              ))}

            </div>

            {/* التكلفة الإجمالية */}
            <div className="border-t border-tripora-border pt-6 mb-6">

              <p className="text-tripora-muted mb-2">

                التكلفة الإجمالية التقديرية

              </p>

              <p className="text-4xl font-extrabold text-tripora-primary">

                {formatCurrency(plan.result.total)}

              </p>

            </div>

            {/* حالة الميزانية */}
            <div className="flex items-center gap-2 mb-7">

              {plan.result.isWithinBudget ? (

                <CheckCircle2
                  size={21}
                  className="text-emerald-500 shrink-0"
                />

              ) : (

                <AlertTriangle
                  size={21}
                  className="text-amber-500 shrink-0"
                />

              )}

              <span className="text-sm font-bold text-tripora-dark">

                {plan.result.isWithinBudget
                  ? 'الرحلة ضمن ميزانيتك'
                  : 'تحتاج إلى تعديل الميزانية'}

              </span>

            </div>

            {/* الانتقال إلى حجز الاستشارة */}
            <a
              href="#booking"
              onClick={() => onBookConsultation?.(plan)}
              className="btn-primary flex items-center justify-center gap-3 w-full rounded-xl p-4 font-extrabold"
            >

              ناقش خطتك مع مستشار

              <ArrowUpLeft size={20} />

            </a>

            <p className="text-xs text-tripora-muted leading-loose mt-5">

              هذه خطة سياحية مقترحة، وليست حجزًا مؤكدًا.
              قد تتغير الأنشطة والتكاليف حسب الموسم
              والطقس وموقع الإقامة والتوفر.

            </p>

          </aside>

        </div>

      </div>

    </section>
  )
}

// بطاقة إحصائية داخل صورة الوجهة
function SummaryItem({ icon: Icon, label, value }) {

  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md p-4">

      <Icon
        size={25}
        className="text-tripora-sand shrink-0"
      />

      <div>

        <p className="text-xs text-gray-200 mb-1">
          {label}
        </p>

        <p className="font-extrabold text-xl">
          {value}
        </p>

      </div>

    </div>
  )
}

// مكون مستقل لعرض يوم سياحي
function TimelineDay({ day }) {

  const style =
    activityStyles[day.type] || activityStyles.nature

  const Icon = style.icon

  return (
    <article className="relative flex items-start gap-5 animate-fade-up">

      {/* أيقونة النشاط */}
      <div
        style={{
          backgroundColor: `${style.color}20`,
          color: style.color,
          borderColor: style.color,
        }}
        className="relative z-10 w-14 h-14 rounded-2xl border flex items-center justify-center shrink-0"
      >

        <Icon size={26} />

      </div>

      {/* تفاصيل اليوم */}
      <div className="flex-1 min-w-0 bg-tripora-bg border border-tripora-border rounded-2xl p-6 hover:shadow-lg hover:border-tripora-accent/50 transition-all duration-300">

        <span
          style={{ color: style.color }}
          className="inline-block text-sm font-extrabold mb-3"
        >

          اليوم {day.day}

        </span>

        <h4 className="text-xl md:text-2xl font-extrabold text-tripora-dark mb-3">

          {day.title}

        </h4>

        <p className="text-tripora-muted leading-loose">

          {day.description}

        </p>

      </div>

    </article>
  )
}

// سطر لعرض إحدى تفاصيل الخطة
function DetailRow({ label, value }) {

  return (
    <div className="flex justify-between items-center gap-3 border-b border-tripora-border pb-3">

      <span className="text-tripora-muted text-sm">

        {label}

      </span>

      <span className="text-tripora-dark font-bold text-sm">

        {value}

      </span>

    </div>
  )
}
