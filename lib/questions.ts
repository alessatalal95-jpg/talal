export interface Question {
  en: { q: string; opts: string[]; fact: string };
  ar: { q: string; opts: string[]; fact: string };
  ans: number;
}

export const questions: Question[] = [
  {
    en: {
      q:    'What is the capital city of Kuwait?',
      opts: ['Kuwait City', 'Salmiya', 'Hawalli', 'Jahra'],
      fact: 'Kuwait City (مدينة الكويت) is the capital and largest city, home to the Kuwait Towers, parliament, and most government institutions.',
    },
    ar: {
      q:    'ما هي عاصمة الكويت؟',
      opts: ['مدينة الكويت', 'السالمية', 'حولي', 'الجهراء'],
      fact: 'مدينة الكويت هي العاصمة والمدينة الأكبر، وتضم أبراج الكويت ومجلس الأمة ومعظم المؤسسات الحكومية.',
    },
    ans: 0,
  },
  {
    en: {
      q:    'What are the four colors on the Kuwait national flag?',
      opts: ['Green, White, Red & Black', 'Blue, White, Red & Gold', 'Green, Yellow, Red & Black', 'Green, White, Blue & Black'],
      fact: 'The flag has three horizontal stripes (green, white, red) with a black trapezoid on the hoist — each color symbolizes Arab unity and Kuwait\'s heritage.',
    },
    ar: {
      q:    'ما هي الألوان الأربعة على العلم الكويتي؟',
      opts: ['أخضر وأبيض وأحمر وأسود', 'أزرق وأبيض وأحمر وذهبي', 'أخضر وأصفر وأحمر وأسود', 'أخضر وأبيض وأزرق وأسود'],
      fact: 'يتكون العلم من ثلاثة خطوط أفقية (أخضر وأبيض وأحمر) مع شبه منحرف أسود عند الشعب — كل لون يرمز إلى الوحدة العربية وتراث الكويت.',
    },
    ans: 0,
  },
  {
    en: {
      q:    'What is the official currency of Kuwait?',
      opts: ['Kuwaiti Dinar', 'Kuwaiti Riyal', 'Kuwaiti Pound', 'Kuwaiti Dirham'],
      fact: 'The Kuwaiti Dinar (KWD) is one of the highest-valued currencies in the world.',
    },
    ar: {
      q:    'ما هي العملة الرسمية للكويت؟',
      opts: ['الدينار الكويتي', 'الريال الكويتي', 'الجنيه الكويتي', 'الدرهم الكويتي'],
      fact: 'الدينار الكويتي (KWD) هو من أعلى العملات قيمةً في العالم.',
    },
    ans: 0,
  },
  {
    en: {
      q:    'What is the traditional Kuwaiti rice dish cooked with spiced meat or fish?',
      opts: ['Machboos', 'Kabsa', 'Mansaf', 'Biryani'],
      fact: 'Machboos (مجبوس) is Kuwait\'s national dish — fragrant basmati rice slow-cooked with spices, meat, and dried limes (loomi).',
    },
    ar: {
      q:    'ما اسم طبق الأرز الكويتي التقليدي المطبوخ مع اللحم أو السمك بالتوابل؟',
      opts: ['المجبوس', 'الكبسة', 'المنسف', 'البرياني'],
      fact: 'المجبوس هو الطبق الوطني الكويتي — أرز بسمتي عطر يُطهى على نار هادئة مع البهارات واللحم والليمون الأسود (اللومي).',
    },
    ans: 0,
  },
  {
    en: {
      q:    'What is the traditional long robe worn by Kuwaiti men called?',
      opts: ['Dishdasha', 'Kandura', 'Abaya', 'Bisht'],
      fact: 'The Dishdasha (دشداشة) is the traditional long white robe worn by Kuwaiti men — a symbol of cultural identity and elegance.',
    },
    ar: {
      q:    'ما اسم الثوب الطويل التقليدي الذي يرتديه الرجال الكويتيون؟',
      opts: ['الدشداشة', 'الكندورة', 'العباءة', 'البشت'],
      fact: 'الدشداشة هي الثوب الأبيض الطويل التقليدي الذي يرتديه الكويتيون — رمز الهوية الثقافية والأناقة.',
    },
    ans: 0,
  },
  {
    en: {
      q:    'From which country did Kuwait gain independence in 1961?',
      opts: ['United Kingdom', 'Ottoman Empire', 'France', 'United States'],
      fact: 'Kuwait gained full independence from Britain on June 19, 1961, becoming one of the first Gulf states to do so.',
    },
    ar: {
      q:    'من أي دولة استقلت الكويت عام 1961؟',
      opts: ['المملكة المتحدة', 'الإمبراطورية العثمانية', 'فرنسا', 'الولايات المتحدة'],
      fact: 'نالت الكويت استقلالها الكامل عن بريطانيا في 19 يونيو 1961، لتكون من أوائل دول الخليج التي تفعل ذلك.',
    },
    ans: 0,
  },
  {
    en: {
      q:    'What is the traditional Arabic coffee served in Kuwait called?',
      opts: ['Gahwa', 'Espresso', 'Kahkah', 'Zhourat'],
      fact: 'Gahwa (قهوة عربية) is light, cardamom-spiced Arabic coffee served in small handle-less cups. Offering it to guests is a cornerstone of Kuwaiti hospitality.',
    },
    ar: {
      q:    'ما اسم القهوة العربية التقليدية التي تُقدَّم في الكويت؟',
      opts: ['الغهوة', 'الإسبريسو', 'الكحكة', 'الزهورات'],
      fact: 'الغهوة (القهوة العربية) قهوة خفيفة بنكهة الهيل تُقدَّم في فناجين صغيرة بلا مقابض، وتقديمها للضيوف ركيزة أساسية في الضيافة الكويتية.',
    },
    ans: 0,
  },
  {
    en: {
      q:    'What body of water does Kuwait border to the east?',
      opts: ['Arabian Gulf (Persian Gulf)', 'Red Sea', 'Arabian Sea', 'Gulf of Oman'],
      fact: 'Kuwait\'s eastern coastline stretches along the Arabian Gulf, historically central to Kuwait\'s pearl diving and fishing traditions.',
    },
    ar: {
      q:    'ما المسطح المائي الذي تقع على شاطئه الكويت شرقاً؟',
      opts: ['الخليج العربي', 'البحر الأحمر', 'بحر العرب', 'خليج عُمان'],
      fact: 'يمتد الساحل الشرقي للكويت على الخليج العربي، الذي كان تاريخياً محور الغوص على اللؤلؤ والصيد.',
    },
    ans: 0,
  },
  {
    en: {
      q:    "What is Kuwait's most important natural resource and main export?",
      opts: ['Oil (Petroleum)', 'Natural Gas', 'Dates', 'Pearls'],
      fact: 'Oil was discovered in Kuwait in 1938 and transformed it into one of the world\'s wealthiest nations.',
    },
    ar: {
      q:    'ما أهم مورد طبيعي وأبرز صادرات الكويت؟',
      opts: ['النفط الخام', 'الغاز الطبيعي', 'التمور', 'اللؤلؤ'],
      fact: 'اكتُشف النفط في الكويت عام 1938 وحوّلها إلى واحدة من أغنى دول العالم.',
    },
    ans: 0,
  },
  {
    en: {
      q:    "What is the name of Kuwait's ruling royal family?",
      opts: ['Al-Sabah', 'Al-Thani', 'Al-Maktoum', 'Al-Nahyan'],
      fact: 'The House of Al-Sabah has governed Kuwait since the 18th century, making it one of the longest-ruling dynasties in the Arab world.',
    },
    ar: {
      q:    'ما اسم الأسرة الحاكمة في الكويت؟',
      opts: ['آل الصباح', 'آل ثاني', 'آل مكتوم', 'آل نهيان'],
      fact: 'حكمت أسرة آل الصباح الكويت منذ القرن الثامن عشر، مما يجعلها من أطول السلالات الحاكمة في العالم العربي.',
    },
    ans: 0,
  },
  {
    en: {
      q:    'What was Kuwait historically most famous for before the discovery of oil?',
      opts: ['Pearl diving', 'Silk trade', 'Gold mining', 'Date farming'],
      fact: 'Pearl diving (غوص) was Kuwait\'s most prized industry for centuries, with skilled divers venturing into the Arabian Gulf each summer.',
    },
    ar: {
      q:    'بماذا اشتهرت الكويت تاريخياً قبل اكتشاف النفط؟',
      opts: ['الغوص على اللؤلؤ', 'تجارة الحرير', 'استخراج الذهب', 'زراعة النخيل'],
      fact: 'كان الغوص على اللؤلؤ صناعة الكويت الأثمن لقرون، إذ كان الغواصون المهرة يتوجهون إلى الخليج العربي كل صيف.',
    },
    ans: 0,
  },
  {
    en: {
      q:    'What is the large traditional boat used by Kuwaiti traders called?',
      opts: ['Dhow (Boom)', 'Felucca', 'Junk', 'Sampan'],
      fact: 'The Dhow, especially the large \'Boom\' vessel, was the backbone of Kuwait\'s historic seafaring trade across the Indian Ocean.',
    },
    ar: {
      q:    'ما اسم السفينة التقليدية الكبيرة التي استخدمها الكويتيون في التجارة؟',
      opts: ['البوم (الداو)', 'الفلوكة', 'الجنك', 'الصمبوك'],
      fact: 'كان البوم، وهو أضخم السفن الشراعية، العمود الفقري للتجارة البحرية التاريخية للكويت عبر المحيط الهندي.',
    },
    ans: 0,
  },
  {
    en: {
      q:    'What is the traditional Bedouin weaving art of Kuwait recognized by UNESCO?',
      opts: ['Sadu', 'Zari', 'Tatreez', 'Harir'],
      fact: 'Sadu (السدو) is the traditional Bedouin weaving art recognized by UNESCO as Intangible Cultural Heritage. Its geometric patterns carry tribal stories.',
    },
    ar: {
      q:    'ما اسم فن النسيج البدوي الكويتي التقليدي المعترف به من اليونسكو؟',
      opts: ['السدو', 'الزاري', 'التطريز', 'الحرير'],
      fact: 'السدو هو فن النسيج البدوي الكويتي التقليدي المعترف به من اليونسكو تراثاً إنسانياً غير مادي، ونقوشه الهندسية تحمل حكايات القبائل.',
    },
    ans: 0,
  },
  {
    en: {
      q:    "Which bird is the national bird of Kuwait and a symbol of Bedouin heritage?",
      opts: ['Falcon', 'Eagle', 'Flamingo', 'Stork'],
      fact: 'The Falcon (الصقر) is deeply embedded in Kuwaiti culture. Falconry (الصقارة) is a celebrated UNESCO-recognized Bedouin tradition.',
    },
    ar: {
      q:    'ما الطائر الوطني للكويت ورمز تراثها البدوي؟',
      opts: ['الصقر', 'النسر', 'الفلامنجو', 'اللقلق'],
      fact: 'الصقر راسخ في الثقافة الكويتية، والصقارة تراث بدوي محتفى به معترف به من اليونسكو.',
    },
    ans: 0,
  },
  {
    en: {
      q:    "Which iconic landmark towers are Kuwait's most recognized architectural symbol?",
      opts: ['Kuwait Towers', 'Liberation Tower', 'Al-Hamra Tower', 'Sharq Tower'],
      fact: 'The Kuwait Towers (أبراج الكويت) were built in 1979 and are Kuwait\'s most iconic symbol — featuring a rotating restaurant and panoramic observation deck.',
    },
    ar: {
      q:    'ما أبرز المعالم المعمارية التي تُعدّ رمز الكويت الشهير؟',
      opts: ['أبراج الكويت', 'برج التحرير', 'برج الحمراء', 'برج الشرق'],
      fact: 'شُيِّدت أبراج الكويت عام 1979 وهي الرمز المعماري الأشهر للبلاد، وتضم مطعماً دوّاراً ومنصة مراقبة بانورامية.',
    },
    ans: 0,
  },
];
