
import { useState, useEffect } from 'react'

// تحديد الوضع المناسب عند فتح الموقع
function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem('tripora-theme')

    if (savedTheme === 'dark' || savedTheme === 'light') {
      return savedTheme
    }
  } catch {
    // الاستمرار إذا كان التخزين المحلي غير متاح
  }

  // استخدام إعدادات الجهاز عند أول زيارة
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

// إدارة الوضع الليلي والنهاري
export default function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)

  // تطبيق الوضع المختار وحفظه
  useEffect(() => {
    document.documentElement.classList.toggle(
      'dark',
      theme === 'dark'
    )

    try {
      localStorage.setItem('tripora-theme', theme)
    } catch {
      // يعمل الوضع حتى إذا تعذر حفظ الاختيار
    }
  }, [theme])

  // التبديل بين الوضعين
  function toggleTheme() {
    setTheme((previousTheme) =>
      previousTheme === 'light' ? 'dark' : 'light'
    )
  }

  return {
    theme,
    toggleTheme,
    isDark: theme === 'dark',
  }
}
