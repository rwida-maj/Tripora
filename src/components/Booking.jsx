
import { useState, useRef } from 'react'

import {
  CalendarCheck,
  Compass,
  Mail,
  Phone,
  User,
  CalendarDays,
  Clock,
  Send,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
  MapPin,
  ClipboardList,
  Sparkles,
  X,
} from 'lucide-react'

import { submitBooking } from '../services/bookingService'
import { destinations } from '../data/destinations'
import { formatCurrency } from '../utils/budgetCalculator'

// الخدمات الاستشارية المتاحة
const services = [
  { id: 'destination', label: 'اختيار الوجهة المثالية' },
  { id: 'planning', label: 'تخطيط الرحلات المخصصة' },
  { id: 'budget', label: 'تخطيط ميزانية السفر' },
  { id: 'family', label: 'السياحة العائلية' },
  { id: 'economy', label: 'السفر الاقتصادي' },
  { id: 'adventure', label: 'المغامرات والطبيعة' },
  { id: 'itinerary', label: 'مناقشة البرنامج السياحي' },
]

// الفترات المتاحة لطلب الاستشارة
const timeOptions = [
  'صباحًا',
  'ظهرًا',
  'مساءً',
]

// الحصول على تاريخ اليوم بالتوقيت المحلي
function getToday() {
  const date = new Date()

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}

// تنسيق موحد لحقول النموذج
const inputClass =
  'w-full bg-tripora-bg border border-tripora-border rounded-xl px-4 py-4 text-tripora-dark outline-none focus:border-tripora-accent focus:ring-2 focus:ring-tripora-accent/20 transition-all'

export default function Booking({
  selectedService,
  onSelectService,
  bookingPlan,
  onRemovePlan,
}) {

  // إدارة حالة إرسال الطلب
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')
  const submittingRef = useRef(false)

  const isSubmitting = status === 'submitting'

  const serviceValue = services.some(
    (service) => service.id === selectedService
  ) ? selectedService : ''

  // الحصول على الدولة المرتبطة بالخطة
  const planDestination = bookingPlan
    ? destinations.find(
        (item) => item.id === bookingPlan.destinationId
      )
    : null

  // إرسال نموذج الاستشارة
  async function handleSubmit(event) {

    event.preventDefault()

    if (submittingRef.current) return

    const form = event.currentTarget
    const formData = new FormData(form)

    const name = String(formData.get('name') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const phone = String(formData.get('phone') || '').trim()
    const date = String(formData.get('date') || '')
    const time = String(formData.get('time') || '')
    const message = String(formData.get('message') || '').trim()

    const phoneDigits = phone.replace(/\D/g, '')

    // التحقق من صحة البيانات
    if (
      name.length < 3 ||
      name.length > 80 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !/^\+?[\d\s()-]+$/.test(phone) ||
      phoneDigits.length < 8 ||
      phoneDigits.length > 15 ||
      !serviceValue ||
      !date ||
      date < getToday() ||
      !timeOptions.includes(time) ||
      message.length > 1000 ||
      !formData.get('consent')
    ) {

      setStatus('error')
      setFeedback('يرجى التحقق من صحة جميع البيانات المطلوبة.')
      return

    }

    // الحماية الأساسية من الطلبات الآلية
    if (formData.get('botcheck')) {
      setStatus('error')
      setFeedback('تعذر إرسال الطلب.')
      return
    }

    // تجهيز تفاصيل الطلب
    const payload = {
      name,
      email,
      phone,

      service: services.find(
        (item) => item.id === serviceValue
      )?.label,

      consultation_date: date,
      preferred_time: time,

      destination:
        planDestination?.name ||
        formData.get('destination') ||
        'غير محددة',

      travel_date:
        formData.get('travelDate') ||
        'غير محدد',

      message: message || 'لا توجد ملاحظات إضافية',

      consent: 'Yes',
    }

    // إرفاق البرنامج السياحي عند وجوده
    if (bookingPlan) {

      payload.trip_plan = [
        `الوجهة: ${planDestination?.name || bookingPlan.destinationId}`,
        `المدة: ${bookingPlan.days} أيام`,
        `المسافرون: ${bookingPlan.travelers}`,
        `مستوى الإقامة: ${bookingPlan.accommodation}`,
        `الاهتمامات: ${bookingPlan.interests.join(', ')}`,
        `الميزانية: ${formatCurrency(bookingPlan.budget)}`,
        `التكلفة: ${formatCurrency(bookingPlan.result.total)}`,
        '',
        'البرنامج السياحي:',
        ...bookingPlan.itinerary.map(
          (day) =>
            `اليوم ${day.day}: ${day.title} - ${day.description}`
        ),
      ].join('\n')

    }

    // بدء عملية الإرسال
    submittingRef.current = true
    setStatus('submitting')
    setFeedback('')

    try {

      await submitBooking(payload)

      setStatus('success')

      setFeedback(
        'تم إرسال طلب استشارتك بنجاح. سنتواصل معك لتنسيق الموعد المناسب.'
      )

      form.reset()
      onSelectService('')
      onRemovePlan?.()

    } catch (error) {

      setStatus('error')

      setFeedback(
        error.message || 'تعذر إرسال الطلب. حاول مرة أخرى.'
      )

    } finally {

      submittingRef.current = false

    }
  }

  return (
    <section
      id="booking"
      className="relative py-20 lg:py-28 bg-tripora-white border-y border-tripora-border scroll-mt-24"
    >

      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* عنوان القسم */}
        <div className="text-center max-w-3xl mx-auto mb-14">

          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-tripora-accent/10 border border-tripora-accent/30 text-tripora-primary font-bold mb-5">

            <CalendarCheck size={19} />

            خطوتك الأولى نحو المغامرة

          </span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-tripora-dark leading-tight mb-5">

            دعنا نخطط

            <span className="text-tripora-primary">
              {' '}لرحلتك القادمة.
            </span>

          </h2>

          <p className="text-tripora-muted text-lg leading-loose">

            أخبرنا عن تطلعاتك، وساعدنا في تصميم
            تجربة سياحية تناسب اهتماماتك وميزانيتك.

          </p>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-7 items-stretch">

          {/* البطاقة السياحية الجانبية */}
          <aside className="relative lg:col-span-2 min-h-[500px] rounded-[32px] overflow-hidden bg-[#102D36] shadow-xl">

            <img
              src="/images/hero/indonesia.jpg"
              alt="الطبيعة الخضراء في إندونيسيا"
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#081C23] via-[#081C23]/80 to-[#081C23]/15" />

            <div className="relative h-full flex flex-col justify-between p-8 lg:p-10 text-white">

              <div className="flex items-center gap-3">

                <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 backdrop-blur-md flex items-center justify-center">

                  <Compass
                    size={30}
                    className="text-[#5EEAD4]"
                  />

                </div>

                <div>

                  <h3 className="text-2xl font-extrabold">
                    Tripora
                  </h3>

                  <p className="text-sm text-gray-200">
                    اكتشف العالم بطريقتك
                  </p>

                </div>

              </div>

              <div className="mt-24">

                <span className="text-[#E9B872] font-bold">

                  رحلتك تستحق الأفضل

                </span>

                <h3 className="text-4xl font-extrabold leading-snug mt-4 mb-5">

                  كل مغامرة عظيمة تبدأ بخطوة.

                </h3>

                <p className="text-gray-200 leading-loose mb-8">

                  سواء كنت تبحث عن الطبيعة أو المغامرة
                  أو الاسترخاء، ابدأ بتخطيط رحلتك
                  بطريقة تناسبك.

                </p>

                <div className="space-y-4">

                  {[
                    'استشارات حسب احتياجاتك',
                    'تخطيط يناسب ميزانيتك',
                    'برامج سياحية مخصصة',
                    'اهتمام بتفاصيل رحلتك',
                  ].map((item) => (

                    <div
                      key={item}
                      className="flex items-center gap-3"
                    >

                      <CheckCircle2
                        size={21}
                        className="text-[#5EEAD4] shrink-0"
                      />

                      <span className="font-bold">
                        {item}
                      </span>

                    </div>

                  ))}

                </div>

                <div className="mt-10 p-4 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md flex items-center gap-3">

                  <ShieldCheck
                    size={30}
                    className="text-[#5EEAD4] shrink-0"
                  />

                  <p className="text-sm leading-relaxed">

                    تُستخدم بياناتك للتواصل معك
                    بشأن طلب الاستشارة.

                  </p>

                </div>

              </div>

            </div>

          </aside>

          {/* نموذج حجز الاستشارة */}
          <div className="lg:col-span-3 bg-tripora-bg border border-tripora-border rounded-[32px] p-6 md:p-9 shadow-xl">

            <div className="flex items-center gap-4 mb-8">

              <div className="w-14 h-14 rounded-2xl bg-tripora-accent/10 text-tripora-primary flex items-center justify-center">

                <CalendarCheck size={29} />

              </div>

              <div>

                <h3 className="text-2xl font-extrabold text-tripora-dark">

                  احجز استشارتك السياحية

                </h3>

                <p className="text-sm text-tripora-muted mt-1">

                  املأ البيانات التالية لإرسال طلبك.

                </p>

              </div>

            </div>

            {/* عرض الخطة المرفقة */}
            {bookingPlan && (

              <div className="mb-7 rounded-2xl border border-tripora-accent/40 bg-tripora-accent/10 p-5">

                <div className="flex items-center justify-between gap-3 mb-4">

                  <div className="flex items-center gap-2 text-tripora-primary font-extrabold">

                    <ClipboardList size={22} />

                    البرنامج السياحي المرفق

                  </div>

                  <button
                    type="button"
                    aria-label="إزالة البرنامج السياحي"
                    onClick={onRemovePlan}
                    disabled={isSubmitting}
                    className="text-tripora-muted hover:text-red-500"
                  >

                    <X size={20} />

                  </button>

                </div>

                <p className="text-tripora-dark font-bold mb-2">

                  {planDestination?.name} —
                  {' '}{bookingPlan.days} أيام

                </p>

                <p className="text-sm text-tripora-muted">

                  عدد المسافرين: {bookingPlan.travelers}

                </p>

                <p className="text-tripora-primary font-extrabold mt-3">

                  {formatCurrency(bookingPlan.result.total)}

                </p>

              </div>

            )}

            <form onSubmit={handleSubmit}>

              <fieldset
                disabled={isSubmitting}
                className="space-y-6 disabled:opacity-70"
              >

                {/* الاسم الكامل */}
                <FormField
                  icon={User}
                  label="الاسم الكامل"
                  id="booking-name"
                  required
                >

                  <input
                    id="booking-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    minLength={3}
                    maxLength={80}
                    required
                    placeholder="أدخل اسمك الكامل"
                    className={inputClass}
                  />

                </FormField>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                  {/* البريد الإلكتروني */}
                  <FormField
                    icon={Mail}
                    label="البريد الإلكتروني"
                    id="booking-email"
                    required
                  >

                    <input
                      id="booking-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      dir="ltr"
                      required
                      placeholder="example@email.com"
                      className={inputClass}
                    />

                  </FormField>

                  {/* رقم الهاتف */}
                  <FormField
                    icon={Phone}
                    label="رقم الهاتف"
                    id="booking-phone"
                    required
                  >

                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      dir="ltr"
                      required
                      placeholder="+967"
                      className={inputClass}
                    />

                  </FormField>

                </div>

                {/* اختيار نوع الخدمة */}
                <FormField
                  icon={Compass}
                  label="نوع الاستشارة"
                  id="booking-service"
                  required
                >

                  <select
                    id="booking-service"
                    name="service"
                    value={serviceValue}
                    onChange={(event) =>
                      onSelectService(event.target.value)
                    }
                    required
                    className={inputClass}
                  >

                    <option value="">
                      اختر نوع الاستشارة
                    </option>

                    {services.map((service) => (

                      <option
                        key={service.id}
                        value={service.id}
                      >

                        {service.label}

                      </option>

                    ))}

                  </select>

                </FormField>

                {/* تاريخ وفترة الاستشارة */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                  <FormField
                    icon={CalendarDays}
                    label="تاريخ الاستشارة المفضل"
                    id="booking-date"
                    required
                  >

                    <input
                      id="booking-date"
                      name="date"
                      type="date"
                      min={getToday()}
                      required
                      className={inputClass}
                    />

                  </FormField>

                  <FormField
                    icon={Clock}
                    label="الفترة المفضلة"
                    id="booking-time"
                    required
                  >

                    <select
                      id="booking-time"
                      name="time"
                      required
                      defaultValue=""
                      className={inputClass}
                    >

                      <option value="">
                        اختر الفترة
                      </option>

                      {timeOptions.map((time) => (

                        <option key={time} value={time}>
                          {time}
                        </option>

                      ))}

                    </select>

                  </FormField>

                </div>

                {/* تفاصيل الرحلة الاختيارية */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                  <FormField
                    icon={MapPin}
                    label="الوجهة السياحية"
                    id="booking-destination"
                  >

                    <select
                      key={planDestination?.id || 'manual'}
                      id="booking-destination"
                      name="destination"
                      defaultValue={planDestination?.name || ''}
                      disabled={Boolean(planDestination)}
                      className={inputClass}
                    >

                      <option value="">
                        لم أحدد الوجهة بعد
                      </option>

                      {destinations.map((destination) => (

                        <option
                          key={destination.id}
                          value={destination.name}
                        >

                          {destination.name}

                        </option>

                      ))}

                    </select>

                  </FormField>

                  <FormField
                    icon={CalendarDays}
                    label="تاريخ السفر المتوقع"
                    id="booking-travel-date"
                  >

                    <input
                      id="booking-travel-date"
                      name="travelDate"
                      type="date"
                      min={getToday()}
                      className={inputClass}
                    />

                  </FormField>

                </div>

                {/* الملاحظات الإضافية */}
                <FormField
                  icon={Sparkles}
                  label="أخبرنا عن رحلتك"
                  id="booking-message"
                >

                  <textarea
                    id="booking-message"
                    name="message"
                    rows={4}
                    maxLength={1000}
                    placeholder="ما الذي تتمنى تجربته في رحلتك القادمة؟"
                    className={`${inputClass} resize-y`}
                  />

                  <p className="text-xs text-tripora-muted mt-2">

                    الحد الأقصى 1000 حرف.

                  </p>

                </FormField>

                {/* حقل مخفي لمكافحة الطلبات الآلية */}
                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  hidden
                />

                {/* الموافقة على استخدام البيانات */}
                <label className="flex items-start gap-3 cursor-pointer">

                  <input
                    type="checkbox"
                    name="consent"
                    required
                    className="w-5 h-5 mt-1 accent-[#0F766E] shrink-0"
                  />

                  <span className="text-sm text-tripora-muted leading-loose">

                    أوافق على إرسال بياناتي عبر خدمة
                    Web3Forms واستخدامها للتواصل معي
                    بشأن طلب الاستشارة.

                  </span>

                </label>

                {/* زر إرسال الطلب */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full flex items-center justify-center gap-3 rounded-xl py-5 font-extrabold text-lg disabled:opacity-60 disabled:cursor-not-allowed"
                >

                  {isSubmitting ? (

                    <>

                      <LoaderCircle
                        size={23}
                        className="animate-spin"
                      />

                      جارٍ إرسال طلبك...

                    </>

                  ) : (

                    <>

                      <Send size={22} />

                      إرسال طلب الاستشارة

                    </>

                  )}

                </button>

              </fieldset>

              {/* رسالة نجاح أو فشل الإرسال */}
              {feedback && (

                <div
                  role={status === 'error' ? 'alert' : 'status'}
                  className={`mt-5 rounded-2xl border p-5 flex items-start gap-3 ${
                    status === 'success'
                      ? 'bg-emerald-500/10 border-emerald-500/30'
                      : 'bg-red-500/10 border-red-500/30'
                  }`}
                >

                  {status === 'success' ? (

                    <CheckCircle2
                      size={25}
                      className="text-emerald-500 shrink-0"
                    />

                  ) : (

                    <AlertCircle
                      size={25}
                      className="text-red-500 shrink-0"
                    />

                  )}

                  <p className="text-tripora-dark font-bold leading-loose">

                    {feedback}

                  </p>

                </div>

              )}

              <p className="text-center text-xs text-tripora-muted mt-5 leading-loose">

                إرسال الطلب لا يعني تأكيد الموعد.
                يتم تنسيق الموعد بعد التواصل معك.

              </p>

            </form>

          </div>

        </div>

      </div>

    </section>
  )
}

// مكون موحد لعرض عنوان الحقول وأيقوناتها
function FormField({
  icon: Icon,
  label,
  id,
  required,
  children,
}) {

  return (
    <div>

      <label
        htmlFor={id}
        className="flex items-center gap-2 text-sm font-bold text-tripora-dark mb-3"
      >

        <Icon
          size={19}
          className="text-tripora-primary"
        />

        {label}

        {required && (

          <span className="text-red-500">*</span>

        )}

      </label>

      {children}

    </div>
  )
}
