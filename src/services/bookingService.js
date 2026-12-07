
// رابط خدمة إرسال طلبات الاستشارات
const API_URL = 'https://api.web3forms.com/submit'

// قراءة مفتاح الربط من ملف إعدادات البيئة
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

// دالة إرسال طلب الاستشارة إلى البريد الإلكتروني
export async function submitBooking(bookingData) {

  // التحقق من وجود مفتاح الربط
  if (!ACCESS_KEY) {
    throw new Error(
      'خدمة الحجز غير مهيأة حاليًا.'
    )
  }

  // الحماية الأساسية من الطلبات الآلية
  if (bookingData.botcheck) {
    throw new Error('تعذر إرسال الطلب.')
  }

  // تحديد مهلة الاتصال بـ 15 ثانية
  const controller = new AbortController()

  const timeout = setTimeout(() => {
    controller.abort()
  }, 15000)

  try {

    // تجهيز البيانات المرسلة إلى البريد
    const payload = {
      ...bookingData,
      access_key: ACCESS_KEY,
      subject: 'Tripora - طلب استشارة سياحية جديد',
      from_name: 'Tripora Website',
    }

    // إرسال الطلب إلى Web3Forms
    const response = await fetch(API_URL, {
      method: 'POST',

      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },

      body: JSON.stringify(payload),

      signal: controller.signal,
    })

    // قراءة نتيجة الإرسال
    const result = await response.json()

    // التأكد من نجاح العملية فعليًا
    if (!response.ok || result.success !== true) {
      throw new Error(
        'تعذر إرسال طلب الاستشارة. يرجى المحاولة مجددًا.'
      )
    }

    return {
      success: true,
      message: 'تم إرسال طلب الاستشارة بنجاح.',
    }

  } catch (error) {

    // معالجة انتهاء مهلة الاتصال
    if (error.name === 'AbortError') {
      throw new Error(
        'انتهت مهلة الاتصال ولم نتأكد من وصول الطلب. تحقق قبل إعادة الإرسال.'
      )
    }

    // معالجة أخطاء الاتصال
    if (error instanceof TypeError) {
      throw new Error(
        'تعذر الاتصال بالخدمة. تحقق من اتصال الإنترنت.'
      )
    }

    throw error

  } finally {

    // إيقاف مؤقت الاتصال
    clearTimeout(timeout)

  }
}
