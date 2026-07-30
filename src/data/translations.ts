export type Language = 'ar' | 'en';

export interface ServiceCategoryTrans {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  imageUrl: string;
  itemsList: string[];
  features: string[];
}

export interface FAQItemTrans {
  question: string;
  answer: string;
}

export interface TestimonialTrans {
  id: string;
  name: string;
  rating: number;
  role: string;
  district: string;
  comment: string;
  avatarUrl: string;
}

export interface Translations {
  dir: 'rtl' | 'ltr';
  topAnnouncement: {
    location: string;
    inspection: string;
    freeRemoval: string;
  };
  header: {
    brandName: string;
    brandSub: string;
    navHome: string;
    navQuick: string;
    navServices: string;
    navCalculator: string;
    navWhyUs: string;
    navCoverage: string;
    navFAQ: string;
    navContact: string;
    btnValuation: string;
    btnCall: string;
    langToggle: string;
  };
  hero: {
    badge: string;
    titlePart1: string;
    titlePart2: string;
    desc: string;
    cashPayment: string;
    cashSub: string;
    freeRemoval: string;
    freeRemovalSub: string;
    topValuation: string;
    topValuationSub: string;
    service247: string;
    service247Sub: string;
    btnCallNow: string;
    btnWhatsAppPhotos: string;
    btnTryCalculator: string;
    cardHeadline: string;
    cardSub: string;
    trustedRating: string;
    experienceBadge: string;
    experienceSub: string;
  };
  quickNav: {
    badge: string;
    title: string;
    phoneNumTitle: string;
    phoneNumSub: string;
    harajTitle: string;
    harajSub: string;
    assocTitle: string;
    assocSub: string;
    acTitle: string;
    acSub: string;
    kitchensTitle: string;
    kitchensSub: string;
    bedroomTitle: string;
    bedroomSub: string;
    btnCall: string;
  };
  calculator: {
    title: string;
    subtitle: string;
    labelCategory: string;
    labelCondition: string;
    labelQuantity: string;
    labelDistrict: string;
    labelNotes: string;
    notesPlaceholder: string;
    condLikeNew: string;
    condGood: string;
    condUsed: string;
    condScrap: string;
    resultBadge: string;
    freeTag: string;
    estimateTitle: string;
    currency: string;
    disclaimer: string;
    summaryCat: string;
    summaryCond: string;
    summaryLocation: string;
    btnWhatsApp: string;
    btnCallDirect: string;
    modalTitle: string;
  };
  services: {
    badge: string;
    title: string;
    subtitle: string;
    itemsHeader: string;
    btnInspection: string;
    btnWhatsApp: string;
    gridTitle: string;
    valuationBadge: string;
    categories: ServiceCategoryTrans[];
  };
  whyUs: {
    badge: string;
    title: string;
    subtitle: string;
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    card3Title: string;
    card3Desc: string;
    card4Title: string;
    card4Desc: string;
    guaranteeText: string;
    bannerTitle: string;
    bannerSub: string;
    btnCall: string;
  };
  steps: {
    badge: string;
    title: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
  };
  coverage: {
    badge: string;
    title: string;
    subtitle: string;
    labelSelect: string;
    statusBadge: string;
    statusTitle: string;
    statusDesc: string;
    btnCallRep: string;
    btnWhatsAppRep: string;
  };
  testimonials: {
    badge: string;
    title: string;
    subtitle: string;
    list: TestimonialTrans[];
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    moreQuestions: string;
    moreQuestionsSub: string;
    btnCallHelp: string;
    items: FAQItemTrans[];
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    labelName: string;
    namePlaceholder: string;
    labelPhone: string;
    labelDistrict: string;
    labelItems: string;
    itemsPlaceholder: string;
    btnSubmit: string;
    successTitle: string;
    successDesc: string;
    btnNewRequest: string;
    directTitle: string;
    directPhone: string;
    directWhatsApp: string;
    directLocation: string;
    directLocationSub: string;
    directHours: string;
    directHoursSub: string;
  };
  floating: {
    callTooltip: string;
    waTooltip: string;
  };
  footer: {
    aboutText: string;
    freeTag: string;
    linksTitle: string;
    servicesTitle: string;
    contactTitle: string;
    directCall: string;
    directWa: string;
    rights: string;
    guarantee: string;
  };
}

export const translations: Record<Language, Translations> = {
  ar: {
    dir: 'rtl',
    topAnnouncement: {
      location: 'المدينة المنورة وتغطية كافة الأحياء',
      inspection: 'خدمة معاينة كاش 24/7 طوال الأسبوع',
      freeRemoval: 'فك ونقل مجاني 100% بدون أي تكلفة عليك'
    },
    header: {
      brandName: 'محلات المدينة للأثاث المستعمل',
      brandSub: 'أعلى أسعار حراج المدينة',
      navHome: 'الرئيسية',
      navQuick: 'الوصول السريع',
      navServices: 'خدماتنا',
      navCalculator: 'حاسبة التقييم',
      navWhyUs: 'لماذا نحن؟',
      navCoverage: 'الأحياء المخدومة',
      navFAQ: 'الأسئلة الشائعة',
      navContact: 'تواصل معنا',
      btnValuation: 'اطلب تسعيرة كاش',
      btnCall: '0531218591',
      langToggle: 'English'
    },
    hero: {
      badge: 'المحلات الأولى والشركة المعتمدة لشراء الأثاث المستعمل - محلات المدينة للأثاث المستعمل بالمدينة المنورة',
      titlePart1: 'شراء الاثاث المستعمل',
      titlePart2: 'بالمدينة المنورة بأعلى سعر كاش فوري',
      desc: 'تعتبر خدمة شراء الأثاث المستعمل بالمدينة المنورة الحل الأفضل والأسرع للتخلص من العفش القديم والمكيفات والمطابخ والغرف بأعلى تقييم بدون بخس. نصلك أينما كنت في المدينة مع توفير فنيين ونقل مجاني بالكامل والدفع كاش فوري قبل التحميل.',
      cashPayment: 'دفع كاش فوري',
      cashSub: 'قبل الفك والتحميل',
      freeRemoval: 'فك ونقل مجاني',
      freeRemovalSub: 'بدون أي تكاليف',
      topValuation: 'أعلى تثمين',
      topValuationSub: 'تثمين عادل للأثاث',
      service247: 'خدمة 24 ساعة',
      service247Sub: 'جميع أحياء المدينة',
      btnCallNow: 'اتصل بنا الآن: 0531218591',
      btnWhatsAppPhotos: 'إرسال صور الأثاث عبر الواتساب',
      btnTryCalculator: 'هل تريد تجربة حاسبة تقييم الأثاث التفاعلية مجاناً؟ اضغط هنا',
      cardHeadline: 'نشتري غرف النوم، المكيفات، المطابخ، والمجالس بأعلى تقييم',
      cardSub: 'معاينة فورية في جميع أحياء المدينة المنورة (العزيزية، شوران، الرانوناء، الهجرة، قباء...)',
      trustedRating: 'تثمين ممتاز ورضا تام',
      experienceBadge: 'خبرة تزيد عن 15 عاماً',
      experienceSub: 'في حراج أثاث المدينة المنورة'
    },
    quickNav: {
      badge: 'الوصول السريع للأقسام',
      title: 'اختر الخيار الذي تريد بيعه أو الاستفسار عنه',
      phoneNumTitle: 'أرقام شراء الأثاث',
      phoneNumSub: '0531218591',
      harajTitle: 'شراء أثاث حراج',
      harajSub: 'تصفية وحراج المدينة',
      assocTitle: 'جمعية الأثاث',
      assocSub: 'إخلاء وشراء الأثاث',
      acTitle: 'شراء مكيفات مستعملة',
      acSub: 'اسبلت شباك مركزي',
      kitchensTitle: 'شراء مطابخ مستعملة',
      kitchensSub: 'ألمنيوم وكلادينج ورخام',
      bedroomTitle: 'شراء غرف نوم',
      bedroomSub: 'غرف كاملة ودواليب',
      btnCall: 'اتـصـــــــل بـنـــــــا الآن: 0531218591'
    },
    calculator: {
      title: 'حاسبة تقييم الأثاث المستعمل بالمدينة المنورة',
      subtitle: 'اختر نوع أثاثك وحالته واحصل على تقدير سعر كاش فوري!',
      labelCategory: '1. نوع الأثاث أو الأجهزة المراد بيعها:',
      labelCondition: '2. حالة الأثاث العامة:',
      labelQuantity: '3. عدد القطع / الوحدات:',
      labelDistrict: '4. الحي بالمدينة المنورة:',
      labelNotes: 'ملاحظات أو تفاصيل إضافية (اختياري):',
      notesPlaceholder: 'مثال: مكيف اسبلت 24 وحدة سامسونج بحالة ممتازة...',
      condLikeNew: 'ممتازة كالجديدة',
      condGood: 'جيدة جداً ومحافظ عليها',
      condUsed: 'متوسطة الإستعمال',
      condScrap: 'خربانة / معطلة / سكراب',
      resultBadge: 'التقييم التقديري الأولي للشرائح الكاش',
      freeTag: 'فك ونقل مجاني 100%',
      estimateTitle: 'المدى التقديري لسعر الشراء الكاش:',
      currency: 'ريال',
      disclaimer: '* التقييم النهائي والدقيق يتم فور إرسال صور الأثاث أو المعاينة المباشرة في موقعك بالمدينة.',
      summaryCat: 'الصنف المختارة:',
      summaryCond: 'الحالة والعدد:',
      summaryLocation: 'موقع المعاينة:',
      btnWhatsApp: 'إرسال التفاصيل عبر الواتساب فوراً للتقييم',
      btnCallDirect: 'أو اتصل بنا مباشرة للمعاينة: 0531218591',
      modalTitle: 'حاسبة تقييم الأثاث الكاش'
    },
    services: {
      badge: 'خدمات شراء الأثاث بالمدينة المنورة',
      title: 'نشتري جميع أنواع الأثاث والأجهزة والمعدات بأعلى الأسعار',
      subtitle: 'نعرف جيداً القيمة الحقيقية لعفشك وأثاثك المعروض للبيع، لذلك نقدم لك أعلى سعر في السوق بدون بخس مع التكفل التام بكافة مصاريف الفك والنقل.',
      itemsHeader: 'أبرز الأصناف التي نشتريها في هذا القسم:',
      btnInspection: 'اطلب معاينة مجانية: 0531218591',
      btnWhatsApp: 'إرسال صور للواتساب الآن',
      gridTitle: 'جميع أقسام شراء العفش والأثاث المتاحة',
      valuationBadge: 'تثمين ومعاينة كاش',
      categories: [
        {
          id: 'air-conditioners',
          title: 'شراء مكيفات مستعملة بالمدينة',
          shortDesc: 'نشتري جميع أنواع المكيفات (اسبلت، شباك، مركزي، دولابي) وسكراب مع المعاينة والفك المجاني.',
          fullDesc: 'نقدم أفضل الأسعار التنافسية لجميع أنواع المكيفات المستعملة بالمدينة المنورة. سواء كانت المكيفات تعمل بكفاءة عالية أو معطلة وبحاجة إلى صيانة أو كمبروسر محروق، نشتريها بأسعار عادلة ومناسبة فوراً.',
          iconName: 'Wind',
          imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
          itemsList: [
            'مكيفات اسبلت (12, 18, 24, 30, 36 ألف وحدة)',
            'مكيفات شباك من كافة الماركات العالمية والمحلية',
            'أنظمة التكييف المركزي والمخفي والدكت للفلل والمباني',
            'مكيفات دولابية لقاعات الأفراح والمساجد والمطاعم',
            'مكيفات سكراب وخربانة بأسعار معادن وتثمين عادل'
          ],
          features: ['فك احترافي مجاني', 'سيارات نقل جاهزة', 'دفع كاش فوري', 'تثمين عادل بدون بخس']
        },
        {
          id: 'bedrooms',
          title: 'شراء غرف نوم مستعملة',
          shortDesc: 'نشتري غرف النوم الرئيسية، غرف الأطفال، وغرف ايكيا والدواليب بأجود تقييم.',
          fullDesc: 'نمتلك فريقاً من النجارين المحترفين لفك غرف النوم بكل عناية دون إحداث أي خدوش للجدران أو الأرضيات. نشتري الدواليب والأسِرّة والتسريحات والمفارش الفندقية.',
          iconName: 'BedDouble',
          imageUrl: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80',
          itemsList: [
            'غرف نوم كلاسيك ومودرن فاخرة',
            'غرف نوم أطفال وغرف شبابية',
            'غرف نوم وسرائر وتراكيب ايكيا (IKEA)',
            'دواليب وسرائر منفصلة وطاولات تسريحة',
            'مراتب فندقية بجميع المقاسات'
          ],
          features: ['نجارون متخصصون للفك', 'دفع نقدي فور المعاينة', 'نقل مجاني بالكامل']
        },
        {
          id: 'kitchens',
          title: 'شراء مطابخ مستعملة',
          shortDesc: 'نشتري مطابخ الألمنيوم، الكلادينج، الخشب، والأجهزة المدمجة بأعلى السعر.',
          fullDesc: 'المطابخ تتطلب فكاً وتثميناً خاصاً. نقيم المطبخ بناءً على سلامة القطع، جودة الألمنيوم والرخام، ونشتري الأجهزة المدمجة (Built-in) كالأفران والشفاطات.',
          iconName: 'ChefHat',
          imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
          itemsList: [
            'مطابخ ألمنيوم وثقيلة وكلادينج حديثة',
            'مطابخ خشب طبيعي ومودرن',
            'أجهزة مطابخ بلت إن (أفران، شفاطات، ميكروويف)',
            'رخام طبيعي وصناعي سليم',
            'مغاسل واكسسوارات مطابخ'
          ],
          features: ['فنيو فك رخام وألمنيوم', 'إخلاء المكان فوراً', 'أسعار ممتازة']
        },
        {
          id: 'living-rooms',
          title: 'شراء مجالس وكنب وأثاث منزلي',
          shortDesc: 'نشتري الكنب الأمريكي، المجالس العربية، السجاد، والتلفزيونات الشاشات.',
          fullDesc: 'نوفر خدمة شراء المجالس العربية والكنب المودرن والأطقم الجلدية، بالإضافة إلى السجاد والموكيت والشاشات الذكية والأثاث المكتبي والمستلزمات المنزلية.',
          iconName: 'Sofa',
          imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
          itemsList: [
            'مجالس عربية وأطقم كنب كلاسيك ومودرن',
            'شاشات تلفزيون سمارت وأجهزة كهربائية',
            'سجاد وموكيت بحالة جيدة',
            'طاولات طعام وطاولات شاي واستقبال',
            'مستلزمات وديكورات منزلية'
          ],
          features: ['تقييم سريع عبر الصور', 'حمل ونقل فوري', 'دفع كاش']
        },
        {
          id: 'hotels-restaurants',
          title: 'شراء أثاث فنادق ومعدات مطاعم',
          shortDesc: 'تصفية ومصادرة كاملة لمحتويات الفنادق، الشقق الفندقية، المطاعم والكافيهات.',
          fullDesc: 'نمتلك الإمكانيات اللوجستية والمادية لشراء وتصفية الفنادق والمنشآت السياحية والمطاعم بالكامل، بما في ذلك الميني بار، الشاشات، معدات الاستانلس ستيل، وأدوات المطبخ التجاري.',
          iconName: 'Hotel',
          imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
          itemsList: [
            'أثاث وسرائر ومراتب الفنادق والشقق المفروشة',
            'ثلاجات ميني بار وشاشات غرف الفنادق',
            'معدات مطاعم استانلس ستيل وقلايات وأفران',
            'طاولات وكراسي الكافيهات والمطاعم',
            'أنظمة إضاءة وستائر وموكيت فندقي'
          ],
          features: ['قدرة على الشراء بكميات ضخمة', 'عقود تصفية سريعة', 'سيارات ديانات مجهزة']
        },
        {
          id: 'appliances-scrap',
          title: 'شراء أجهزة كهربائية وسكراب',
          shortDesc: 'نشتري الثلاجات، الغسالات، الأفران، والسكراب والحديد والنحاس بأعلى سعر.',
          fullDesc: 'نشتري الأجهزة الكهربائية المنزلية بكل أنواعها، بالإضافة إلى الخردة والسكراب والمعادن (حديد، نحاس، ألمنيوم) بقيم عالية ودفع مباشر.',
          iconName: 'Tv',
          imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
          itemsList: [
            'ثلاجات وفريزرات منزلية وتجارية',
            'غسالات أوتوماتيك وعادية ونشافات',
            'أفران غاز وكهرباء ومايكروويف',
            'سكراب منزلي ومخلفات معادن وخردة',
            'شاشات وأجهزة إلكترونية مستعملة'
          ],
          features: ['توزين وتثمين دقيق', 'استلام من باب المنزل', 'دفع فوري']
        }
      ]
    },
    whyUs: {
      badge: 'مميزات محلات المدينة للأثاث المستعمل بالمدينة المنورة',
      title: 'لماذا نحن الخيار الأفضل لشراء أثاثك المستعمل بالمدينة؟',
      subtitle: 'نلتزم التزاماً كاملاً بالأمانة، السرعة، والتقييم العادل الذي يرضي عملاءنا في جميع أحياء المدينة المنورة.',
      card1Title: 'أعلى تقييم ودفع كاش فوري',
      card1Desc: 'نعطيك السعر المستحق والأعلى في حراج أثاث المدينة المنورة بدون بخس، ويتم تسليمك المبلغ كاش فوراً قبل الفك والنقل.',
      card2Title: 'فك ونقل مجاني 100%',
      card2Desc: 'نتحمل كافة مصاريف الفك والتحميل والنقل بدياناتنا الخاصة، بدون أي ريال كرسوم إضافية عليك.',
      card3Title: 'فنيون ونجارون محترفون',
      card3Desc: 'فريق عمل متمرس يمتلك أدوات حديثة لفك غرف النوم والمطابخ والمكيفات دون إحداث أية فوضى أو خدوش بالمنزل.',
      card4Title: 'سرعة استجابة على مدار 24 ساعة',
      card4Desc: 'نصلك في أسرع وقت ممكن لأي حي بالمدينة المنورة فور تواصلك معنا عبر الهاتف أو الواتساب.',
      guaranteeText: 'خدمة مضمونة بالكامل',
      bannerTitle: 'تصفية شاملة لشقق العزاب، أثاث الفنادق، والشركات بالكامل',
      bannerSub: 'شراء كافة المحتويات كاش دفعة واحدة بأسرع وقت بالمدينة المنورة.',
      btnCall: 'اتصل الآن: 0531218591'
    },
    steps: {
      badge: 'خطوات عملية الشراء البسيطة',
      title: 'كيف تبيع أثاثك المستعمل في 4 خطوات سهلة وسريعة؟',
      subtitle: 'نوفر عليك عناء البحث والنقل. اتصل بنا وسيتولى فريقنا كل التفاصيل من المعاينة وحتى تحميل العفش.',
      step1Title: 'التواصل أو إرسال الصور',
      step1Desc: 'اتصل بنا على 0531218591 أو أرسل صور أثاثك عبر الواتساب للتقييم الأولي.',
      step2Title: 'المعاينة والتثمين المباشر',
      step2Desc: 'يصلك مندوبنا المختص في موقعك بأي حي بالمدينة المنورة لمعاينة الأثاث بدقة.',
      step3Title: 'استلام المبلغ كاش فوراً',
      step3Desc: 'يتم الاتفاق وتسليمك كامل المبلغ نقداً وقبل البدء في تحريك أية قطعة أثاث.',
      step4Title: 'الفك والنقل المجاني',
      step4Desc: 'يتولى فريقنا الفني والنجارون فك ونقل الأثاث بدياناتنا المجهزة بدون رسوم عليك.'
    },
    coverage: {
      badge: 'الأحياء والتغطية بالمدينة المنورة',
      title: 'تغطية شاملة لجميع أحياء ومناطق المدينة المنورة وضواحيها',
      subtitle: 'لدينا سيارات ديانات متجولة وفريق عمل متواجد 24/7 في كافة أحياء المدينة للوصول إليك في أسرع وقت ممكن.',
      labelSelect: 'اختر حيك للتحقق من سرعة وصول مندوبنا:',
      statusBadge: 'مندوبنا متواجد الآن بـ',
      statusTitle: 'جاهزون للمعاينة الفورية ودفع الكاش بـ',
      statusDesc: 'يتولى الفنيون فك ونقل الأثاث بديانتنا المجهزة فور الاتفاق وبدون أي رسوم على العميل.',
      btnCallRep: 'اتصل بمندوب',
      btnWhatsAppRep: 'واتساب المندوب'
    },
    testimonials: {
      badge: 'آراء وتجارب العملاء بالمدينة',
      title: 'ماذا يقول عملاؤنا بعد بيع أثاثهم المستعمل؟',
      subtitle: 'تجارب حقيقية لأهالي المدينة المنورة الذين استمتعوا بدمث التعامل، التقييم العادل، والدفع الكاش المباشر.',
      list: [
        {
          id: '1',
          name: 'د. نورة السندي',
          rating: 5,
          role: 'حي شوران',
          district: 'حي شوران - المدينة المنورة',
          comment: 'كنت مترددة في بيع أثاثي لأنه مستعمل فترة، لكنهم تعاملوا باحترافية عالية واحترموا كل القطع وقدّموا سعر مرضي جداً وقاموا بالفك والنقل بكل سهولة. أشكرهم على المصداقية.',
          avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80'
        },
        {
          id: '2',
          name: 'أ. ضحي المطيري',
          rating: 5,
          role: 'حي العزيزية',
          district: 'حي العزيزية - المدينة المنورة',
          comment: 'بصراحة خدمة ممتازة وسريعة. جاوني البيت في نفس اليوم وفحصوا مكيفات وغرفة النوم ودفعوا المبلغ كاش فوراً قبل التحميل. التعامل راقٍ وما واجهت أي تعقيدات.',
          avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
        },
        {
          id: '3',
          name: 'أمجد الجهني',
          rating: 5,
          role: 'حي الهجرة',
          district: 'حي الهجرة - المدينة المنورة',
          comment: 'شركة محترفة جداً في شراء الأثاث والمطابخ المستعملة بالمدينة المنورة. التزام تام بالمواعيد، وضوح وتقييم ممتاز والدفع كاش. أقدم لهم كل الشكر والتوصية.',
          avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'
        }
      ]
    },
    faq: {
      badge: 'الأسئلة الشائعة',
      title: 'إجابات عن أهم تساؤلاتك حول شراء الأثاث بالمدينة',
      subtitle: 'جمعنا لك الإجابات الشافية عن آلية النقل والفك المجاني والتثمين والدفع الكاش.',
      moreQuestions: 'هل لديك سؤال آخر لم تجد إجابته هنا؟',
      moreQuestionsSub: 'فريق خدمة العملاء متواجد على مدار 24 ساعة للإجابة عن أية استفسارات فوراً.',
      btnCallHelp: 'تواصل معنا عبر الهاتف: 0531218591',
      items: [
        {
          question: 'هل خدمة الفك والنقل مجانية عند بيع الأثاث المستعمل؟',
          answer: 'نعم 100%! نحن نوفر فنيين ونجارين متمرسين لفك الأثاث والمكيفات والمطابخ، ونحملها في سياراتنا (الديانات) وننقلها دون تحميلك أي ريال واحد كرسوم فك أو نقل.'
        },
        {
          question: 'هل تشترون المكيفات حتّى لو كانت معطلة أو سكراب؟',
          answer: 'نعم، نشتري كافة أنواع المكيفات (الاسبلت والشباك والمركزي والدولابي)، سواء كانت تعمل بامتياز أو بها عطل أو احتراق في الكومبروسر، ونحدد السعر العادل بحسب حالتها ونوعها.'
        },
        {
          question: 'كيف يتم تحديد سعر وتقييم الأثاث المستعمل؟',
          answer: 'نرسل مندوباً متخصصاً لمعاينة الأثاث مجاناً في موقعك بالمدينة المنورة، أو يمكنك إرسال صور الأثاث عبر الواتساب (0531218591) لتحصل على تثمين فوري بناءً على النظافة، العمر، ونوع الخامات.'
        },
        {
          question: 'متى يتم دفع المبلغ المتفق عليه؟',
          answer: 'يتم تسليمك كامل المبلغ نقداً (كاش فوري) أو عبر التحويل البنكي فور الاتفاق وقبل البدء بعملية فك الأثاث أو تحميله في السيارات.'
        },
        {
          question: 'هل تشترون أثاث الفنادق والمطاعم والشقق المفروشة؟',
          answer: 'نعم، نمتلك الإمكانيات الكبيرة لتصفية وشراء أثاث الفنادق بالكامل، الشقق الفندقية، معدات المطاعم الكافيهات، الأجهزة الكهربائية، والسكراب بالمدينة المنورة.'
        },
        {
          question: 'ما هي الأحياء التي تغطونها في المدينة المنورة؟',
          answer: 'نغطي كافة أحياء ومناطق المدينة المنورة وضواحيها (العزيزية، شوران، الرانوناء، الهجرة، قباء، باقدو، طريق المطار، الغابة، العاقول، الأزهري، الجرف، سلطانة، وغيرها).'
        },
        {
          question: 'هل يمكنني التواصل معكم في أي وقت؟',
          answer: 'نعم! خدمتنا متاحة على مدار 24 ساعة طوال أيام الأسبوع. يمكنك الاتصال بنا المباشر أو إرسال رسالة عبر الواتساب على الرقم 0531218591 وسنرد عليك فوراً.'
        }
      ]
    },
    contact: {
      badge: 'أرسل طلبك الآن',
      title: 'تواصل معنا لطلب معاينة كاش مجانية في موقعك',
      subtitle: 'ادخل بياناتك وسيتواصل معك مندوبنا فوراً لتحديد موعد المعاينة ودفع الكاش.',
      labelName: 'الاسم الكامل:',
      namePlaceholder: 'مثال: عبدالمجيد الحربي',
      labelPhone: 'رقم الجوال للتواصل:',
      labelDistrict: 'الحي بالمدينة المنورة:',
      labelItems: 'الأثاث أو الأجهزة المراد بيعها:',
      itemsPlaceholder: 'أذكر القطع مثل: 2 مكيف اسبلت 24 + غرفة نوم مودرن + مطبخ ألمنيوم...',
      btnSubmit: 'إرسال الطلب عبر الواتساب فوراً',
      successTitle: 'تم إرسال طلبك بنجاح!',
      successDesc: 'تم توجيه طلبك عبر الواتساب، وسيتواصل معك مندوبنا في أسرع وقت.',
      btnNewRequest: 'إرسال طلب جديد',
      directTitle: 'معلومات الاتصال المباشر',
      directPhone: 'الاتصال المباشر:',
      directWhatsApp: 'مراسلة الواتساب 24/7:',
      directLocation: 'مقر المعاينة والانطلاق:',
      directLocationSub: 'حراج المدينة المنورة - طريق عثمان بن عفان',
      directHours: 'أوقات العمل والمعاينة:',
      directHoursSub: 'على مدار 24 ساعة طوال أيام الأسبوع'
    },
    floating: {
      callTooltip: 'اتصل بنا: 0531218591',
      waTooltip: 'واتساب مباشر لتشخيص وصور الأثاث'
    },
    footer: {
      aboutText: 'محلات المدينة للأثاث المستعمل (Madinah Used Furniture) المتخصصة في شراء وتثمين كافة أنواع الأثاث المستعمل، المكيفات، غرف النوم، المطابخ، ومعدات الفنادق والمطاعم والسكراب بالمدينة المنورة بأعلى الأسعار كاش فوري.',
      freeTag: 'فك ونقل مجاني 100% في كافة الأحياء',
      linksTitle: 'استكشف الموقع',
      servicesTitle: 'أقسام الشراء الرئيسية',
      contactTitle: 'تواصل معنا مباشرة',
      directCall: '0531218591',
      directWa: 'واتساب: 0531218591',
      rights: '© 2026 جميع الحقوق محفوظة - محلات المدينة للأثاث المستعمل (Madinah Used Furniture) بالمدينة المنورة.',
      guarantee: 'خدمة معتمدة وسريعة 100%'
    }
  },
  en: {
    dir: 'ltr',
    topAnnouncement: {
      location: 'Medina Coverage & All Neighborhoods',
      inspection: '24/7 Cash Inspection & Evaluation Service',
      freeRemoval: '100% Free Disassembly & Transport'
    },
    header: {
      brandName: 'Madinah Used Furniture',
      brandSub: 'Top prices in Medina Haraj',
      navHome: 'Home',
      navQuick: 'Quick Access',
      navServices: 'Services',
      navCalculator: 'Valuation Calculator',
      navWhyUs: 'Why Us?',
      navCoverage: 'Neighborhoods',
      navFAQ: 'FAQs',
      navContact: 'Contact Us',
      btnValuation: 'Get Cash Offer',
      btnCall: '0531218591',
      langToggle: 'العربية'
    },
    hero: {
      badge: 'Certified #1 Store for Buying Used Furniture in Medina - Madinah Used Furniture',
      titlePart1: 'Buying Used Furniture',
      titlePart2: 'in Medina at Highest Instant Cash Price',
      desc: 'The best and fastest service to sell your used furniture, air conditioners, kitchens, and bedroom sets in Medina at top market evaluation. We reach you anywhere in Medina with free expert disassembly, transport, and instant cash payment on the spot.',
      cashPayment: 'Instant Cash Payment',
      cashSub: 'Paid before loading',
      freeRemoval: 'Free Disassembly & Transport',
      freeRemovalSub: 'Zero extra cost to you',
      topValuation: 'Highest Valuation',
      topValuationSub: 'Fair & honest pricing',
      service247: '24/7 Availability',
      service247Sub: 'Covering all Medina districts',
      btnCallNow: 'Call Us Now: 0531218591',
      btnWhatsAppPhotos: 'Send Furniture Photos on WhatsApp',
      btnTryCalculator: 'Try our free interactive valuation calculator here',
      cardHeadline: 'We Buy Bedrooms, ACs, Kitchens & Living Sets at Top Rates',
      cardSub: 'Instant on-site evaluation in all Medina districts (Al-Aziziyah, Shuran, Al-Ranonah, Al-Hijrah, Quba...)',
      trustedRating: 'Excellent Valuation & 100% Satisfaction',
      experienceBadge: '15+ Years Experience',
      experienceSub: 'In Medina Furniture Market & Haraj'
    },
    quickNav: {
      badge: 'Quick Category Navigation',
      title: 'Select what you want to sell or enquire about',
      phoneNumTitle: 'Furniture Buying Numbers',
      phoneNumSub: '0531218591',
      harajTitle: 'Haraj Furniture Clearance',
      harajSub: 'Medina Haraj & Clearance',
      assocTitle: 'Furniture Association',
      assocSub: 'Eviction & Furniture Purchase',
      acTitle: 'Buy Used ACs',
      acSub: 'Split, Window, Central',
      kitchensTitle: 'Buy Used Kitchens',
      kitchensSub: 'Aluminum, Cladding, Wood',
      bedroomTitle: 'Buy Bedroom Sets',
      bedroomSub: 'Complete sets & Wardrobes',
      btnCall: 'Call Us Now: 0531218591'
    },
    calculator: {
      title: 'Used Furniture Valuation Calculator in Medina',
      subtitle: 'Select your item details and condition for an instant cash estimate!',
      labelCategory: '1. Select Category of Furniture or Appliances:',
      labelCondition: '2. General Item Condition:',
      labelQuantity: '3. Quantity / Units:',
      labelDistrict: '4. District in Medina:',
      labelNotes: 'Additional notes or details (optional):',
      notesPlaceholder: 'E.g.: 24,000 BTU Samsung Split AC in excellent condition...',
      condLikeNew: 'Like New (Excellent)',
      condGood: 'Very Good (Well Kept)',
      condUsed: 'Moderate (Used)',
      condScrap: 'Broken / Scrap',
      resultBadge: 'Estimated Cash Purchase Range',
      freeTag: '100% Free Removal & Transport',
      estimateTitle: 'Estimated Instant Cash Purchase Value:',
      currency: 'SAR',
      disclaimer: '* Final exact offer is provided upon receiving photos on WhatsApp or direct on-site inspection.',
      summaryCat: 'Selected Item:',
      summaryCond: 'Condition & Quantity:',
      summaryLocation: 'Inspection Location:',
      btnWhatsApp: 'Send Details via WhatsApp for Instant Offer',
      btnCallDirect: 'Or Call Us Directly for Inspection: 0531218591',
      modalTitle: 'Cash Furniture Valuation Calculator'
    },
    services: {
      badge: 'Furniture Buying Services in Medina',
      title: 'We Buy All Types of Furniture, Appliances & Equipment at Top Rates',
      subtitle: 'We recognize the true value of your pre-owned items. We offer the highest prices in Medina without undervaluation, covering all disassembly and shipping expenses.',
      itemsHeader: 'Main items we buy in this category:',
      btnInspection: 'Request Free Inspection: 0531218591',
      btnWhatsApp: 'Send Photos on WhatsApp Now',
      gridTitle: 'All Available Furniture Buying Categories',
      valuationBadge: 'Cash Evaluation & Removal',
      categories: [
        {
          id: 'air-conditioners',
          title: 'Buying Used ACs in Medina',
          shortDesc: 'We buy all AC types (Split, Window, Central, Standing) and scrap ACs with free removal.',
          fullDesc: 'Offering top competitive prices for all used air conditioners in Medina. Whether fully functional, broken, or with burnt compressors, we buy them for fair cash immediately.',
          iconName: 'Wind',
          imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
          itemsList: [
            'Split AC units (12k, 18k, 24k, 30k, 36k BTU)',
            'Window ACs of all global and local brands',
            'Central, concealed, and duct AC systems for villas & buildings',
            'Standing tower ACs for halls, mosques & restaurants',
            'Scrap & non-working AC units evaluated by metal value'
          ],
          features: ['Free expert disassembly', 'Equipped trucks ready', 'Instant cash payment', 'Honest evaluation']
        },
        {
          id: 'bedrooms',
          title: 'Buying Used Bedroom Sets',
          shortDesc: 'We buy master bedrooms, kids rooms, IKEA sets, and wardrobes at best rates.',
          fullDesc: 'Our skilled carpenters dismantle bedroom sets carefully without scratching walls or flooring. We buy wardrobes, beds, dressers, and hotel mattresses.',
          iconName: 'BedDouble',
          imageUrl: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80',
          itemsList: [
            'Luxury classic & modern master bedrooms',
            'Children & youth bedroom sets',
            'IKEA bedroom units, beds & wardrobes',
            'Standalone wardrobes, beds & vanity tables',
            'Hotel mattresses of all dimensions'
          ],
          features: ['Specialized carpenters for removal', 'Cash paid on spot', '100% Free transport']
        },
        {
          id: 'kitchens',
          title: 'Buying Used Kitchens',
          shortDesc: 'We buy aluminum, cladding, wooden kitchens, and built-in appliances at top rates.',
          fullDesc: 'Kitchens require careful disassembly and valuation. We evaluate kitchens based on unit condition, aluminum/marble quality, and buy built-in ovens and hoods.',
          iconName: 'ChefHat',
          imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
          itemsList: [
            'Heavy aluminum & modern cladding kitchens',
            'Natural wood & modern style kitchens',
            'Built-in kitchen appliances (ovens, hoods, microwaves)',
            'Intact natural & synthetic marble counters',
            'Kitchen sinks & stainless fittings'
          ],
          features: ['Marble & aluminum technicians', 'Immediate space clearance', 'Great cash rates']
        },
        {
          id: 'living-rooms',
          title: 'Buying Living Sets & Home Furniture',
          shortDesc: 'We buy American sofas, Arabic majlis sets, carpets, and Smart TVs.',
          fullDesc: 'We buy Arabic majlis, modern sofa sets, leather lounge chairs, carpets, smart TV screens, office furniture, and home decor items.',
          iconName: 'Sofa',
          imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
          itemsList: [
            'Arabic majlis & classic/modern sofa sets',
            'Smart TV screens & household electronics',
            'Quality rugs and carpets',
            'Dining tables, coffee tables & reception sets',
            'Home accessories & decorative pieces'
          ],
          features: ['Quick photo valuation', 'Immediate loading & removal', 'Instant cash']
        },
        {
          id: 'hotels-restaurants',
          title: 'Buying Hotel & Restaurant Equipment',
          shortDesc: 'Complete clearance & purchase of hotels, furnished apartments, and restaurant gear.',
          fullDesc: 'We have full financial and logistical capabilities to liquidate and purchase entire hotel contents, minibars, TV screens, stainless steel restaurant kitchen gear, and cafe furniture.',
          iconName: 'Hotel',
          imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
          itemsList: [
            'Hotel beds, mattresses & room furniture',
            'Minibar fridges & hotel room TV screens',
            'Stainless steel commercial kitchen equipment, fryers, ovens',
            'Cafe & restaurant dining tables and chairs',
            'Lighting systems, curtains & hotel carpeting'
          ],
          features: ['Bulk purchase capability', 'Fast liquidation contracts', 'Equipped transport trucks']
        },
        {
          id: 'appliances-scrap',
          title: 'Buying Appliances & Scrap Metal',
          shortDesc: 'We buy fridges, washing machines, gas stoves, scrap iron, copper & aluminum.',
          fullDesc: 'We purchase all types of home appliances, scrap metals (iron, copper, aluminum) at competitive weight pricing with direct payment.',
          iconName: 'Tv',
          imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
          itemsList: [
            'Home & commercial refrigerators and freezers',
            'Automatic washing machines, dryers & washers',
            'Gas stoves, electric ovens & microwaves',
            'Household scrap, metal waste & junk items',
            'Used screens and electronic devices'
          ],
          features: ['Accurate weighing & valuation', 'Doorstep pickup', 'On-spot cash']
        }
      ]
    },
    whyUs: {
      badge: 'Madinah Used Furniture Advantages in Medina',
      title: 'Why Are We the Best Choice for Selling Your Used Furniture in Medina?',
      subtitle: 'We are committed to honesty, speed, and fair pricing that satisfies all our clients across Medina districts.',
      card1Title: 'Highest Valuation & Instant Cash',
      card1Desc: 'We offer the true top price in Medina Haraj without undervaluation, paid in full cash before disassembly.',
      card2Title: '100% Free Disassembly & Transport',
      card2Desc: 'We cover all dismantling, loading, and shipping expenses with our own trucks at zero cost to you.',
      card3Title: 'Professional Carpenters & Techs',
      card3Desc: 'Experienced team equipped with modern tools to dismantle bedrooms, kitchens, and ACs cleanly without damaging walls or floors.',
      card4Title: 'Fast 24/7 Response',
      card4Desc: 'We reach any neighborhood in Medina quickly after your phone call or WhatsApp message.',
      guaranteeText: '100% Guaranteed Service',
      bannerTitle: 'Full Liquidations for Apartments, Hotels & Offices',
      bannerSub: 'Buying complete contents in one lump-sum instant cash payment in Medina.',
      btnCall: 'Call Now: 0531218591'
    },
    steps: {
      badge: 'Simple Purchase Steps',
      title: 'How to Sell Your Used Furniture in 4 Easy Steps?',
      subtitle: 'No hassle of searching or transporting. Contact us and our team handles everything from evaluation to loading.',
      step1Title: 'Contact or Send Photos',
      step1Desc: 'Call 0531218591 or send photos of your furniture via WhatsApp for initial evaluation.',
      step2Title: 'On-Site Inspection & Pricing',
      step2Desc: 'Our representative arrives at your location anywhere in Medina to inspect items closely.',
      step3Title: 'Receive Instant Cash Payment',
      step3Desc: 'Agreement is reached and full cash is handed to you before moving any item.',
      step4Title: 'Free Disassembly & Transport',
      step4Desc: 'Our technical team & carpenters dismantle and load the furniture into our trucks for free.'
    },
    coverage: {
      badge: 'Medina Neighborhood Coverage',
      title: 'Full Coverage Across All Medina Districts & Surrounding Areas',
      subtitle: 'Equipped trucks and mobile reps available 24/7 in all Medina districts to reach your location rapidly.',
      labelSelect: 'Select your district to check rep arrival speed:',
      statusBadge: 'Our representative is active in',
      statusTitle: 'Ready for instant on-site inspection & cash payment in',
      statusDesc: 'Our technicians handle disassembly and removal with equipped trucks upon agreement for free.',
      btnCallRep: 'Call District Rep',
      btnWhatsAppRep: 'WhatsApp District Rep'
    },
    testimonials: {
      badge: 'Customer Reviews in Medina',
      title: 'What Do Our Clients Say After Selling Their Furniture?',
      subtitle: 'Real reviews from Medina residents who enjoyed fair valuation, polite service, and instant cash.',
      list: [
        {
          id: '1',
          name: 'Dr. Noora Al-Sindi',
          rating: 5,
          role: 'Shuran District',
          district: 'Shuran District - Medina',
          comment: 'I was hesitant to sell my used furniture, but they handled everything professionally, respected each item, offered a very satisfying price, and dismantled it easily. Thank you for your honesty.',
          avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80'
        },
        {
          id: '2',
          name: 'Doha Al-Mutairi',
          rating: 5,
          role: 'Al-Aziziyah District',
          district: 'Al-Aziziyah District - Medina',
          comment: 'Excellent and fast service! They came to my home the same day, inspected my ACs and bedroom, and paid cash on the spot before loading. Very respectful interaction.',
          avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
        },
        {
          id: '3',
          name: 'Amjad Al-Juhani',
          rating: 5,
          role: 'Al-Hijrah District',
          district: 'Al-Hijrah District - Medina',
          comment: 'Very professional company for buying used furniture and kitchens in Medina. Strict punctuality, clear communication, top cash offer. Highly recommended!',
          avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'
        }
      ]
    },
    faq: {
      badge: 'Frequently Asked Questions',
      title: 'Answers to Your Questions About Furniture Buying in Medina',
      subtitle: 'Clear answers regarding free disassembly, transport, valuation, and instant cash payment.',
      moreQuestions: 'Have another question not listed here?',
      moreQuestionsSub: 'Our customer service team is available 24/7 to answer all inquiries immediately.',
      btnCallHelp: 'Call Us Directly: 0531218591',
      items: [
        {
          question: 'Is disassembly and transport really 100% free?',
          answer: 'Yes, 100%! We provide experienced carpenters and technicians to dismantle furniture, ACs, and kitchens, loading them into our trucks with zero fees charged to you.'
        },
        {
          question: 'Do you buy non-working or scrap ACs?',
          answer: 'Yes, we buy all types of ACs (Split, Window, Central, Standing), whether fully working or broken with burnt compressors, pricing them fairly based on condition.'
        },
        {
          question: 'How is the used furniture price evaluated?',
          answer: 'We send a specialist to inspect items at your location in Medina for free, or you can send photos via WhatsApp (0531218591) for an instant estimate based on quality, age, and condition.'
        },
        {
          question: 'When is the payment made?',
          answer: 'The full agreed amount is paid to you in instant cash (or bank transfer) immediately upon agreement, before any disassembly or loading begins.'
        },
        {
          question: 'Do you buy hotel, restaurant, or furnished apartment furniture?',
          answer: 'Yes, we have full logistical capacity to liquidate and purchase complete hotel contents, apartment furniture, restaurant kitchen equipment, appliances, and scrap metal in Medina.'
        },
        {
          question: 'Which neighborhoods do you cover in Medina?',
          answer: 'We cover all Medina districts and suburbs (Al-Aziziyah, Shuran, Al-Ranonah, Al-Hijrah, Quba, Baqdo, Airport Road, Al-Ghabah, Al-Aqool, Al-Azhari, Al-Jurf, Sultanah, etc.).'
        },
        {
          question: 'Can I contact you at any time?',
          answer: 'Yes! Our service is available 24 hours a day, 7 days a week. You can call us directly or send a WhatsApp message to 0531218591 and we will respond immediately.'
        }
      ]
    },
    contact: {
      badge: 'Send Your Request Now',
      title: 'Contact Us to Request a Free On-Site Cash Inspection',
      subtitle: 'Enter your details and our representative will contact you immediately to schedule inspection and cash payment.',
      labelName: 'Full Name:',
      namePlaceholder: 'E.g.: Abdulmajeed Al-Harbi',
      labelPhone: 'Phone Number:',
      labelDistrict: 'District in Medina:',
      labelItems: 'Furniture / Items to Sell:',
      itemsPlaceholder: 'Mention items e.g.: 2 Split ACs + Modern Bedroom + Aluminum Kitchen...',
      btnSubmit: 'Send Request via WhatsApp Now',
      successTitle: 'Request Sent Successfully!',
      successDesc: 'Your request was sent via WhatsApp, and our representative will reach out shortly.',
      btnNewRequest: 'Send Another Request',
      directTitle: 'Direct Contact Information',
      directPhone: 'Direct Phone Call:',
      directWhatsApp: '24/7 WhatsApp Chat:',
      directLocation: 'Operating Headquarters:',
      directLocationSub: 'Haraj Medina, Uthman Ibn Affan Road',
      directHours: 'Operating Hours:',
      directHoursSub: '24 Hours / 7 Days a Week'
    },
    floating: {
      callTooltip: 'Call Us: 0531218591',
      waTooltip: 'Direct WhatsApp for Photo Evaluation'
    },
    footer: {
      aboutText: 'Madinah Used Furniture is the #1 certified company specialized in evaluating and buying used furniture, ACs, bedroom sets, kitchens, hotel gear, restaurant equipment, and scrap in Medina at top instant cash rates.',
      freeTag: '100% Free Disassembly & Transport in All Districts',
      linksTitle: 'Explore Site',
      servicesTitle: 'Main Buying Categories',
      contactTitle: 'Contact Us Directly',
      directCall: '0531218591',
      directWa: 'WhatsApp: 0531218591',
      rights: '© 2026 All Rights Reserved - Madinah Used Furniture Buying Stores in Medina.',
      guarantee: '100% Fast & Certified Service'
    }
  }
};
