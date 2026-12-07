
import { useState } from 'react'

import {
  Compass,
  MapPin,
  CalendarDays,
  Users,
  Wallet,
  Hotel,
  Mountain,
  Waves,
  Landmark,
  ShoppingBag,
  Palmtree,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  Sparkles,
  Calculator,
  Plane,
} from 'lucide-react'

import { destinations } from '../data/destinations'

import {
  calculateTripBudget,
  formatCurrency,
} from '../utils/budgetCalculator'

// مستويات الإقامة المتاحة
const accommodationOptions = [
  {
    id: 'economy',
    label: 'اقتصادي',
    description: 'راحة بتكلفة أقل',
    stars: '★',
  },
  {
    id: 'standard',
    label: 'متوسط',
    description: 'توازن بين الراحة والسعر',
    stars: '★★★',
  },
  {
    id: 'luxury',
    label: 'فاخر',
    description: 'تجربة استثنائية',
    stars: '★★★★★',
  },
]

// الاهتمامات السياحية
const interestOptions = [
  { id: 'nature', label: 'الطبيعة', icon: Mountain },
  { id: 'adventure', label: 'المغامرات', icon: Compass },
  { id: 'relaxation', label: 'الاسترخاء', icon: Palmtree },
  { id: 'culture', label: 'الثقافة', icon: Landmark },
  { id: 'shopping', label: 'التسوق', icon: ShoppingBag },
  { id: 'beach', label: 'الشواطئ', icon: Waves },
]

// المكون الرئيسي لمخطط الرحلات
export default function TripPlanner({
  selectedDestination,
  onSelectDestination,
  onGeneratePlan,
  onPlanChange,
}) {

  // إعدادات الرحلة
  const [days, setDays] = useState(5)
  const [travelers, setTravelers] = useState(2)
  const [budget, setBudget] = useState('1000')

  const [accommodation, setAccommodation] =
    useState('standard')

  const [interests, setInterests] =
    useState(['nature'])

  // الحصول على بيانات الدولة المختارة
  const destination =
    destinations.find(
      (item) => item.id === selectedDestination
    ) || destinations[0]

  // حساب التكاليف مباشرة عند تغيير المدخلات
  const result = calculateTripBudget({
    destination,
    days,
    travelers,
    budget: Number(budget),
    accommodation,
  })

  // تعديل مدة الرحلة وإلغاء الخطة القديمة
  function handleDaysChange(value) {
    setDays(value)
    onPlanChange?.()
  }

  // تعديل عدد المسافرين وإلغاء الخطة القديمة
  function handleTravelersChange(value) {
    setTravelers(value)
    onPlanChange?.()
  }

  // تعديل الميزانية وإلغاء الخطة القديمة
  function handleBudgetChange(event) {
    setBudget(event.target.value)
    onPlanChange?.()
  }

  // تعديل مستوى الإقامة
  function handleAccommodationChange(value) {

    if (accommodation !== value) {
      setAccommodation(value)
      onPlanChange?.()
    }

  }

  // إضافة أو إزالة اهتمام سياحي
  function toggleInterest(interest) {

    setInterests((previous) =>
      previous.includes(interest)
        ? previous.filter((item) => item !== interest)
        : [...previous, interest]
    )

    onPlanChange?.()
  }

  // إرسال بيانات الرحلة لتوليد البرنامج السياحي
  function handleGeneratePlan() {

    if (!result || interests.length === 0) return

    onGeneratePlan?.({
      destinationId: destination.id,
      days,
      travelers,
      budget: Number(budget),
      accommodation,
      interests: [...interests],
      result,
    })

  }

  return (
    <section
      id="planner"
      className="relative py-20 lg:py-28 bg-tripora-bg overflow-hidden scroll-mt-24"
    >

      {/* الإضاءة الزخرفية */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-tripora-accent/10 blur-[120px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">

        {/* عنوان القسم */}
        <div className="text-center max-w-3xl mx-auto mb-14">

          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-tripora-accent/10 border border-tripora-accent/30 text-tripora-primary font-bold mb-5">

            <Compass size={18} />

            مخطط الرحلات التفاعلي

          </span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-tripora-dark leading-tight mb-5">

            صمم رحلتك

            <span className="text-tripora-primary">
              {' '}بطريقتك.
            </span>

          </h2>

          <p className="text-tripora-muted text-lg leading-loose">

            اختر وجهتك وميزانيتك واهتماماتك،
            ودعنا نساعدك في رسم تفاصيل
            مغامرتك القادمة.

          </p>

        </div>

        {/* توزيع إعدادات الرحلة والنتائج */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-start">

          {/* إعدادات الرحلة */}
          <div className="bg-tripora-white border border-tripora-border rounded-3xl p-6 lg:p-8 shadow-xl">

            <div className="flex items-center gap-3 mb-8">

              <div className="w-12 h-12 rounded-2xl bg-tripora-accent/10 text-tripora-primary flex items-center justify-center">

                <Compass size={25} />

              </div>

              <div>

                <h3 className="text-2xl font-extrabold text-tripora-dark">
                  تفاصيل رحلتك
                </h3>

                <p className="text-sm text-tripora-muted">
                  خصص رحلتك وفق تفضيلاتك
                </p>

              </div>

            </div>

            {/* اختيار الدولة */}
            <label
              htmlFor="trip-destination"
              className="flex items-center gap-2 font-bold text-tripora-dark mb-3"
            >

              <MapPin
                size={20}
                className="text-tripora-primary"
              />

              الوجهة السياحية

            </label>

            <select
              id="trip-destination"
              value={destination.id}
              onChange={(event) =>
                onSelectDestination(event.target.value)
              }
              className="w-full bg-tripora-bg border border-tripora-border rounded-xl p-4 text-tripora-dark font-bold mb-7"
            >

              {destinations.map((item) => (

                <option
                  key={item.id}
                  value={item.id}
                >
                  {item.flag} {item.name}
                </option>

              ))}

            </select>

            {/* مدة الرحلة */}
            <RangeField
              id="trip-days"
              icon={CalendarDays}
              label="مدة الرحلة"
              value={days}
              min={3}
              max={15}
              unit="أيام"
              onChange={handleDaysChange}
            />

            {/* عدد المسافرين */}
            <RangeField
              id="trip-travelers"
              icon={Users}
              label="عدد المسافرين"
              value={travelers}
              min={1}
              max={10}
              unit="مسافر"
              onChange={handleTravelersChange}
            />

            {/* الميزانية الإجمالية */}
            <label
              htmlFor="trip-budget"
              className="flex items-center gap-2 font-bold text-tripora-dark mb-3"
            >

              <Wallet
                size={20}
                className="text-tripora-primary"
              />

              الميزانية الإجمالية

            </label>

            <div className="relative mb-2">

              <input
                id="trip-budget"
                type="number"
                min="100"
                max="100000"
                value={budget}
                onChange={handleBudgetChange}
                aria-invalid={!result}
                className="w-full bg-tripora-bg border border-tripora-border rounded-xl p-4 pl-16 text-tripora-dark font-bold"
              />

              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-tripora-primary font-extrabold">

                USD

              </span>

            </div>

            <p className="text-xs text-tripora-muted mb-7">

              أدخل ميزانية بين 100 و100,000 دولار.

            </p>

            {/* مستوى الإقامة */}
            <fieldset className="mb-8">

              <legend className="flex items-center gap-2 font-bold text-tripora-dark mb-4">

                <Hotel
                  size={20}
                  className="text-tripora-primary"
                />

                مستوى الإقامة

              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                {accommodationOptions.map((option) => (

                  <button
                    key={option.id}
                    type="button"
                    onClick={() =>
                      handleAccommodationChange(option.id)
                    }
                    aria-pressed={accommodation === option.id}
                    className={`p-4 rounded-2xl border text-center transition-all ${
                      accommodation === option.id
                        ? 'border-tripora-accent bg-tripora-accent/10 ring-1 ring-tripora-accent'
                        : 'border-tripora-border bg-tripora-bg hover:border-tripora-accent'
                    }`}
                  >

                    <span className="block text-[#D9A441] text-sm mb-2">

                      {option.stars}

                    </span>

                    <span className="block font-extrabold text-tripora-dark mb-1">

                      {option.label}

                    </span>

                    <span className="block text-xs text-tripora-muted">

                      {option.description}

                    </span>

                  </button>

                ))}

              </div>

            </fieldset>

            {/* الاهتمامات السياحية */}
            <fieldset className="mb-8">

              <legend className="flex items-center gap-2 font-bold text-tripora-dark mb-4">

                <Sparkles
                  size={20}
                  className="text-tripora-primary"
                />

                ما الذي تحب اكتشافه؟

              </legend>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

                {interestOptions.map((interest) => {

                  const Icon = interest.icon

                  const isSelected =
                    interests.includes(interest.id)

                  return (
                    <button
                      key={interest.id}
                      type="button"
                      onClick={() =>
                        toggleInterest(interest.id)
                      }
                      aria-pressed={isSelected}
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl border font-bold text-sm transition-all ${
                        isSelected
                          ? 'bg-[#0F766E] text-white border-[#0F766E]'
                          : 'bg-tripora-bg border-tripora-border text-tripora-dark hover:border-tripora-accent'
                      }`}
                    >

                      <Icon size={23} />

                      {interest.label}

                    </button>
                  )

                })}

              </div>

            </fieldset>

            {/* التحقق من اختيار الاهتمامات */}
            {interests.length === 0 && (

              <p className="text-sm text-tripora-muted mb-4">

                اختر اهتمامًا سياحيًا واحدًا على الأقل.

              </p>

            )}

            {/* زر توليد البرنامج السياحي */}
            <button
              type="button"
              disabled={!result || interests.length === 0}
              onClick={handleGeneratePlan}
              className="btn-primary w-full flex items-center justify-center gap-3 p-4 rounded-xl font-extrabold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >

              <Sparkles size={22} />

              أنشئ خطتي السياحية

              <ArrowLeft size={21} />

            </button>

          </div>

          {/* نتائج حساب الميزانية */}
          <div className="space-y-6 lg:sticky lg:top-24">

            {/* صورة الوجهة المختارة */}
            <div
              key={destination.id}
              className="relative h-56 rounded-3xl overflow-hidden bg-[#102D36] animate-fade-up"
            >

              <img
                src={destination.image}
                alt={`مناظر سياحية في ${destination.name}`}
                onError={(event) => {
                  event.currentTarget.style.display = 'none'
                }}
                className="absolute inset-0 w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#081C23] via-[#081C23]/20 to-transparent" />

              <div className="absolute bottom-6 right-6 text-white">

                <p className="text-tripora-sand font-bold mb-2">

                  وجهتك القادمة

                </p>

                <h3 className="text-4xl font-extrabold mb-3">

                  {destination.flag} {destination.name}

                </h3>

                <div className="flex flex-wrap items-center gap-4 text-sm">

                  <span className="flex items-center gap-2">

                    <CalendarDays size={17} />

                    {days} أيام

                  </span>

                  <span className="flex items-center gap-2">

                    <Users size={17} />

                    {travelers} مسافر

                  </span>

                </div>

              </div>

            </div>

            {/* عرض النتائج أو رسالة الخطأ */}
            {result ? (

              <BudgetResult
                result={result}
                budget={Number(budget)}
              />

            ) : (

              <div className="bg-tripora-white border border-tripora-border rounded-3xl p-8 text-center">

                <AlertTriangle
                  size={40}
                  className="mx-auto text-amber-500 mb-4"
                />

                <h3 className="text-xl font-bold text-tripora-dark mb-3">

                  تحقق من الميزانية

                </h3>

                <p className="text-tripora-muted">

                  أدخل ميزانية صحيحة بين 100 و100,000 دولار
                  لعرض حسابات الرحلة.

                </p>

              </div>

            )}

          </div>

        </div>

      </div>

    </section>
  )
}

// مكون مستقل لشريط اختيار القيم
function RangeField({
  id,
  icon: Icon,
  label,
  value,
  min,
  max,
  unit,
  onChange,
}) {

  return (
    <div className="mb-7">

      <div className="flex items-center justify-between mb-4">

        <label
          htmlFor={id}
          className="flex items-center gap-2 font-bold text-tripora-dark"
        >

          <Icon
            size={20}
            className="text-tripora-primary"
          />

          {label}

        </label>

        <span className="bg-tripora-accent/10 text-tripora-primary rounded-lg px-4 py-2 font-extrabold">

          {value} {unit}

        </span>

      </div>

      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step="1"
        value={value}
        onChange={(event) =>
          onChange(Number(event.target.value))
        }
        className="w-full accent-[#0F766E] cursor-pointer"
      />

      <div className="flex justify-between text-xs text-tripora-muted mt-2">

        <span>{min}</span>

        <span>{max}</span>

      </div>

    </div>
  )
}

// مكون مستقل لعرض نتائج الميزانية
function BudgetResult({ result, budget }) {

  return (
    <div className="bg-tripora-white border border-tripora-border rounded-3xl p-6 lg:p-8 shadow-xl">

      <div className="flex items-center gap-2 text-tripora-muted font-bold mb-3">

        <Calculator
          size={20}
          className="text-tripora-primary"
        />

        التكلفة الإجمالية التقديرية

      </div>

      <h3
        dir="ltr"
        className="text-4xl lg:text-5xl font-extrabold text-tripora-primary text-right mb-7"
      >

        {formatCurrency(result.total)}

      </h3>

      {/* الرسم البياني وتوزيع التكاليف */}
      <BudgetChart result={result} />

      {/* تكلفة الفرد */}
      <div className="grid grid-cols-2 gap-3 mt-7 mb-7">

        <div className="bg-tripora-bg border border-tripora-border rounded-xl p-4">

          <p className="text-xs text-tripora-muted mb-2">

            التكلفة لكل مسافر

          </p>

          <p className="font-extrabold text-xl text-tripora-dark">

            {formatCurrency(result.costPerTraveler)}

          </p>

        </div>

        <div className="bg-tripora-bg border border-tripora-border rounded-xl p-4">

          <p className="text-xs text-tripora-muted mb-2">

            التكلفة اليومية للفرد

          </p>

          <p className="font-extrabold text-xl text-tripora-dark">

            {formatCurrency(result.dailyCostPerTraveler)}

          </p>

        </div>

      </div>

      {/* مقارنة التكلفة بالميزانية */}
      <div className={`rounded-2xl border p-5 ${
        result.isWithinBudget
          ? 'bg-emerald-500/10 border-emerald-500/30'
          : 'bg-amber-500/10 border-amber-500/30'
      }`}>

        <div className="flex items-center gap-2 mb-3">

          {result.isWithinBudget ? (

            <CheckCircle2
              size={23}
              className="text-emerald-500"
            />

          ) : (

            <AlertTriangle
              size={23}
              className="text-amber-500"
            />

          )}

          <h4 className="font-extrabold text-tripora-dark">

            {result.isWithinBudget
              ? 'رحلتك ضمن الميزانية!'
              : 'رحلتك تتجاوز الميزانية'}

          </h4>

        </div>

        <div className="flex justify-between gap-3 text-sm text-tripora-muted mb-3">

          <span>

            ميزانيتك: {formatCurrency(budget)}

          </span>

          <span>

            {result.budgetUsage}%

          </span>

        </div>

        {/* شريط استهلاك الميزانية */}
        <div className="h-3 bg-tripora-border rounded-full overflow-hidden">

          <div
            style={{
              width: `${Math.min(result.budgetUsage, 100)}%`,
            }}
            className={`h-full rounded-full transition-all duration-500 ${
              result.isWithinBudget
                ? 'bg-emerald-500'
                : 'bg-amber-500'
            }`}
          />

        </div>

        <p className="text-sm font-bold text-tripora-dark mt-4">

          {result.isWithinBudget
            ? 'الميزانية المتبقية: '
            : 'المبلغ الإضافي المطلوب: '}

          {formatCurrency(
            Math.abs(result.remainingBudget)
          )}

        </p>

      </div>

      {/* تنبيه بشأن الأسعار */}
      <div className="flex items-start gap-3 mt-6 text-xs text-tripora-muted leading-loose">

        <Plane
          size={20}
          className="shrink-0 text-tripora-primary"
        />

        <p>

          جميع التكاليف تقديرية لأغراض التخطيط،
          ولا تشمل تذاكر الطيران أو التأشيرات،
          وقد تختلف عن الأسعار الفعلية.

        </p>

      </div>

    </div>
  )
}

// الرسم البياني الدائري دون مكتبات خارجية
function BudgetChart({ result }) {

  let start = 0

  // حساب الزوايا بناءً على التكاليف الفعلية
  const segments = result.breakdown.map((item) => {

    const percentage =
      (item.amount / result.total) * 100

    const end = start + percentage

    const segment =
      `${item.color} ${start}% ${end}%`

    start = end

    return segment

  })

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">

      {/* الرسم الدائري */}
      <div
        role="img"
        aria-label="رسم بياني لتوزيع تكاليف الرحلة"
        style={{
          background: `conic-gradient(${segments.join(', ')})`,
        }}
        className="relative w-44 h-44 mx-auto rounded-full flex items-center justify-center"
      >

        <div className="w-32 h-32 bg-tripora-white rounded-full flex flex-col items-center justify-center">

          <span className="text-xs text-tripora-muted">

            إجمالي الرحلة

          </span>

          <span className="text-lg font-extrabold text-tripora-dark">

            {formatCurrency(result.total)}

          </span>

        </div>

      </div>

      {/* تفاصيل الرسم البياني */}
      <div className="space-y-4">

        {result.breakdown.map((item) => (

          <div
            key={item.id}
            className="flex items-center justify-between gap-3"
          >

            <div className="flex items-center gap-2">

              <span
                style={{
                  backgroundColor: item.color,
                }}
                className="w-3 h-3 rounded-full shrink-0"
              />

              <span className="text-sm text-tripora-muted">

                {item.label}

              </span>

            </div>

            <span className="text-sm font-extrabold text-tripora-dark">

              {formatCurrency(item.amount)}

            </span>

          </div>

        ))}

      </div>

    </div>
  )
}
