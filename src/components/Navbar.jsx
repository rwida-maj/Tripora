
import { useState } from 'react'
import {
  Compass,
  Menu,
  X,
  ArrowLeft,
  Sun,
  Moon,
} from 'lucide-react'

// روابط التنقل الرئيسية
const links = [
  { name: 'الرئيسية', href: '#home' },
  { name: 'خدماتنا', href: '#services' },
  { name: 'الوجهات', href: '#destinations' },
  { name: 'خطط رحلتك', href: '#planner' },
  { name: 'كيف نعمل', href: '#how-it-works' },
]

export default function Navbar({ isDark, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-tripora-white/90 backdrop-blur-xl border-b border-tripora-border transition-colors duration-300">

      <nav className="max-w-7xl mx-auto px-4 lg:px-8 h-20 flex items-center justify-between gap-3">

        {/* الهوية البصرية والشعار */}
        <a href="#home" className="group flex items-center gap-3 shrink-0">

          <div className="relative w-12 h-12 flex items-center justify-center bg-gradient-to-br from-[#14B8A6] to-[#0F766E] text-white rounded-2xl shadow-lg shadow-teal-500/20">

            <Compass
              size={30}
              className="group-hover:rotate-45 transition-transform duration-500"
            />

            <span className="absolute -top-1 -left-1 w-3 h-3 rounded-full bg-tripora-sand border-2 border-tripora-white" />

          </div>

          <div>
            <span className="block text-2xl font-extrabold tracking-tight text-tripora-dark leading-none">
              Trip<span className="text-tripora-primary">ora</span>
            </span>

            <span className="text-[10px] font-bold text-tripora-muted">
              اكتشف العالم بطريقتك
            </span>
          </div>

        </a>

        {/* روابط الشاشات الكبيرة */}
        <div className="hidden lg:flex items-center gap-6">

          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-2 text-sm font-bold text-tripora-dark hover:text-tripora-primary transition-colors"
            >
              {link.name}

              <span className="absolute bottom-0 right-0 h-0.5 w-0 rounded-full bg-tripora-accent group-hover:w-full transition-all duration-300" />
            </a>
          ))}

        </div>

        {/* أدوات التحكم */}
        <div className="flex items-center gap-3">

          {/* زر الوضع الليلي والنهاري */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'تفعيل الوضع النهاري' : 'تفعيل الوضع الليلي'}
            aria-pressed={isDark}
            title={isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
            className="w-11 h-11 rounded-xl border border-tripora-border bg-tripora-bg text-tripora-primary flex items-center justify-center hover:scale-105 transition-all duration-300"
          >
            {isDark ? (
              <Sun size={22} className="text-tripora-sand" />
            ) : (
              <Moon size={22} />
            )}
          </button>

          {/* زر حجز الاستشارة */}
          <a
            href="#booking"
            className="btn-primary hidden lg:inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm shadow-lg shadow-teal-500/10"
          >
            احجز استشارتك
            <ArrowLeft size={18} />
          </a>

          {/* زر قائمة الهاتف */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="lg:hidden w-11 h-11 rounded-xl border border-tripora-border flex items-center justify-center text-tripora-dark"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </nav>

      {/* قائمة التنقل الخاصة بالهاتف */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden px-5 pb-5 pt-3 bg-tripora-white border-t border-tripora-border animate-fade-up"
        >

          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 rounded-xl font-bold text-tripora-dark hover:bg-tripora-bg hover:text-tripora-primary transition-colors"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#booking"
            onClick={() => setIsOpen(false)}
            className="btn-primary flex items-center justify-center gap-2 p-3 rounded-xl font-bold mt-4"
          >
            احجز استشارتك
            <ArrowLeft size={18} />
          </a>

        </div>
      )}

    </header>
  )
}
