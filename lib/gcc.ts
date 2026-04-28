export interface GCCCountry {
  id:         string;
  nameEn:     string;
  nameAr:     string;
  flag:       string;
  capitalEn:  string;
  capitalAr:  string;
  currencyEn: string;
  currencyAr: string;
  population: string;
  langEn:     string;
  langAr:     string;
  factEn:     string;
  factAr:     string;
  accentColor:string;
  flagColors: string[]; // CSS gradient stops for mini flag
  isActive:   boolean;
}

export const gccCountries: GCCCountry[] = [
  {
    id:          'kuwait',
    nameEn:      'Kuwait',
    nameAr:      'الكويت',
    flag:        '🇰🇼',
    capitalEn:   'Kuwait City',
    capitalAr:   'مدينة الكويت',
    currencyEn:  'Kuwaiti Dinar (KWD)',
    currencyAr:  'الدينار الكويتي',
    population:  '4.9 million',
    langEn:      'Arabic',
    langAr:      'العربية',
    factEn:      'Kuwait has the world\'s highest-valued currency and was historically famous for pearl diving.',
    factAr:      'تمتلك الكويت أعلى عملة قيمةً في العالم، وكانت تاريخياً مشهورة بالغوص على اللؤلؤ.',
    accentColor: '#007A3D',
    flagColors:  ['#007A3D', '#FFFFFF', '#CE1126'],
    isActive:    true,
  },
  {
    id:          'saudi',
    nameEn:      'Saudi Arabia',
    nameAr:      'المملكة العربية السعودية',
    flag:        '🇸🇦',
    capitalEn:   'Riyadh',
    capitalAr:   'الرياض',
    currencyEn:  'Saudi Riyal (SAR)',
    currencyAr:  'الريال السعودي',
    population:  '35 million',
    langEn:      'Arabic',
    langAr:      'العربية',
    factEn:      'Largest country in the Middle East and home to the holy cities of Mecca and Medina.',
    factAr:      'أكبر دول الشرق الأوسط، وتضم مكة المكرمة والمدينة المنورة.',
    accentColor: '#006C35',
    flagColors:  ['#006C35', '#006C35', '#FFFFFF'],
    isActive:    false,
  },
  {
    id:          'uae',
    nameEn:      'United Arab Emirates',
    nameAr:      'الإمارات العربية المتحدة',
    flag:        '🇦🇪',
    capitalEn:   'Abu Dhabi',
    capitalAr:   'أبوظبي',
    currencyEn:  'UAE Dirham (AED)',
    currencyAr:  'الدرهم الإماراتي',
    population:  '10 million',
    langEn:      'Arabic',
    langAr:      'العربية',
    factEn:      'Federation of 7 emirates, home to the world\'s tallest building — the Burj Khalifa.',
    factAr:      'اتحاد من ٧ إمارات، موطن أطول مبنى في العالم — برج خليفة.',
    accentColor: '#00732F',
    flagColors:  ['#CE1126', '#FFFFFF', '#00732F'],
    isActive:    false,
  },
  {
    id:          'bahrain',
    nameEn:      'Bahrain',
    nameAr:      'البحرين',
    flag:        '🇧🇭',
    capitalEn:   'Manama',
    capitalAr:   'المنامة',
    currencyEn:  'Bahraini Dinar (BHD)',
    currencyAr:  'الدينار البحريني',
    population:  '1.7 million',
    langEn:      'Arabic',
    langAr:      'العربية',
    factEn:      'Island nation and the first Gulf state to discover oil (1932). Famous for its pearling heritage.',
    factAr:      'دولة جزيرية، أول دولة خليجية تكتشف النفط (١٩٣٢)، مشهورة بتراث اللؤلؤ.',
    accentColor: '#CE1126',
    flagColors:  ['#CE1126', '#FFFFFF', '#CE1126'],
    isActive:    false,
  },
  {
    id:          'qatar',
    nameEn:      'Qatar',
    nameAr:      'قطر',
    flag:        '🇶🇦',
    capitalEn:   'Doha',
    capitalAr:   'الدوحة',
    currencyEn:  'Qatari Riyal (QAR)',
    currencyAr:  'الريال القطري',
    population:  '2.8 million',
    langEn:      'Arabic',
    langAr:      'العربية',
    factEn:      'World\'s largest LNG exporter. Hosted the FIFA World Cup 2022 — first Arab nation to do so.',
    factAr:      'أكبر مصدر للغاز الطبيعي المسال. استضافت كأس العالم FIFA 2022 — أول دولة عربية تفعل ذلك.',
    accentColor: '#8D1B3D',
    flagColors:  ['#8D1B3D', '#FFFFFF', '#8D1B3D'],
    isActive:    false,
  },
  {
    id:          'oman',
    nameEn:      'Oman',
    nameAr:      'عُمان',
    flag:        '🇴🇲',
    capitalEn:   'Muscat',
    capitalAr:   'مسقط',
    currencyEn:  'Omani Rial (OMR)',
    currencyAr:  'الريال العُماني',
    population:  '4.5 million',
    langEn:      'Arabic',
    langAr:      'العربية',
    factEn:      'Ancient Frankincense Road trading nation, known for dramatic mountains, wadis, and forts.',
    factAr:      'دولة تجارة البخور العريقة، مشهورة بجبالها الشاهقة والأودية والقلاع.',
    accentColor: '#DB161B',
    flagColors:  ['#DB161B', '#FFFFFF', '#008000'],
    isActive:    false,
  },
];
