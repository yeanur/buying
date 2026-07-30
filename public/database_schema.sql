-- MySQL Database Schema & Initial Data for Madinah Used Furniture Website
-- Import this SQL file directly into phpMyAdmin or MySQL Workbench

SET FOREIGN_KEY_CHECKS = 0;

-- 1. Site Settings Table
DROP TABLE IF EXISTS `site_settings`;
CREATE TABLE `site_settings` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `companyName` VARCHAR(255) NOT NULL,
  `phoneNumber` VARCHAR(50) NOT NULL,
  `phoneInt` VARCHAR(50) NOT NULL,
  `whatsappUrl` TEXT NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `logoUrl` LONGTEXT,
  `heroImageUrl` LONGTEXT,
  `facebookUrl` TEXT,
  `youtubeUrl` TEXT,
  `xUrl` TEXT,
  `instagramUrl` TEXT,
  `instagramHandle` VARCHAR(100),
  `instagramFollowers` VARCHAR(50),
  `instagramPostsCount` VARCHAR(50),
  `developerCredit` VARCHAR(255),
  `isMaintenanceMode` TINYINT(1) DEFAULT 0,
  `maintenanceMessage` TEXT,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `site_settings` (`id`, `companyName`, `phoneNumber`, `phoneInt`, `whatsappUrl`, `email`, `logoUrl`, `heroImageUrl`, `facebookUrl`, `youtubeUrl`, `xUrl`, `instagramUrl`, `instagramHandle`, `instagramFollowers`, `instagramPostsCount`, `developerCredit`, `isMaintenanceMode`, `maintenanceMessage`) 
VALUES (1, 'محلات المدينة للأثاث المستعمل', '0531218591', '966531218591', 'https://wa.me/966531218591', 'Info@madinahusedfurniture.com', '', 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=82&fm=webp', 'https://www.facebook.com/shiraalathath', 'https://www.youtube.com/@buysfurnitures', 'https://x.com/furnituresbuy', 'https://www.instagram.com/buysfurniture/', 'buysfurniture', '2,644', '878', 'Crafted by Kodaru', 0, 'الموقع قيد الصيانة حالياً لتقديم خدمة أفضل وميزات جديدة. سنعود قريباً!');

-- 2. Services Table
DROP TABLE IF EXISTS `services`;
CREATE TABLE `services` (
  `id` VARCHAR(100) PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `shortDescription` TEXT NOT NULL,
  `iconName` VARCHAR(100) NOT NULL,
  `fullDescription` LONGTEXT,
  `imageUrl` LONGTEXT,
  `extraData` LONGTEXT,
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `services` (`id`, `title`, `shortDescription`, `iconName`, `fullDescription`, `imageUrl`, `extraData`) VALUES
('air-conditioners', 'شراء مكيفات مستعملة بالمدينة المنورة', 'نشتري جميع أنواع المكيفات (اسبلت، شباك، مركزي، دولابي) وسكراب مع المعاينة والفك المجاني بأعلى سعر كاش.', 'Wind', 'تعد شركتنا الرائدة في شراء مكيفات مستعملة بالمدينة المنورة، من افضل الشركات حيث نقدم أعلى الأسعار التنافسية وخدمة تقييم احترافية وسريعة.', 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80', '{"shortDesc":"نشتري جميع أنواع المكيفات (اسبلت، شباك، مركزي، دولابي) وسكراب مع المعاينة والفك المجاني بأعلى سعر كاش.","fullDesc":"تعد شركتنا الرائدة في شراء مكيفات مستعملة بالمدينة المنورة، من افضل الشركات حيث نقدم أعلى الأسعار التنافسية وخدمة تقييم احترافية وسريعة.","detailedDesc":"نوفر خدمات شراء وتصفية شاملة لجميع موديلات وأنواع أجهزة التكييف بكافة حالاتها:","middleText":"هناك الكثير من الشركات التي تقدم خدمة شراء المكيفات المستعملة بالمدينة المنورة وتقوم بوضع أسعار قليلة جداً مقابل شراء المكيفات المستعملة بحجة أنها لا تعمل وتم استعمالها لفترة كبيرة ولكننا لا نشبه هذه الشركات بل نقدم أفضل الأسعار مقابل المكيفات السكراب والخربانة.","concludingText":"إذا كنت تبحث عن شركة موثوقة لشراء المكيفات المستعملة بالمدينة المنورة والتخلص من الأجهزة القديمة بأسهل طريقة وأعلى عائد مالي، فنحن خيارك المثالي.","features":["فك احترافي مجاني","سيارات نقل جاهزة","دفع كاش فوري","تثمين عادل بدون بخس"],"itemsList":["مكيفات اسبلت (12, 18, 24, 30, 36 ألف وحدة)","مكيفات شباك من كافة الماركات العالمية والمحلية","أنظمة التكييف المركزي والمخفي والدكت للفلل والمباني","مكيفات دولابية لقاعات الأفراح والمساجد والمطاعم","مكيفات سكراب وخربانة بأسعار معادن وتثمين عادل"],"numberedPoints":["نشتري مكيفات الاسبليت بمختلف القدرات (12 ألف، 18 ألف، 24 ألف وحدة، وأعلى) ومن جميع الماركات العالمية والمحلية، سواء كانت تعمل بكفاءة أو تحتاج إلى صيانة.","شراء مكيفات الشباك بكافة حالاتها، ونقدم فيها أفضل الأسعار نظراً للطلب المستمر عليها.","نشتري أنظمة التكييف المركزي، التكييف المخفي، ومكيفات الدكت من الفلل، المجمعات، والمباني التجارية التي يتم تجديدها أو هدمها.","شراء المكيفات الدولابية ذات القدرات الكبيرة المستعملة في المساجد، قاعات الأفراح، المطاعم، والمقاهي."],"galleryImages":["https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=800&q=80"],"icon":"Wind","iconName":"Wind"}'),

('bedrooms', 'شراء غرف نوم مستعملة بالمدينة المنورة', 'نشتري غرف النوم الرئيسية، غرف الأطفال، وغرف ايكيا والدواليب والأسِرّة بأجود تقييم.', 'BedDouble', 'شراء غرف نوم بالمدينة المنورة سواء كانت غرفاً رئيسية فاخرة، أو غرف أطفال، أو غرف نوم ايكيا. نحن نقدر جودة الأخشاب ونظافة الموديلات.', 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80', '{"shortDesc":"نشتري غرف النوم الرئيسية، غرف الأطفال، وغرف ايكيا والدواليب والأسِرّة بأجود تقييم.","fullDesc":"شراء غرف نوم بالمدينة المنورة سواء كانت غرفاً رئيسية فاخرة، أو غرف أطفال، أو غرف نوم ايكيا. نحن نقدر جودة الأخشاب ونظافة الموديلات.","detailedDesc":"لدينا فنيين محترفون يقومون بفك الغرف بأدوات حديثة تحمي أرضيات وجدران منزلك.","middleText":"كما أننا نشتري أثاث مكتبي مستعمل - مكيفات مستعملة - غرف نوم مستعملة - أثاث فندقي مستعمل - مجالس مستعملة - مطابخ مستعملة.","concludingText":"جدد أثاث منزلك بسهولة واكسب أعلى قيمة لغرفة نومك القديمة مع محلات قيصر مارت بالمدينة المنورة.","features":["نجارون متخصصون للفك","دفع نقدي فور المعاينة","نقل مجاني بالكامل"],"itemsList":["غرف نوم كلاسيك ومودرن فاخرة","غرف نوم أطفال وغرف شبابية","غرف نوم وسرائر وتراكيب ايكيا (IKEA)","دواليب وسرائر منفصلة وطاولات تسريحة","مراتب فندقية بجميع المقاسات"],"numberedPoints":["نقوم بشراء جميع غرف النوم المستعملة الكلاسيك والمودرن وشراء الاثاث المستعمل بأسعار مناسبة.","نقوم بتقديم أفضل الأسعار للعميل مع سرعة التنفيذ وإرسال السيارات على الفور.","شركة شراء الاثاث المستعمل بالمدينة المنورة تعتبر وجهة موثوقة للأفراد."],"galleryImages":["https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1540518614846-7ede433c5172?auto=format&fit=crop&w=800&q=80"],"icon":"BedDouble","iconName":"BedDouble"}'),

('kitchens', 'شراء مطابخ مستعملة بالمدينة المنورة', 'نشتري مطابخ الألمنيوم، الكلادينج، الخشب، والأجهزة المدمجة بأعلى السعر.', 'ChefHat', 'تلتزم شركة شراء الاثاث المستعمل بالمدينة المنورة بعدم تكلفة العميل أية نفقات زائدة أو تكاليف طائلة في مقابل المعاينة وتقييم قطع الأثاث.', 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80', '{"shortDesc":"نشتري مطابخ الألمنيوم، الكلادينج، الخشب، والأجهزة المدمجة بأعلى السعر.","fullDesc":"تلتزم شركة شراء الاثاث المستعمل بالمدينة المنورة بعدم تكلفة العميل أية نفقات زائدة.","detailedDesc":"إذا كنت تبحث عن الطريقة الأمثل للتخلص من الأثاث المستعمل أو ترغب في بيع القطع القديمة بأسعار جيدة.","middleText":"كما أننا نشتري أثاث مكتبي مستعمل - مكيفات مستعملة - غرف نوم مستعملة.","concludingText":"إذا كنت تقوم بتجديد مطبخك وتود بيع مطبخك القديم بأفضل قيمة ممكنة بالمدينة المنورة، تواصل معنا فوراً.","features":["فنيو فك رخام وألمنيوم","إخلاء المكان فوراً","أسعار ممتازة"],"itemsList":["مطابخ ألمنيوم وثقيلة وكلادينج حديثة","مطابخ خشب طبيعي ومودرن","أجهزة مطابخ بلت إن (أفران، شفاطات، ميكروويف)","رخام طبيعي وصناعي سليم"],"numberedPoints":["نقوم بشراء جميع أنواع المطابخ المستعملة ونوفر لكم النجار المتخصص في الفك والتركيب والتغليف.","تعد المطابخ من القطع التي تتطلب خبرة خاصة عند التثمين.","إذا كان مطبخك يحتوي على أجهزة (Built-in) مثل الأفران أو الشفاطات، فنحن نشتريها أيضاً."],"galleryImages":["https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80"],"icon":"ChefHat","iconName":"ChefHat"}'),

('living-rooms', 'شراء مجالس وكنب وأثاث منزلي بالمدينة', 'نشتري الكنب الأمريكي، المجالس العربية، السجاد، وطاولات الطعام والشاشات بأعلى الأسعار.', 'Sofa', 'محلات شراء الاثاث المستعمل بالمدينة المنورة، حيث نقوم باستقبال كل أنواع الأثاث المنزلي بكل حالاته وأنواعه ونقوم بتقديم أفضل الأسعار للعملاء.', 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80', '{"shortDesc":"نشتري الكنب الأمريكي، المجالس العربية، السجاد، وطاولات الطعام والشاشات بأعلى الأسعار.","fullDesc":"محلات شراء الاثاث المستعمل بالمدينة المنورة، حيث نقوم باستقبال كل أنواع الأثاث المنزلي بكل حالاته.","detailedDesc":"شراء اثاث مستعمل الحراج عزيزي العميل ترغب في التخلص من قطع الاثاث التي لا تستخدمها.","middleText":"كما أننا نشتري أثاث مكتبي مستعمل - مكيفات مستعملة - غرف نوم مستعملة - أثاث فندقي مستعمل.","concludingText":"تواصل معنا الآن عبر أرقام شراء الأثاث المستعمل بالمدينة المنورة واحصل على أفضل عرض سعر.","features":["تقييم سريع عبر الصور","حمل ونقل فوري","دفع كاش"],"itemsList":["مجالس عربية وأطقم كنب كلاسيك ومودرن","شاشات تلفزيون سمارت وأجهزة كهربائية","سجاد وموكيت بحالة جيدة","طاولات طعام وطاولات شاي واستقبال"],"numberedPoints":["محلات شراء الاثاث المستعمل بالمدينة المنورة قد تكون الحل الأمثل لك.","شركة لشراء الأثاث المستعمل والأجهزة الكهربائية تجمع بين التجربة والاهتمام بالجودة.","شراء الاثاث المستعمل بالمدينة المنورة حراج."],"galleryImages":["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80"],"icon":"Sofa","iconName":"Sofa"}'),

('hotels-restaurants', 'شراء أثاث فنادق ومعدات مطاعم بالمدينة', 'تصفية ومصادرة كاملة لمحتويات الفنادق، الشقق الفندقية، المطاعم والكافيهات.', 'Hotel', 'إذا كنت تبحث عن الطريقة الأمثل للتخلص من الأثاث المستعمل أو ترغب في بيع القطع القديمة بأسعار جيدة، فإن شركة شراء اثاث تأتي بحلاً مثالياً.', 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80', '{"shortDesc":"تصفية ومصادرة كاملة لمحتويات الفنادق، الشقق الفندقية، المطاعم والكافيهات.","fullDesc":"إذا كنت تبحث عن الطريقة الأمثل للتخلص من الأثاث المستعمل أو ترغب في بيع القطع القديمة بأسعار جيدة.","detailedDesc":"ونمتلك الإمكانيات المادية واللوجستية لشراء وتصفية الفنادق والمنشآت السياحية بالكامل.","middleText":"كما أننا نشتري أثاث مكتبي مستعمل - مكيفات مستعملة - غرف نوم مستعملة.","concludingText":"للشركات والمستثمرين وأصحاب الفنادق بالمدينة المنورة، نضمن لكم أفضل أسعار التصفية الشاملة.","features":["قدرة على الشراء بكميات ضخمة","عقود تصفية سريعة","سيارات ديانات مجهزة"],"itemsList":["أثاث وسرائر ومراتب الفنادق والشقق المفروشة","ثلاجات ميني بار وشاشات غرف الفنادق","معدات مطاعم استانلس ستيل وقلايات وأفران"],"numberedPoints":["الأسِرّة والمراتب الفندقية بجميع المقاسات.","الثلاجات الصغيرة (الميني بار) وشاشات الغرف.","السجاد، الموكيت، والستائر وأنظمة الإضاءة الفندقية."],"galleryImages":["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"],"icon":"Hotel","iconName":"Hotel"}'),

('appliances-scrap', 'شراء أجهزة كهربائية وسكراب بالمدينة', 'نشتري الثلاجات، الغسالات، الأفران، والسكراب والحديد والنحاس بأعلى سعر.', 'Tv', 'ارقام شراء الاثاث المستعمل بالمدينة المنورة يرغب الكثيرين من العملاء في التخلص من الأثاث المستعمل بغرض شراء أثاث جديد لذلك يبحثون عن محلات شراء الأثاث المستعمل.', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80', '{"shortDesc":"نشتري الثلاجات، الغسالات، الأفران، والسكراب والحديد والنحاس بأعلى سعر.","fullDesc":"ارقام شراء الاثاث المستعمل بالمدينة المنورة يرغب الكثيرين من العملاء في التخلص من الأثاث المستعمل.","detailedDesc":"شراء الأجهزة الكهربائية: شركة لشراء الأثاث المستعمل والأجهزة الكهربائية تجمع بين التجربة والاهتمام بالجودة.","middleText":"كما أننا نشتري أثاث مكتبي مستعمل - مكيفات مستعملة - غرف نوم مستعملة.","concludingText":"قيصر مارت هي وجهتك الأولى لشراء الأجهزة المستعملة والسكراب بالمدينة المنورة.","features":["توزين وتثمين دقيق","استلام من باب المنزل","دفع فوري"],"itemsList":["ثلاجات وفريزرات منزلية وتجارية","غسالات أوتوماتيك وعادية ونشافات","أفران غاز وكهرباء ومايكروويف","سكراب منزلي ومخلفات معادن وخردة"],"numberedPoints":["نشتري الأجهزة المنزلية مثل الثلاجات والغسالات والأفران.","شراء السكراب والمعادن بأفضل الأسعار."],"galleryImages":["https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=800&q=80"],"icon":"Tv","iconName":"Tv"}');

-- 3. Instagram Posts Table
DROP TABLE IF EXISTS `instagram_posts`;
CREATE TABLE `instagram_posts` (
  `id` BIGINT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `imageUrl` LONGTEXT NOT NULL,
  `likes` VARCHAR(50) DEFAULT '0',
  `comments` VARCHAR(50) DEFAULT '0',
  `postUrl` TEXT,
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `instagram_posts` (`id`, `title`, `imageUrl`, `likes`, `comments`, `postUrl`) VALUES
(1, 'شراء مطابخ ألمنيوم وثقيلة مستعملة بالمدينة المنورة', 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80', '342', '18', ''),
(2, 'شراء مكيفات شباك واسبلت مستعملة وسكراب', 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80', '519', '27', ''),
(3, 'شراء كنب ومجالس وطاولات مستعملة', 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80', '428', '31', ''),
(4, 'شراء غسالات أوتوماتيك وعادية مستعملة', 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=800&q=80', '289', '12', ''),
(5, 'شراء أجهزة منزلية وثلاجات بالمدينة', 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=800&q=80', '376', '19', ''),
(6, 'شراء أثاث كامل ودواليب وطاولات طعام', 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80', '612', '44', '');

-- 4. FAQs Table
DROP TABLE IF EXISTS `faqs`;
CREATE TABLE `faqs` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `question` TEXT NOT NULL,
  `answer` TEXT NOT NULL,
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `faqs` (`id`, `question`, `answer`) VALUES
(1, 'هل خدمة الفك والنقل مجانية عند بيع الأثاث المستعمل؟', 'نعم 100%! نحن نوفر فنيين ونجارين متمرسين لفك الأثاث والمكيفات والمطابخ، ونحملها في سياراتنا (الديانات) وننقلها دون تحميلك أي ريال واحد كرسوم فك أو نقل.'),
(2, 'هل تشترون المكيفات حتّى لو كانت معطلة أو سكراب؟', 'نعم، نشتري كافة أنواع المكيفات (الاسبلت والشباك والمركزي والدولابي)، سواء كانت تعمل بامتياز أو بها عطل أو احتراق في الكومبروسر، ونحدد السعر العادل بحسب حالتها ونوعها.'),
(3, 'كيف يتم تحديد سعر وتقييم الأثاث المستعمل؟', 'نرسل مندوباً متخصصاً لمعاينة الأثاث مجاناً في موقعك بالمدينة المنورة، أو يمكنك إرسال صور الأثاث عبر الواتساب (0531218591) لتحصل على تثمين فوري بناءً على النظافة، العمر، ونوع الخامات.'),
(4, 'متى يتم دفع المبلغ المتفق عليه؟', 'يتم تسليمك كامل المبلغ نقداً (كاش فوري) أو عبر التحويل البنكي فور الاتفاق وقبل البدء بعملية فك الأثاث أو تحميله في السيارات.'),
(5, 'هل تشترون أثاث الفنادق والمطاعم والشقق المفروشة؟', 'نعم، نمتلك الإمكانيات الكبيرة لتصفية وشراء أثاث الفنادق بالكامل، الشقق الفندقية، معدات المطاعم الكافيهات، الأجهزة الكهربائية، والسكراب بالمدينة المنورة.'),
(6, 'ما هي الأحياء التي تغطونها في المدينة المنورة؟', 'نغطي كافة أحياء ومناطق المدينة المنورة وضواحيها (العزيزية، شوران، الرانوناء، الهجرة، قباء، باقدو، طريق المطار، الغابة، العاقول، الأزهري، الجرف، سلطانة، وغيرها).'),
(7, 'هل يمكنني التواصل معكم في أي وقت؟', 'نعم! خدمتنا متاحة على مدار 24 ساعة طوال أيام الأسبوع. يمكنك الاتصال بنا المباشر أو إرسال رسالة عبر الواتساب على الرقم 0531218591 وسنرد عليك فوراً.');

-- 5. Testimonials Table
DROP TABLE IF EXISTS `testimonials`;
CREATE TABLE `testimonials` (
  `id` VARCHAR(100) PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `location` VARCHAR(255) NOT NULL,
  `text` TEXT NOT NULL,
  `rating` INT DEFAULT 5,
  `date` VARCHAR(100),
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `testimonials` (`id`, `name`, `location`, `text`, `rating`, `date`) VALUES
('1', 'د. نورة السندي', 'حي شوران - المدينة المنورة', 'كنت مترددة في بيع أثاثي لأنه مستعمل فترة، لكنهم تعاملوا باحترافية عالية واحترموا كل القطع وقدّموا سعر مرضي جداً وقاموا بالفك والنقل بكل سهولة. أشكرهم على المصداقية.', 5, 'منذ أسبوعين'),
('2', 'أ. ضحي المطيري', 'حي العزيزية - المدينة المنورة', 'بصراحة خدمة ممتازة وسريعة. جاوني البيت في نفس اليوم وفحصوا مكيفات وغرفة النوم ودفعوا المبلغ كاش فوراً قبل التحميل. التعامل راقٍ وما واجهت أي تعقيدات.', 5, 'منذ شهر'),
('3', 'أمجد الجهني', 'حي الهجرة - المدينة المنورة', 'شركة محترفة جداً في شراء الأثاث والمطابخ المستعملة بالمدينة المنورة. التزام تام بالمواعيد، وضوح وتقييم ممتاز والدفع كاش. أقدم لهم كل الشكر والتوصية.', 5, 'منذ 3 أسابيع');

-- 6. Clients & Admins Table
DROP TABLE IF EXISTS `clients`;
CREATE TABLE `clients` (
  `id` VARCHAR(100) PRIMARY KEY,
  `clientName` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) UNIQUE NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(100),
  `status` ENUM('active', 'suspended') DEFAULT 'active',
  `createdAt` DATE,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Mother Super Admin: Email: mother@admin.com | Password: supermother123
-- Default Client Admin Account:
INSERT INTO `clients` (`id`, `clientName`, `email`, `password`, `phone`, `status`, `createdAt`)
VALUES ('client-1', 'محلات المدينة للأثاث المستعمل', 'client@madinahusedfurniture.com', 'client123', '0531218591', 'active', '2026-01-15');

SET FOREIGN_KEY_CHECKS = 1;
