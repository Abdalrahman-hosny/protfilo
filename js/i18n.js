// ============================================
// i18n Translation System
// ============================================

const translations = {
    en: {
        // Loading
        'loading.name': 'Abdalrahman Hosny',
        'loading.text': 'Loading Portfolio...',
        
        // Navigation
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.skills': 'Skills',
        'nav.projects': 'Projects',
        'nav.experience': 'Experience',
        'nav.why': 'Why Me',
        'nav.contact': 'Contact',
        
        // Hero
        'hero.greeting': "Hello, I'm",
        'hero.title': 'Frontend Developer',
        'hero.subtitle': 'React.js & Angular Specialist',
        'hero.description': 'Passionate about creating elegant, efficient, and user-friendly web applications using modern technologies like React, TypeScript, and Angular.',
        'hero.cta1': 'Get In Touch',
        'hero.downloadCV': 'Download CV',
        'hero.cta2': 'Learn More',
        
        // About
        'about.title': 'About Me',
        'about.text1': "I'm a passionate Frontend developer with a strong foundation in modern web technologies. I specialize in building elegant, responsive interfaces and scalable applications.",
        'about.text2': 'My expertise includes crafting RESTful APIs, integrating third-party services, and optimizing applications for the best user experience. I believe in writing clean, maintainable code that not only works but is also easy for others to understand and build upon.',
        'about.text3': 'I am always striving to enhance my skills and enjoy solving problems collaboratively with teams. Every project is an opportunity to learn something new and push the boundaries of what\'s possible on the web.',
        'about.approach.title': 'My Approach',
        'about.approach.item1': 'Creative problem-solving approach',
        'about.approach.item2': 'Modern technologies and best practices',
        'about.approach.item3': 'Fast delivery and reliable communication',
        'about.approach.item4': 'Focus on user experience and design',
        'about.feature1.title': 'Frontend Development',
        'about.feature1.desc': 'React, TypeScript, Angular, Bootstrap, Tailwind CSS',
        'about.feature2.title': 'UI/UX Design',
        'about.feature2.desc': 'Figma, Responsive Design, User Experience',
        'about.feature3.title': 'Best Practices',
        'about.feature3.desc': 'Clean Code, Optimization, Problem Solving',
        
        // Skills
        'skills.title': 'Technical Expertise',
        'skills.subtitle': 'A comprehensive overview of my technical skills and professional experience',
        'skills.frontend': 'Frontend',
        'skills.additional': 'Additional Skills',
        
        // Projects
        'projects.title': 'My Projects',
        'projects.subtitle': 'Showcasing my latest work and creative solutions',
        'projects.live': 'Live Demo',
        'projects.mashoura.title': 'Mashoura - Consulting Platform',
        'projects.mashoura.description': 'A modern consulting platform built with React, featuring a beautiful UI with dark gradient backgrounds, responsive design, and seamless user experience.',
        'projects.mashoura.feature1': 'Responsive Design',
        'projects.mashoura.feature2': 'Modern UI/UX',
        'projects.mashoura.feature3': 'React Components',
        'projects.alm.title': 'Alif Lam Meem Academy',
        'projects.alm.description': 'A contemporary Quran memorization academy platform built with HTML, CSS, Bootstrap, and JavaScript. Features modern UI with Islamic design elements, responsive layout, and interactive components.',
        'projects.alm.feature1': 'Responsive Design',
        'projects.alm.feature2': 'Islamic UI/UX',
        'projects.alm.feature3': 'Interactive Components',
        'projects.dewan.title': 'Dewan Alnahda Private Schools',
        'projects.dewan.description': 'A leading educational institution that provides distinguished and integrated education for your children. We believe that education is the foundation for building a bright future. We provide a stimulating educational environment, advanced curricula, and qualified teachers.',
        'projects.dewan.feature1': 'Distinguished Education',
        'projects.dewan.feature2': 'Advanced Curricula',
        'projects.dewan.feature3': 'Stimulating Environment',
        'projects.yummy.title': 'YummyFood - Recipe Finder',
        'projects.yummy.description': 'A food recipe discovery platform built with HTML, CSS, Bootstrap, JavaScript, and jQuery. Features API integration for fetching recipes, search functionality, category filtering, and a beautiful UI to explore delicious recipes from around the world.',
        'projects.yummy.feature1': 'API Integration',
        'projects.yummy.feature2': 'Search & Filter',
        'projects.yummy.feature3': 'Responsive Design',
        'projects.fresh.title': 'Fresh Cart - E-Commerce App',
        'projects.fresh.description': 'Angular e-commerce experience with REST APIs, Bootstrap styling, cart and checkout flows, authentication, and interactive UI powered by JavaScript and jQuery utilities.',
        'projects.fresh.feature1': 'Angular UI with Bootstrap',
        'projects.fresh.feature2': 'REST API integration',
        'projects.fresh.feature3': 'Cart & checkout flows',
        'projects.coming.title': 'More Projects Coming Soon',
        'projects.coming.description': 'Stay tuned for more amazing projects!',
        
        // Experience
        'experience.title': 'Experience & Education',
        'experience.exp.title': 'Experience',
        'experience.exp.job1.title': 'Frontend developer React.js',
        'experience.exp.job1.company': 'Brmja Tech',
        'experience.exp.job1.period': 'Jul 2025 – Until Now',
        'experience.exp.job1.location': 'Faisal, Giza, Egypt',
        'experience.edu.title': 'Education',
        'experience.edu.degree1.title': 'Bachelor of Computer Science',
        'experience.edu.degree1.university': 'Bani Sweif University',
        'experience.edu.degree1.period': '2021 – 2025',
        'experience.edu.degree1.location': 'Bani Sweif, Egypt',
        'experience.cert.title': 'Certifications',
        'experience.cert.cert1.title': 'Frontend Diploma',
        'experience.cert.cert1.issuer': 'Route Academy',
        'experience.cert.cert1.tech': 'React.js',
        'experience.cert.cert2.title': 'Frontend Diploma',
        'experience.cert.cert2.issuer': 'UpSkilling Academy',
        'experience.cert.cert2.tech': 'React.js',
        'experience.cert.cert3.title': 'Self-learning',
        'experience.cert.cert3.issuer': 'Documentation & YouTube',
        'experience.cert.cert3.tech': 'Next.js, TypeScript, Node.js, Express',
        
        // Why Work With Me
        'why.title': 'Why Work With Me?',
        'why.subtitle': 'Discover what makes me the right choice for your next project',
        'why.item1.title': 'Creative Approach',
        'why.item1.desc': 'Creative problem-solving approach',
        'why.item2.title': 'Modern Tech',
        'why.item2.desc': 'Modern technologies and best practices',
        'why.item3.title': 'Fast Delivery',
        'why.item3.desc': 'Fast delivery and reliable communication',
        'why.item4.title': 'UX Focus',
        'why.item4.desc': 'Focus on user experience and design',
        
        // Contact
        'contact.title': 'Get In Touch',
        'contact.subtitle': 'Ready to start your next project? Let\'s work together to create something amazing.',
        'contact.info.title': 'Contact Information',
        'contact.info.email.label': 'Email',
        'contact.info.phone.label': 'Phone',
        'contact.info.whatsapp.label': 'WhatsApp',
        'contact.info.location.label': 'Location',
        'contact.info.location.value': 'Cairo, Egypt',
        'contact.cta.title': 'Let\'s Build Something Amazing Together',
        'contact.cta.description': 'Ready to bring your ideas to life? I\'m here to help you create stunning web experiences that make a lasting impression.',
        'contact.cta.email': 'Send Email',
        'contact.cta.whatsapp': 'WhatsApp',
        
        // Footer
        'footer.rights': 'All rights reserved.'
    },
    ar: {
        // Loading
        'loading.name': 'عبدالرحمن حسني',
        'loading.text': 'جاري تحميل البورتفوليو...',
        
        // Navigation
        'nav.home': 'الرئيسية',
        'nav.about': 'من أنا',
        'nav.skills': 'المهارات',
        'nav.projects': 'المشاريع',
        'nav.experience': 'الخبرة',
        'nav.why': 'لماذا أنا',
        'nav.contact': 'تواصل',
        
        // Hero
        'hero.greeting': 'مرحباً، أنا',
        'hero.title': 'مطور Frontend',
        'hero.subtitle': 'متخصص في React.js & Angular',
        'hero.description': 'شغوف بإنشاء تطبيقات ويب أنيقة وفعالة وسهلة الاستخدام باستخدام التقنيات الحديثة مثل React و TypeScript و Angular.',
        'hero.cta1': 'تواصل معي',
        'hero.downloadCV': 'تحميل السيرة الذاتية',
        'hero.cta2': 'اعرف المزيد',
        
        // About
        'about.title': 'من أنا',
        'about.text1': 'أنا مطور Frontend شغوف بأساس قوي في تقنيات الويب الحديثة. أتخصص في بناء واجهات أنيقة ومتجاوبة وتطبيقات قابلة للتوسع.',
        'about.text2': 'تشمل خبرتي إنشاء واجهات برمجة RESTful APIs، ودمج خدمات الطرف الثالث، وتحسين التطبيقات لتقديم أفضل تجربة مستخدم. أؤمن بكتابة كود نظيف وقابل للصيانة.',
        'about.text3': 'أسعى دائماً لتعزيز مهاراتي وأستمتع بحل المشاكل بشكل تعاوني مع الفرق. كل مشروع هو فرصة لتعلم شيء جديد.',
        'about.approach.title': 'نهجي في العمل',
        'about.approach.item1': 'نهج إبداعي في حل المشاكل',
        'about.approach.item2': 'تقنيات حديثة وأفضل الممارسات',
        'about.approach.item3': 'تسليم سريع وتواصل موثوق',
        'about.approach.item4': 'التركيز على تجربة المستخدم والتصميم',
        'about.feature1.title': 'تطوير Frontend',
        'about.feature1.desc': 'React, TypeScript, Angular, Bootstrap, Tailwind CSS',
        'about.feature2.title': 'تصميم UI/UX',
        'about.feature2.desc': 'Figma, Responsive Design, User Experience',
        'about.feature3.title': 'أفضل الممارسات',
        'about.feature3.desc': 'Clean Code, Optimization, Problem Solving',
        
        // Skills
        'skills.title': 'المهارات التقنية',
        'skills.subtitle': 'نظرة شاملة على مهاراتي التقنية وخبرتي المهنية',
        'skills.frontend': 'Frontend',
        'skills.additional': 'مهارات إضافية',
        
        // Projects
        'projects.title': 'مشاريعي',
        'projects.subtitle': 'عرض أحدث أعمالي والحلول الإبداعية',
        'projects.live': 'عرض مباشر',
        'projects.mashoura.title': 'مشورة - منصة استشارية',
        'projects.mashoura.description': 'منصة استشارية حديثة مبنية بـ React، تتميز بواجهة مستخدم جميلة بخلفيات متدرجة داكنة، تصميم متجاوب، وتجربة مستخدم سلسة.',
        'projects.mashoura.feature1': 'تصميم متجاوب',
        'projects.mashoura.feature2': 'واجهة مستخدم حديثة',
        'projects.mashoura.feature3': 'مكونات React',
        'projects.alm.title': 'أكاديمية الف لام ميم',
        'projects.alm.description': 'منصة تحفيظ قرآنية معاصرة مبنية بـ HTML، CSS، Bootstrap، و JavaScript. تتميز بواجهة مستخدم حديثة بعناصر تصميم إسلامية، تخطيط متجاوب، ومكونات تفاعلية.',
        'projects.alm.feature1': 'تصميم متجاوب',
        'projects.alm.feature2': 'واجهة إسلامية',
        'projects.alm.feature3': 'مكونات تفاعلية',
        'projects.dewan.title': 'مدارس الديوان النهضة الأهلية',
        'projects.dewan.description': 'مؤسسة تعليمية رائدة تقدم تعليمًا متميزًا ومتكاملاً لأبنائك. نؤمن بأن التعليم هو الأساس لبناء مستقبل مشرق. نوفر بيئة تعليمية محفزة، مناهج متطورة، ومعلمين مؤهلين لضمان أفضل تجربة تعليمية لطلابنا.',
        'projects.dewan.feature1': 'تعليم متميز',
        'projects.dewan.feature2': 'مناهج متطورة',
        'projects.dewan.feature3': 'بيئة محفزة',
        'projects.yummy.title': 'YummyFood - محرك البحث عن الوصفات',
        'projects.yummy.description': 'منصة لاكتشاف وصفات الطعام مبنية بـ HTML، CSS، Bootstrap، JavaScript، و jQuery. تتميز بتكامل API لجلب الوصفات، وظائف البحث، تصفية حسب الفئات، وواجهة جميلة لاستكشاف وصفات لذيذة من حول العالم.',
        'projects.yummy.feature1': 'تكامل API',
        'projects.yummy.feature2': 'بحث وتصفية',
        'projects.yummy.feature3': 'تصميم متجاوب',
        'projects.fresh.title': 'Fresh Cart - تطبيق تجارة إلكترونية',
        'projects.fresh.description': 'تجربة تجارة إلكترونية بـ Angular مع تكامل REST APIs، واجهة Bootstrap، تدفق سلة ومدفوعات، مصادقة، وواجهة تفاعلية مدعومة بـ JavaScript و jQuery.',
        'projects.fresh.feature1': 'واجهة Angular مع Bootstrap',
        'projects.fresh.feature2': 'تكامل REST API',
        'projects.fresh.feature3': 'تدفق سلة ومدفوعات',
        'projects.coming.title': 'مشاريع أخرى قريباً',
        'projects.coming.description': 'ترقبوا المزيد من المشاريع الرائعة!',
        
        // Experience
        'experience.title': 'الخبرة والتعليم',
        'experience.exp.title': 'الخبرة',
        'experience.exp.job1.title': 'مطور Frontend React.js',
        'experience.exp.job1.company': 'Brmja Tech',
        'experience.exp.job1.period': 'يوليو 2025 – حتى الآن',
        'experience.exp.job1.location': 'فيصل، الجيزة، مصر',
        'experience.edu.title': 'التعليم',
        'experience.edu.degree1.title': 'بكالوريوس علوم الحاسب',
        'experience.edu.degree1.university': 'جامعة بني سويف',
        'experience.edu.degree1.period': '2021 – 2025',
        'experience.edu.degree1.location': 'بني سويف، مصر',
        'experience.cert.title': 'الشهادات',
        'experience.cert.cert1.title': 'دبلومة Frontend',
        'experience.cert.cert1.issuer': 'Route Academy',
        'experience.cert.cert1.tech': 'React.js',
        'experience.cert.cert2.title': 'دبلومة Frontend',
        'experience.cert.cert2.issuer': 'UpSkilling Academy',
        'experience.cert.cert2.tech': 'React.js',
        'experience.cert.cert3.title': 'تعلم ذاتي',
        'experience.cert.cert3.issuer': 'Documentation & YouTube',
        'experience.cert.cert3.tech': 'Next.js, TypeScript, Node.js, Express',
        
        // Why Work With Me
        'why.title': 'لماذا تعمل معي؟',
        'why.subtitle': 'اكتشف ما يجعلني الخيار الصحيح لمشروعك القادم',
        'why.item1.title': 'نهج إبداعي',
        'why.item1.desc': 'نهج إبداعي في حل المشاكل',
        'why.item2.title': 'تقنيات حديثة',
        'why.item2.desc': 'تقنيات حديثة وأفضل الممارسات',
        'why.item3.title': 'تسليم سريع',
        'why.item3.desc': 'تسليم سريع وتواصل موثوق',
        'why.item4.title': 'تركيز على UX',
        'why.item4.desc': 'التركيز على تجربة المستخدم والتصميم',
        
        // Contact
        'contact.title': 'تواصل معي',
        'contact.subtitle': 'جاهز لبدء مشروعك القادم؟ دعنا نعمل معاً لإنشاء شيء رائع.',
        'contact.info.title': 'معلومات الاتصال',
        'contact.info.email.label': 'البريد الإلكتروني',
        'contact.info.phone.label': 'الهاتف',
        'contact.info.whatsapp.label': 'واتساب',
        'contact.info.location.label': 'الموقع',
        'contact.info.location.value': 'القاهرة، مصر',
        'contact.cta.title': 'دعنا نبني شيئاً رائعاً معاً',
        'contact.cta.description': 'جاهز لتحويل أفكارك إلى واقع؟ أنا هنا لمساعدتك في إنشاء تجارب ويب مذهلة تترك انطباعاً دائماً.',
        'contact.cta.email': 'إرسال بريد',
        'contact.cta.whatsapp': 'واتساب',
        
        // Footer
        'footer.rights': 'جميع الحقوق محفوظة.'
    }
};

let currentLang = localStorage.getItem('language') || 'en';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    
    // Update all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Update language toggle button
    const langToggle = document.getElementById('current-lang');
    if (langToggle) {
        langToggle.textContent = lang.toUpperCase();
    }
}

// Initialize language
setLanguage(currentLang);

// Language toggle button
document.getElementById('lang-toggle')?.addEventListener('click', () => {
    const newLang = currentLang === 'en' ? 'ar' : 'en';
    setLanguage(newLang);
});

