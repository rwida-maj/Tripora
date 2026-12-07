
import { useState } from 'react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Destinations from './components/Destinations'
import TripPlanner from './components/TripPlanner'
import Itinerary from './components/Itinerary'
import HowItWorks from './components/HowItWorks'
import Booking from './components/Booking'
import Footer from './components/Footer'

import useTheme from './hooks/useTheme'

import { generateItinerary } from './utils/itineraryGenerator'

export default function App() {

  // إدارة الوضع الليلي والنهاري
  const { isDark, toggleTheme } = useTheme()

  // الخدمة الاستشارية المختارة
  const [selectedService, setSelectedService] =
    useState('')

  // الوجهة السياحية المختارة
  const [selectedDestination, setSelectedDestination] =
    useState('turkey')

  // البرنامج السياحي الناتج
  const [generatedPlan, setGeneratedPlan] =
    useState(null)

  // البرنامج المرفق بطلب الاستشارة
  const [bookingPlan, setBookingPlan] =
    useState(null)

  // إلغاء الخطة القديمة عند تعديل الإعدادات
  function invalidatePlan() {

    setGeneratedPlan(null)
    setBookingPlan(null)

  }

  // تغيير الوجهة السياحية
  function handleSelectDestination(destinationId) {

    if (destinationId !== selectedDestination) {
      invalidatePlan()
    }

    setSelectedDestination(destinationId)

  }

  // اختيار خدمة من بطاقات الخدمات
  function handleSelectService(serviceId) {

    setSelectedService(serviceId)
    setBookingPlan(null)

  }

  // توليد البرنامج السياحي
  function handleGeneratePlan(tripData) {

    const itinerary = generateItinerary(tripData)

    if (itinerary.length !== tripData.days) return

    const completePlan = {
      ...tripData,
      itinerary,
    }

    setGeneratedPlan(completePlan)
    setBookingPlan(null)

    requestAnimationFrame(() => {

      document
        .getElementById('itinerary')
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })

    })
  }

  // إرفاق البرنامج بطلب الاستشارة
  function handleBookConsultation(plan) {

    setSelectedService('itinerary')
    setBookingPlan(plan)

  }

  // إزالة البرنامج المرفق من نموذج الحجز
  function handleRemoveBookingPlan() {

    setBookingPlan(null)

  }

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-tripora-bg text-tripora-dark transition-colors duration-300"
    >

      {/* شريط التنقل */}
      <Navbar
        isDark={isDark}
        toggleTheme={toggleTheme}
      />

      <main>

        {/* الواجهة الرئيسية */}
        <Hero />

        {/* الخدمات الاستشارية */}
        <Services
          onSelectService={handleSelectService}
        />

        {/* الوجهات السياحية */}
        <Destinations
          onSelectDestination={handleSelectDestination}
        />

        {/* مخطط الرحلات */}
        <TripPlanner
          selectedDestination={selectedDestination}
          onSelectDestination={handleSelectDestination}
          onGeneratePlan={handleGeneratePlan}
          onPlanChange={invalidatePlan}
        />

        {/* البرنامج السياحي الناتج */}
        <Itinerary
          plan={generatedPlan}
          onBookConsultation={handleBookConsultation}
        />

        {/* مراحل الاستفادة من الموقع */}
        <HowItWorks />

        {/* نموذج حجز الاستشارات */}
        <Booking
          selectedService={selectedService}
          onSelectService={setSelectedService}
          bookingPlan={bookingPlan}
          onRemovePlan={handleRemoveBookingPlan}
        />

      </main>

      {/* التذييل النهائي للموقع */}
      <Footer />

    </div>
  )
}
