import { ContactRequest, Talent } from '../types';

export const SEED_TALENTS: Talent[] = [
  // ======================== 1. الرسم والفنون (3 مواهب معتمدة) ========================
  {
    id: 'talent-art-1',
    title: 'ضوء الأصيل على ضفاف النيل',
    category: 'art',
    governorate: 'الأقصر',
    creatorName: 'مريم عبد الرحمن',
    ageGroup: 'شاب',
    ageRangeLabel: '18 – 24 عاماً (شاب)',
    creatorBio:
      'طالبة بكلية الفنون الجميلة بالأقصر، تهتم بتوثيق إضاءة الغروب والمعمار الطيني في قرى البر الغربي بالألوان المائية والزيتية.',
    summary:
      'لوحة تشكيلية تستلهم لحظة انكسار ضوء الشمس الذهبي فوق سطح النيل وسلسلة الجبل الغربي باستخدام طبقات شفافة من الأكريليك والأصباغ الدافئة.',
    status: 'approved',
    featured: true,
    appreciations: 84,
    createdAt: '2026-12-18',
    artworkVariant: 'art-nile-sunset',
    materials: ['ألوان أكريليك', 'قماش كانفاس قطني', 'سكين باليت', 'ورنيش مطفي'],
    dimensionsOrDuration: '70 × 50 سم · استغرقت 18 ساعة عمل',
  },
  {
    id: 'talent-art-2',
    title: 'إيقاع الحرف: تكوين حروفي معاصر',
    category: 'art',
    governorate: 'أسيوط',
    creatorName: 'أحمد طارق السوهاجي',
    ageGroup: 'شاب',
    ageRangeLabel: '18 – 24 عاماً (شاب)',
    creatorBio:
      'خطاط وفنان بصري من أسيوط، يمزج بين قواعد خط الثلث والخط الكوفي الهندسي داخل مساحات تجريدية حديثة.',
    summary:
      'عمل حروفي هندسي يستكشف التوازن بين الكتلة والفراغ بدرجات الأزرق النيلي وذهب الشمس، مستلهماً الزخارف المعمارية التراثية بأسلوب مختزل.',
    status: 'approved',
    featured: false,
    appreciations: 62,
    createdAt: '2026-12-12',
    artworkVariant: 'art-calligraphy-rhythm',
    materials: ['حبر هندي مقاوم للماء', 'أقلام قصب يدوية', 'ورق مقهر فاخر 300 جم', 'أصباغ ذهبية'],
    dimensionsOrDuration: '60 × 45 سم · استغرقت 12 ساعة عمل',
  },
  {
    id: 'talent-art-3',
    title: 'أقواس البيت الجنوبي وظلال الظهيرة',
    category: 'art',
    governorate: 'أسوان',
    creatorName: 'يوسف النوبي',
    ageGroup: 'ناشئ',
    ageRangeLabel: 'أقل من 18 عاماً (ناشئ)',
    creatorBio:
      'طالب بالصف الثاني الثانوي في أسوان، يمارس الرسم المعماري والاسكتش السريع لتوثيق تفاصيل البيوت النوبية والممرات المظللة.',
    summary:
      'دراسة ضوئية ومعمارية لمدخل بيت نوبي مقبب، تُبرز تباين الظلال الحادة مع الجدران المطلية بالجير الأبيض والصلصال المحروق.',
    status: 'approved',
    featured: false,
    appreciations: 51,
    createdAt: '2026-12-05',
    artworkVariant: 'art-luxor-arches',
    materials: ['ألوان جواش', 'فحم نباتي', 'ورق قطني خشن'],
    dimensionsOrDuration: '42 × 30 سم · استغرقت 9 ساعات عمل',
    guardianConsent: true,
  },

  // ======================== 2. الأشغال اليدوية (3 مواهب معتمدة) ========================
  {
    id: 'talent-crafts-1',
    title: 'منسوجات أخميمية بنقوش هندسية محدثة',
    category: 'crafts',
    governorate: 'سوهاج',
    creatorName: 'نورهان محمود',
    ageGroup: 'شاب',
    ageRangeLabel: '18 – 24 عاماً (شاب)',
    creatorBio:
      'حرفية شابة من مركز أخميم بسوهاج، تعيد إحياء غرز النول اليدوي التقليدية بقطع ديكور منزلية عملية وألوان مستوحاة من الطبيعة.',
    summary:
      'مفرش طاولة ووسائد منسوجة يدوياً بالكامل على النول الخشبي باستخدام خيوط القطن المصري المصبوغة طبيعياً بدرجات الطمي والنيل.',
    status: 'approved',
    featured: true,
    appreciations: 76,
    createdAt: '2026-12-16',
    artworkVariant: 'craft-akhmim-weave',
    materials: ['قطن مصري 100%', 'نول خشبي يدوي', 'أصباغ طبيعية نباتية'],
    dimensionsOrDuration: '140 × 40 سم · استغرقت 5 أيام عمل',
  },
  {
    id: 'talent-crafts-2',
    title: 'أواني فخارية محفورة بطين قنا الطبيعي',
    category: 'crafts',
    governorate: 'قنا',
    creatorName: 'مصطفى حسن القناوي',
    ageGroup: 'شاب',
    ageRangeLabel: '25 – 30 عاماً (شاب)',
    creatorBio:
      'خزاف شاب ورث حرفة الفخار في قنا ويطور أشكالاً عصرية بسيطة تجمع بين الاستخدام اليومي واللمسة التراثية الصعيدية.',
    summary:
      'مجموعة من ثلاث فازات وأوانٍ فخارية مشكّلة على الدولاب اليدوي ومزخرفة بحفر غائر دقيق دون طلاء صناعي لإبراز ملمس الطين الأصيل.',
    status: 'approved',
    featured: false,
    appreciations: 58,
    createdAt: '2026-12-10',
    artworkVariant: 'craft-qena-pottery',
    materials: ['طين أسواني وقناوي منقى', 'أدوات نحت خشبية', 'حرق فرن تقليدي'],
    dimensionsOrDuration: 'ارتفاع 28 سم · استغرقت 4 أيام تشكيل وتجفيف وحرق',
  },
  {
    id: 'talent-crafts-3',
    title: 'سلال خوص النخيل المجدول بأسلوب تونس',
    category: 'crafts',
    governorate: 'الفيوم',
    creatorName: 'سلمى عادل',
    ageGroup: 'ناشئ',
    ageRangeLabel: 'أقل من 18 عاماً (ناشئ)',
    creatorBio:
      'ناشئة مهتمة بالحرف البيئية المستدامة في قرية تونس بالفيوم، تصنع وحدات تنظيم ومنتجات ديكور من جريد وخوص النخيل.',
    summary:
      'طقم سلال تخزين متدرجة الأحجام مجدولة من خوص النخيل المجفف مع تطعيمات خيوط قطنية دقيقة لتمنح القطعة متانة ومظهراً أنيقاً.',
    status: 'approved',
    featured: false,
    appreciations: 47,
    createdAt: '2026-12-03',
    artworkVariant: 'craft-palm-basket',
    materials: ['خوص وجريد نخيل طبيعي', 'خيوط قطنية مبرومة', 'إبرة جدل يدوية'],
    dimensionsOrDuration: 'قطر 32 سم و22 سم · استغرقت 3 أيام عمل',
    guardianConsent: true,
  },

  // ======================== 3. الكتابة والأدب (3 مواهب معتمدة) ========================
  {
    id: 'talent-writing-1',
    title: 'محطة القطار عند الفجر',
    category: 'writing',
    governorate: 'المنيا',
    creatorName: 'عمر خالد المنياوي',
    ageGroup: 'شاب',
    ageRangeLabel: '18 – 24 عاماً (شاب)',
    creatorBio:
      'طالب آداب لغة عربية بجامعة المنيا، يكتب القصة القصيرة الواقعية التي تلتقط تفاصيل الحياة اليومية والتحولات الهادئة في مدن الصعيد.',
    summary:
      'قصة قصيرة تتأمل حواراً عابراً على رصيف محطة المنيا قبيل شروق الشمس بين طالب مسافر للمرة الأولى وحرفي عجوز يحمل حقيبة أدواته.',
    status: 'approved',
    featured: true,
    appreciations: 71,
    createdAt: '2026-12-19',
    artworkVariant: 'writing-manuscript-nile',
    literaryGenre: 'قصة قصيرة',
    readingTimeMinutes: 3,
    literaryText: `كان الهواء في الخامس من ديسمبر يحمل برودة النيل قبل أن تلمسه الشمس. وقف سالم على الرصيف الثاني يحكم إغلاق سترته، وفي يده تذكرة القطار المتجه شمالاً للمرة الأولى في حياته.

على المقعد الخشبي المقابل، كان رجل ستيني يرتب بعناية أدوات نجارة قديمة داخل حقيبة قماشية سميكة. لم يبدُ عليه أي استعجال رغم صوت الصافرة البعيدة التي أعلنت اقتراب القطار.

التفت الرجل نحو سالم بابتسامة هادئة وقال:
— تبدو كمن يسافر ومعه نصف قريته في الحقيبة، والنصف الآخر في رأسه.

ضحك سالم بخجل وردّ:
— إنها المرة الأولى التي أغادر فيها المنيا للدراسة، أخشى أن أضيع وسط الزحام أو أنسى ما جئت من أجله.

مدّ الرجل يده نحو حقيبته وأخرج مسطرة خشبية صغيرة مصقولة الأطراف، ثم قال بصوت يشبه دفء كوب الشاي الذي يرتشفه عمال المحطة:
— كل مدينة كبيرة تُقاس بخطوة واحدة في المرة يا بني. لا تحاول أن تحفظ الشوارع كلها في يومك الأول؛ احفظ فقط اسمك، وسبب مجيئك، والطريق الذي يعيدك إلى أهلك مرفوع الرأس.

حين توقف القطار وارتفع بخار الصباح من بين العربات، صعد سالم إلى العربة الرابعة ونظر من النافذة. لم تكن المدينة التي يغادرها تتراجع إلى الخلف كما ظن، بل بدت له للمرة الأولى كأنها تسير بجواره على امتداد القضبان، تمنحه طمأنينة خفية لبداية جديدة.`,
  },
  {
    id: 'talent-writing-2',
    title: 'رسائل إلى شجرة الجميز القديمة',
    category: 'writing',
    governorate: 'بني سويف',
    creatorName: 'هاجر عبد الله',
    ageGroup: 'شاب',
    ageRangeLabel: '18 – 24 عاماً (شاب)',
    creatorBio:
      'كاتبة مقالات وخواطر أدبية من بني سويف، تهتم بالذاكرة المكانية والكتابة التأملية الهادئة.',
    summary:
      'نص أدبي تأملي يستعيد ذكريات الطفولة والانتماء للأرض عبر حوار وجداني مع شجرة الجميز التي تظلل مدخل القرية منذ عقود.',
    status: 'approved',
    featured: false,
    appreciations: 49,
    createdAt: '2026-12-11',
    artworkVariant: 'writing-manuscript-clay',
    literaryGenre: 'خاطرة ومقال إبداعي',
    readingTimeMinutes: 2,
    literaryText: `في كل مرة أعود فيها إلى طريق القرية الزراعي، أبحث بعيني عن قمتك العالية قبل أن أبحث عن أسطح البيوت. ما زلتِ تقفين عند المنعطف ذاته كأن الزمن يمرّ بجوارك على أطراف أصابعه احتراماً لوقارك.

تحت ظلك الممتد تعلّمنا كيف ننصت لصوت الريح حين تتحول أوراقك إلى دفتر مفتوح يروي حكايات المواسم: موسم القمح الذهبي، وموسم الفيضان القديم، وأصوات الأطفال العائدين من المدرسة بحقائب مملوءة بالطباشير والأحلام.

كبرنا وتفرّقت بنا الدروب بين جامعات ومدن بعيدة، وتغيرت ألوان الجدران ومواعيد السفر، لكن جذورك العميقة في الطين الدافئ علّمتنا درساً لا يُكتب في الكتب: أن من يعرف جذوره جيداً، يستطيع أن يمدّ أغصانه نحو السماء بثقة دون أن يخشى العواصف.

سلامٌ على ظلك الذي لم يضق يوماً بعابر سبيل، وسلامٌ على كل ذاكرة جميلة ما زالت تنبض في قلب الصعيد.`,
  },
  {
    id: 'talent-writing-3',
    title: 'نخيل الجنوب يكتب قصيدته للريح',
    category: 'writing',
    governorate: 'قنا',
    creatorName: 'كريم أشرف',
    ageGroup: 'ناشئ',
    ageRangeLabel: 'أقل من 18 عاماً (ناشئ)',
    creatorBio:
      'شاعر ناشئ من محافظة قنا، يكتب الشعر الفصيح العمودي وشعر التفعيلة، وشارك في عدة مسابقات أدبية مدرسية.',
    summary:
      'قصيدة فصيحة قصيرة تحتفي بصلابة إنسان الجنوب وصفاء سمائه، مستخدمة صوراً مستمدة من النخيل والضوء والنهر.',
    status: 'approved',
    featured: false,
    appreciations: 43,
    createdAt: '2026-12-02',
    artworkVariant: 'writing-manuscript-gold',
    literaryGenre: 'شعر فصيح',
    readingTimeMinutes: 2,
    literaryText: `على ضفافِ النيلِ يصحو الضياءُ
وتكتبُ الشمسُ سطورَ الوفاءْ

نخيلُنا الشامخُ في صمتهِ
يردُّ للريحِ جميلَ الغناءْ

يا موطنَ الحرفِ الذي لم يزلْ
يُضيءُ في الأفقِ كفجرِ السماءْ

نحنُ الشبابُ الحالمُ الواثقُ
نُشيدُ بالعلمِ صروحَ البناءْ

في كفِّنا ريشةُ فنٍّ سما
وفي خطانا عزمُ أهلِ الإباءْ

نمدُّ جسراً للمدى مشرقاً
ونزرعُ الخيرَ بكلِّ انتماءْ`,
    guardianConsent: true,
  },

  // ======================== 4. البرمجة والابتكار (3 مواهب معتمدة) ========================
  {
    id: 'talent-coding-1',
    title: 'منصة «حصاد» لإرشاد المزارعين بالري الذكي',
    category: 'coding',
    governorate: 'أسيوط',
    creatorName: 'ياسين حسام الدين',
    ageGroup: 'شاب',
    ageRangeLabel: '18 – 24 عاماً (شاب)',
    creatorBio:
      'طالب هندسة حاسبات بجامعة أسيوط، يطوّر حلول ويب وإنترنت أشياء منخفضة التكلفة لدعم الزراعة المستدامة في صعيد مصر.',
    summary:
      'تطبيق ويب خفيف يعمل مع حساسات رطوبة التربة وبيانات الطقس المحلية لتقديم جدول ري يومي موفّر للمياه لصغار المزارعين.',
    status: 'approved',
    featured: true,
    appreciations: 93,
    createdAt: '2026-12-20',
    artworkVariant: 'coding-agri-app',
    problemStatement:
      'يعاني صغار المزارعين من هدر كميات كبيرة من مياه الري أو تأخر الري أثناء موجات الحر المفاجئة لعدم توفر أداة مبسطة بالعربية تعتمد على قياس فعلي لرطوبة التربة.',
    solutionSummary:
      'بناء لوحة متابعة مبسطة تدعم العمل مع الإنترنت الضعيف، تستقبل قراءات حساس رطوبة اقتصادي (ESP32) وترسل تنبيهات واضحة بموعد وكمية الري المثالية لكل محصول، مما خفّض استهلاك المياه بنسبة 28% في التجربة الميدانية.',
    techStack: ['React', 'TypeScript', 'Node.js', 'ESP32', 'Tailwind CSS'],
    demoUrl: 'https://demo.ibdaa-upper-egypt.example/hasad-irrigation',
    sourceUrl: 'https://github.com/ibdaa-youth-demo/hasad-smart-irrigation',
  },
  {
    id: 'talent-coding-2',
    title: 'دليل «خطى» التفاعلي لتوثيق الحرف التراثية',
    category: 'coding',
    governorate: 'الأقصر',
    creatorName: 'ندى سامح',
    ageGroup: 'شاب',
    ageRangeLabel: '18 – 24 عاماً (شاب)',
    creatorBio:
      'مطورة واجهات أمامية ومصممة تجربة مستخدم من الأقصر، تسعى لربط التكنولوجيا بالتراث الثقافي والسياحة المستدامة.',
    summary:
      'تطبيق ويب تفاعلي يوثّق خريطة الورش الحرفية المحلية في مدن الصعيد بقصص صوتية قصيرة ودليل زوار ثنائي اللغة.',
    status: 'approved',
    featured: false,
    appreciations: 67,
    createdAt: '2026-12-14',
    artworkVariant: 'coding-heritage-map',
    problemStatement:
      'الكثير من الورش الحرفية الأصيلة مثل الألباستر والنسيج والفخار غير ظاهرة رقمياً للزوار والمهتمين، مما يقلل فرص اكتشافها ودعم الحرفيين الشباب.',
    solutionSummary:
      'تصميم دليل رقمي سريع التصفح يتيح استكشاف الحرف حسب المحافظة، مع بطاقات تعريفية لكل حرفة وتوثيق لمراحل التصنيع وإمكانية حفظ مسار زيارة ثقافي.',
    techStack: ['TypeScript', 'React', 'Leaflet Maps', 'PWA'],
    demoUrl: 'https://demo.ibdaa-upper-egypt.example/khota-heritage',
    sourceUrl: 'https://github.com/ibdaa-youth-demo/khota-heritage-guide',
  },
  {
    id: 'talent-coding-3',
    title: 'روبوت صغير لتنظيف الألواح الشمسية الجاف',
    category: 'coding',
    governorate: 'أسوان',
    creatorName: 'مازن شريف',
    ageGroup: 'ناشئ',
    ageRangeLabel: 'أقل من 18 عاماً (ناشئ)',
    creatorBio:
      'طالب مدرسة متفوقين في أسوان، مهتم بالروبوتكس والأنظمة المدمجة والطاقة المتجددة.',
    summary:
      'نموذج أولي لروبوت خفيف الوزن يتحرك ذاتياً فوق ألواح الطاقة الشمسية لإزالة الغبار دون استخدام مياه، مما يرفع كفاءة التوليد.',
    status: 'approved',
    featured: false,
    appreciations: 81,
    createdAt: '2026-12-08',
    artworkVariant: 'coding-solar-robotics',
    problemStatement:
      'تراكم الأتربة في المناطق الصحراوية المشمسة مثل أسوان يقلل كفاءة الألواح الشمسية بنسبة تصل إلى 25%، كما أن التنظيف بالماء يستهلك موارد ثمينة.',
    solutionSummary:
      'تصميم وحدة ميكانيكية خفيفة بفرشاة ألياف ناعمة وحساسات حواف تعمل بالأردوينو وجدولة زمنية يومية قبل الشروق لتنظيف الألواح جافاً بأمان.',
    techStack: ['Arduino C++', 'Ultrasonic Sensors', 'CAD 3D', 'Solar Power'],
    demoUrl: 'https://demo.ibdaa-upper-egypt.example/solar-clean-bot',
    sourceUrl: 'https://github.com/ibdaa-youth-demo/dry-solar-cleaner-bot',
    guardianConsent: true,
  },

  // ======================== 2 موهبة مبدئية بحالة «قيد المراجعة» ========================
  {
    id: 'talent-pending-1',
    title: 'بورتريه نباتي لزهور النيل بالألوان المائية',
    category: 'art',
    governorate: 'الفيوم',
    creatorName: 'روان إيهاب',
    ageGroup: 'ناشئ',
    ageRangeLabel: 'أقل من 18 عاماً (ناشئ)',
    creatorBio:
      'ناشئة مهتمة بالرسم النباتي وتوثيق النباتات البرية حول بحيرة قارون ووادي الريان بالفيوم.',
    summary:
      'لوحة ألوان مائية دقيقة توثّق أوراق وزهور نباتات ضفاف المياه في الفيوم بدرجات هادئة ولمسات قلم تحبير رفيع.',
    status: 'pending',
    featured: false,
    appreciations: 0,
    createdAt: '2026-12-26',
    artworkVariant: 'art-fayoum-botanical',
    materials: ['ألوان مائية', 'أقلام تحبير 0.2 مم', 'ورق ألوان مائية 300 جم'],
    dimensionsOrDuration: '35 × 25 سم · استغرقت 7 ساعات عمل',
    guardianConsent: true,
  },
  {
    id: 'talent-pending-2',
    title: 'مساعد «مذاكرتي» لتنظيم جداول طلاب الثانوية',
    category: 'coding',
    governorate: 'سوهاج',
    creatorName: 'بلال عصام',
    ageGroup: 'شاب',
    ageRangeLabel: '18 – 24 عاماً (شاب)',
    creatorBio:
      'طالب حاسبات ومعلومات من سوهاج، يحب بناء أدوات إنتاجية مجانية وبسيطة لزملائه الطلاب.',
    summary:
      'أداة ويب تعمل دون إنترنت لتقسيم المنهج الدراسي إلى جلسات قصيرة مع مؤقت تركيز ومتابعة نسبة الإنجاز الأسبوعية.',
    status: 'pending',
    featured: false,
    appreciations: 0,
    createdAt: '2026-12-27',
    artworkVariant: 'coding-study-platform',
    problemStatement:
      'يواجه الكثير من الطلاب صعوبة في توزيع وقت المراجعة المتوازن بين المواد دون تشتت أو تطبيقات معقدة تتطلب اشتراكات مدفوعة.',
    solutionSummary:
      'تطبيق ويب عربي خفيف يبني خطة مراجعة أسبوعية مرنة ويحفظ التقدم محلياً على جهاز الطالب بدون الحاجة لحساب أو اتصال دائم.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'LocalStorage'],
    demoUrl: 'https://demo.ibdaa-upper-egypt.example/mozakraty-planner',
    sourceUrl: 'https://github.com/ibdaa-youth-demo/mozakraty-web',
  },
];

export const SEED_CONTACT_REQUESTS: ContactRequest[] = [
  {
    id: 'contact-seed-1',
    talentId: 'talent-crafts-1',
    talentTitle: 'منسوجات أخميمية بنقوش هندسية محدثة',
    creatorName: 'نورهان محمود',
    senderName: 'أ. سارة المنصوري — منسقة معارض حرفية',
    senderContact: 'sara.crafts.coordinator@example.org',
    reason: 'تعاون',
    message:
      'أُعجبنا كثيراً بدقة النقوش الأخميمية المعاصرة وتناسق الألوان الطبيعية. نرغب في دعوة الموهبة للمشاركة بزاوية مجانية في معرض الحرف اليدوية للشباب الشهر القادم.',
    status: 'new',
    createdAt: '2026-12-26',
  },
];
