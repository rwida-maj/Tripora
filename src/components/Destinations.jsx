
import { useState } from 'react'
import {
  Globe2,
  MapPin,
  Mountain,
  Compass,
  Waves,
  Palmtree,
  Landmark,
  ShoppingBag,
  Wallet,
  ArrowUpLeft,
  Search,
  SlidersHorizontal,
} from 'lucide-react'

import {
  destinations,
  interestLabels,
} from '../data/destinations'

// خيارات تصفية الوجهات
const filters = [
  { id: 'all', label: 'جميع الوجهات', icon: Globe2 },
  { id: 'nature', label: 'الطبيعة', icon: Mountain },
  { id: 'adventure', label: 'المغامرات', icon: Compass },
  { id: 'relaxation', label: 'الاسترخاء', icon: Palmtree },
  { id: 'culture', label: 'الثقافة', icon: Landmark },
  { id: 'shopping', label: 'التسوق', icon: ShoppingBag },
  { id: 'beach', label: 'الشواطئ', icon: Waves },
  { id: 'economy', label: 'اقتصادية', icon: Wallet },
]

export default function Destinations({
  onSelectDestination,
}) {

  // حالة التصفية والبحث والترتيب
  const [activeFilter, setActiveFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('default')

  // تصفية الوجهات حسب الاهتمام والبحث
  const filteredDestinations = destinations.filter(
    (destination) => {

      const matchesFilter =
        activeFilter === 'all' ||
        (
          activeFilter === 'economy'
            ? destination.dailyCost <= 65
            : destination.interests.includes(activeFilter)
        )

      const searchText = search.trim().toLowerCase()

      const matchesSearch =
        destination.name.includes(searchText) ||
        destination.englishName.toLowerCase().includes(searchText) ||
        destination.location.includes(searchText)

      return matchesFilter && matchesSearch
    }
  )

  // ترتيب الوجهات حسب التكلفة
  const sortedDestinations = [...filteredDestinations].sort(
    (a, b) => {
      if (sortBy === 'low') {
        return a.dailyCost - b.dailyCost
      }

      if (sortBy === 'high') {
        return b.dailyCost - a.dailyCost
      }

      return 0
    }
  )

  return (
    <section
      id="destinations"
      className="py-20 lg:py-28 bg-tripora-white border-y border-tripora-border"
    >

      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* عنوان القسم */}
        <div className="text-center max-w-3xl mx-auto mb-12">

          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-tripora-accent/10 border border-tripora-accent/30 text-tripora-primary font-bold mb-5">

            <Globe2 size={18} />

            العالم بين يديك

          </span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-tripora-dark leading-tight mb-5">

            اكتشف وجهتك

            <span className="text-tripora-primary">
              {' '}القادمة.
            </span>

          </h2>

          <p className="text-tripora-muted text-lg leading-loose">

            من قمم الجبال إلى الشواطئ الاستوائية،
            اختر المكان الذي يشبه أحلامك
            ويناسب ميزانيتك.

          </p>

        </div>

        {/* أزرار التصفية */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">

          {filters.map((filter) => {

            const Icon = filter.icon

            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                aria-pressed={activeFilter === filter.id}
                className={`flex items-center gap-2 px-5 py-3 rounded-full border font-bold text-sm transition-all duration-300 ${
                  activeFilter === filter.id
                    ? 'bg-[#0F766E] text-white border-[#0F766E] shadow-lg'
                    : 'bg-tripora-bg text-tripora-dark border-tripora-border hover:border-tripora-accent hover:text-tripora-primary'
                }`}
              >

                <Icon size={17} />

                {filter.label}

              </button>
            )
          })}

        </div>

        {/* البحث والترتيب */}
        <div className="flex flex-col md:flex-row gap-4 justify-between mb-7">

          <div className="relative w-full md:max-w-md">

            <Search
              size={21}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-tripora-muted"
            />

            <input
              type="search"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="ابحث عن وجهتك المفضلة..."
              aria-label="البحث عن وجهة سياحية"
              className="w-full bg-tripora-bg border border-tripora-border rounded-xl py-4 pr-12 pl-4 text-tripora-dark placeholder:text-tripora-muted"
            />

          </div>

          <div className="flex items-center gap-3 bg-tripora-bg border border-tripora-border rounded-xl px-4 py-3">

            <SlidersHorizontal
              size={20}
              className="text-tripora-primary"
            />

            <select
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value)
              }
              aria-label="ترتيب الوجهات"
              className="bg-tripora-bg text-tripora-dark font-bold outline-none w-full"
            >

              <option value="default">
                الترتيب الافتراضي
              </option>

              <option value="low">
                السعر: الأقل أولًا
              </option>

              <option value="high">
                السعر: الأعلى أولًا
              </option>

            </select>

          </div>

        </div>

        {/* عدد نتائج البحث */}
        <p
          aria-live="polite"
          className="text-tripora-muted mb-5"
        >

          عرض {sortedDestinations.length} من أصل{' '}
          {destinations.length} وجهات سياحية

        </p>

        {/* بطاقات الوجهات */}
        {sortedDestinations.length > 0 ? (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {sortedDestinations.map((destination) => (

              <DestinationCard
                key={destination.id}
                destination={destination}
                onSelectDestination={onSelectDestination}
              />

            ))}

          </div>

        ) : (

          /* حالة عدم وجود نتائج */
          <div className="text-center py-20 bg-tripora-bg rounded-3xl border border-tripora-border">

            <Search
              size={45}
              className="mx-auto text-tripora-muted mb-5"
            />

            <h3 className="text-xl font-bold text-tripora-dark mb-3">
              لم نجد وجهات مطابقة
            </h3>

            <p className="text-tripora-muted mb-6">
              جرب تغيير البحث أو خيارات التصفية.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch('')
                setActiveFilter('all')
                setSortBy('default')
              }}
              className="btn-primary px-6 py-3 rounded-xl font-bold"
            >
              عرض جميع الوجهات
            </button>

          </div>

        )}

        {/* توضيح طبيعة الأسعار */}
        <p className="text-sm text-tripora-muted text-center mt-10 leading-loose">

          الأسعار تقديرية بالدولار للشخص الواحد يوميًا،
          وتشمل الإقامة والطعام والتنقل والأنشطة،
          ولا تشمل تذاكر الطيران.

        </p>

      </div>

    </section>
  )
}

// مكون مستقل لبطاقة الوجهة السياحية
function DestinationCard({
  destination,
  onSelectDestination,
}) {

  return (
    <article className="group bg-tripora-bg border border-tripora-border rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-fade-up">

      {/* صورة الدولة */}
      <div className="relative h-64 overflow-hidden bg-[#102D36]">

        <img
          src={destination.image}
          alt={`مناظر سياحية في ${destination.name}`}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = 'none'
          }}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

        {/* التكلفة اليومية */}
        <div className="absolute top-4 left-4 bg-[#081C23]/80 backdrop-blur-md border border-white/20 text-white rounded-2xl px-4 py-3">

          <span className="block text-xl font-extrabold text-tripora-sand">
            ${destination.dailyCost}
          </span>

          <span className="text-xs">
            للشخص / اليوم
          </span>

        </div>

        {/* اسم الدولة */}
        <div className="absolute bottom-5 right-5 text-white">

          <h3 className="text-3xl font-extrabold mb-2">

            {destination.flag} {destination.name}

          </h3>

          <div className="flex items-center gap-2 text-gray-200">

            <MapPin
              size={16}
              className="text-tripora-sand"
            />

            {destination.location}

          </div>

        </div>

      </div>

      {/* تفاصيل الوجهة */}
      <div className="p-6">

        <p className="text-tripora-muted leading-loose mb-5 min-h-[60px]">

          {destination.description}

        </p>

        {/* الاهتمامات السياحية */}
        <div className="flex flex-wrap gap-2 mb-6">

          {destination.interests.map((interest) => (

            <span
              key={interest}
              className="bg-tripora-accent/10 text-tripora-primary px-3 py-1.5 rounded-full text-xs font-bold"
            >

              {interestLabels[interest]}

            </span>

          ))}

        </div>

        {/* زر اختيار الدولة */}
        <a
          href="#planner"
          onClick={() =>
            onSelectDestination?.(destination.id)
          }
          className="btn-primary flex items-center justify-between px-5 py-3.5 rounded-xl font-bold"
        >

          خطط رحلتك

          <ArrowUpLeft size={20} />

        </a>

      </div>

    </article>
  )
}
