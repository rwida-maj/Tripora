
// قاعدة بيانات الوجهات السياحية المحلية
// الأسعار تقديرية بالدولار للشخص الواحد يوميًا

export const destinations = [
  {
    id: 'turkey',
    name: 'تركيا',
    englishName: 'Turkey',
    flag: '🇹🇷',
    location: 'كابادوكيا',
    image: '/images/hero/turkey.jpg',
    dailyCost: 65,
    interests: ['nature', 'culture', 'shopping'],
    description:
      'مزيج ساحر من الطبيعة والتاريخ والمناطيد والمناظر الخلابة.',
  },
  {
    id: 'maldives',
    name: 'المالديف',
    englishName: 'Maldives',
    flag: '🇲🇻',
    location: 'الجزر الاستوائية',
    image: '/images/hero/maldives.jpg',
    dailyCost: 180,
    interests: ['relaxation', 'beach', 'nature'],
    description:
      'جزر استوائية ومياه فيروزية وشواطئ تمنحك الهدوء والاسترخاء.',
  },
  {
    id: 'switzerland',
    name: 'سويسرا',
    englishName: 'Switzerland',
    flag: '🇨🇭',
    location: 'جبال الألب',
    image: '/images/hero/switzerland.jpg',
    dailyCost: 220,
    interests: ['nature', 'adventure'],
    description:
      'جبال شاهقة وبحيرات صافية وشلالات وسط طبيعة خلابة.',
  },
  {
    id: 'indonesia',
    name: 'إندونيسيا',
    englishName: 'Indonesia',
    flag: '🇮🇩',
    location: 'بالي',
    image: '/images/hero/indonesia.jpg',
    dailyCost: 50,
    interests: ['nature', 'adventure', 'relaxation'],
    description:
      'غابات استوائية ومدرجات خضراء وشلالات وتجارب لا تنسى.',
  },
  {
    id: 'egypt',
    name: 'مصر',
    englishName: 'Egypt',
    flag: '🇪🇬',
    location: 'البحر الأحمر',
    image: '/images/destinations/egypt.jpg',
    dailyCost: 40,
    interests: ['culture', 'beach', 'adventure'],
    description:
      'حضارة عريقة وشواطئ جميلة وتجارب تجمع التاريخ والطبيعة.',
  },
  {
    id: 'malaysia',
    name: 'ماليزيا',
    englishName: 'Malaysia',
    flag: '🇲🇾',
    location: 'مرتفعات كاميرون',
    image: '/images/destinations/malaysia.jpg',
    dailyCost: 55,
    interests: ['nature', 'adventure', 'shopping'],
    description:
      'مرتفعات خضراء وغابات استوائية وتجارب سياحية متنوعة.',
  },
]

// ترجمة الاهتمامات المستخدمة في التصفية
export const interestLabels = {
  nature: 'الطبيعة',
  adventure: 'المغامرات',
  relaxation: 'الاسترخاء',
  culture: 'الثقافة',
  shopping: 'التسوق',
  beach: 'الشواطئ',
}
