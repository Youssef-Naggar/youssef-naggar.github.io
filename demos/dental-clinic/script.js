/**
 * LUMINA DENTAL CLINIC - DEFERRED INTERACTIVE SCRIPT
 * Multilingual Engine (EN/AR), Light/Dark Theme Manager, Form Handling & Cache Warming
 */

// Bilingual Translation Dictionary
const translations = {
    en: {
        doc_title: "Lumina Dental & Aesthetic Clinic | Gentle Care & Modern Smiles",
        "top.hours": "Mon - Sat: 9:00 AM - 8:00 PM",
        "top.location": "45 Medical Plaza, Downtown Metro",
        "top.emergency": "Emergency: (555) 234-5678",
        "nav.logo_tag": "Aesthetic & Implant Center",
        "nav.about": "About",
        "nav.services": "Treatments",
        "nav.results": "Results",
        "nav.reviews": "Reviews",
        "nav.cta": "Book Consultation",
        "hero.badge": "Top Rated Dental Practice 2026",
        "hero.title": "Your Journey to a Radiant, Confident Smile.",
        "hero.desc": "Experience gentle, pain-free dental care equipped with German 3D laser precision. From routine hygiene to full smile makeovers, our certified specialists ensure your comfort at every step.",
        "hero.btn_book": "Book Free Consultation",
        "hero.btn_wa": "WhatsApp Us",
        "hero.trust_text": "4.9/5 (850+ Google Verified Reviews)",
        "hero.float_title": "100% Pain-Free",
        "hero.float_subtitle": "Laser Technology",
        "about.subtitle": "Why Patients Choose Us",
        "about.title": "Where Compassion Meets Clinical Excellence",
        "about.desc": "Founded by Dr. Sarah Bennett, Lumina Dental Clinic has redefined dental appointments into relaxing, anxiety-free experiences. We believe every patient deserves personalized care with completely transparent pricing and zero surprises.",
        "about.feat1_title": "Zero-Anxiety Environment",
        "about.feat1_desc": "Sedation options, noise-canceling headphones, and gentle touch techniques.",
        "about.feat2_title": "3D Digital Smile Design",
        "about.feat2_desc": "Preview your new smile in 3D simulation before starting any treatment.",
        "about.feat3_title": "Flexible 0% Payment Plans",
        "about.feat3_desc": "Accessible dental care with monthly installment options for all treatments.",
        "services.subtitle": "Our Dental Treatments",
        "services.title": "Comprehensive Smile Care Under One Roof",
        "services.desc": "Precision dental solutions tailored to restore health, function, and aesthetic brilliance.",
        "services.s1_title": "Cosmetic Veneers",
        "services.s1_desc": "Ultra-thin porcelain laminates that instantly fix discoloration, chips, gaps, and misalignment for a Hollywood finish.",
        "services.badge_pop": "Most Popular",
        "services.s2_title": "Dental Implants",
        "services.s2_desc": "Permanent titanium tooth replacements with 3D computer-guided placement for lifelong strength and natural feel.",
        "services.s3_title": "Invisible Aligners",
        "services.s3_desc": "Straighten your teeth discreetly with custom clear trays. No metallic brackets or wires, fully removable for meals.",
        "services.s4_title": "Laser Teeth Whitening",
        "services.s4_desc": "Brighten your teeth up to 8 shades in a single 45-minute clinical session with advanced desensitizing protection.",
        "services.learn_more": "Learn More",
        "results.subtitle": "Real Results",
        "results.title": "Before & After Smile Transformations",
        "results.desc": "See the life-changing results our patients experience every day.",
        "results.t1_badge": "Full Veneer Makeover",
        "results.t1_name": "Elena R. - 28 Years Old",
        "results.t1_quote": "\"I stopped hiding my smile in photos. The entire process was painless and took just 2 visits!\"",
        "results.t2_badge": "Clear Aligners + Laser Whitening",
        "results.t2_name": "Marcus T. - 34 Years Old",
        "results.t2_quote": "\"The team at Lumina are true artists. My teeth are perfectly aligned and glowing.\"",
        "reviews.r1_quote": "\"Best dental experience I've had in 10 years. Zero pain during my implant surgery and the recovery was effortless.\"",
        "reviews.r1_author": "- David K., Verified Google Patient",
        "reviews.r2_quote": "\"Warm staff, ultra-modern equipment, and Dr. Sarah explained every step thoroughly. Highly recommended!\"",
        "reviews.r2_author": "- Sarah M., Verified Google Patient",
        "form.subtitle": "Quick & Easy Scheduling",
        "form.title": "Book Your Free Smile Consultation",
        "form.desc": "Take the first step toward the healthy, radiant smile you deserve. Fill out the form, and our treatment coordinator will contact you within 2 hours to confirm your appointment.",
        "form.perk1": "Includes complete 3D digital oral scan & panoramic X-ray",
        "form.perk2": "Personalized treatment plan with no obligation",
        "form.perk3": "Free parking & weekend appointment availability",
        "form.wa_card_title": "Prefer to chat directly?",
        "form.wa_card_desc": "We're available on WhatsApp for quick inquiries & same-day appointments.",
        "form.btn_wa_chat": "Chat on WhatsApp",
        "form.card_title": "Reserve Your Consultation",
        "form.card_subtitle": "No payment required. Free 30-min evaluation.",
        "form.name_label": "Full Name *",
        "form.phone_label": "Phone / WhatsApp *",
        "form.email_label": "Email Address",
        "form.service_label": "Select Primary Treatment",
        "form.s_opt1": "Cosmetic Veneers & Makeover",
        "form.s_opt2": "Dental Implants",
        "form.s_opt3": "Clear Invisible Aligners",
        "form.s_opt4": "Laser Teeth Whitening",
        "form.s_opt5": "Routine Checkup & Cleaning",
        "form.s_opt6": "Other / General Consultation",
        "form.time_label": "Preferred Time of Day",
        "form.t_opt1": "Morning (9:00 AM - 12:00 PM)",
        "form.t_opt2": "Afternoon (12:00 PM - 4:00 PM)",
        "form.t_opt3": "Evening (4:00 PM - 8:00 PM)",
        "form.btn_confirm": "Confirm Free Consultation",
        "form.privacy": "Your information is 100% confidential and secure.",
        "footer.desc": "Delivering pain-free smiles and high-precision clinical excellence since 2011.",
        "footer.home": "Home",
        "footer.back_portfolio": "← Back to Youssef's Portfolio",
        "footer.copy": "© 2026 Lumina Dental Clinic. Demo crafted for freelance showcase. All rights reserved."
    },
    ar: {
        doc_title: "عيادة لومينا لطب وتجميل الأسنان | رعاية لطيفة وابتسامة واثقة",
        "top.hours": "السبت - الخميس: 9:00 ص - 9:00 م",
        "top.location": "ميديكال بلازا، وسط المدينة",
        "top.emergency": "طوارئ الأسنان: 5678-234 (555)",
        "nav.logo_tag": "مركز زراعة وتجميل الأسنان",
        "nav.about": "عن العيادة",
        "nav.services": "العلاجات",
        "nav.results": "النتائج",
        "nav.reviews": "التقييمات",
        "nav.cta": "احجز كشفك الآن",
        "hero.badge": "العيادة الأعلى تقييماً لعام 2026",
        "hero.title": "رحلتك نحو ابتسامة جذابة وواثقة تبدأ هنا.",
        "hero.desc": "علاجات أسنان مريحة وبدون ألم بأحدث تقنيات الليزر والأشعة ثلاثية الأبعاد الألمانية. من الفحص الدوري إلى ابتسامة هوليوود، أطباؤنا المعتمدون يضمنون راحتك في كل خطوة.",
        "hero.btn_book": "احجز كشفاً واستشارة مجانية",
        "hero.btn_wa": "تواصل عبر واتساب",
        "hero.trust_text": "4.9/5 (أكثر من 850 تقييم موثق على Google)",
        "hero.float_title": "علاج بدون ألم 100%",
        "hero.float_subtitle": "تقنية الليزر الحديثة",
        "about.subtitle": "لماذا يفضلنا المراجعون؟",
        "about.title": "حيث تجتمع الخبرة الطبية مع الراحة والاهتمام",
        "about.desc": "تأسست عيادة لومينا لتقدم مفهوماً جديداً لزيارة طبيب الأسنان، خالية من القلق والخوف. نؤمن بأن كل مراجع يستحق رعاية مخصصة، مع أسعار واضحة وشفافة وبدون أي تكاليف مخفية.",
        "about.feat1_title": "بيئة خالية من القلق والخوف",
        "about.feat1_desc": "تقنيات التخدير بالليزر، وسماعات عازلة للضوضاء، ورعاية فائقة اللطف.",
        "about.feat2_title": "تصميم الابتسامة الرقمي 3D",
        "about.feat2_desc": "شاهد محاكاة ثلاثية الأبعاد لشكل ابتسامتك الجديدة قبل البدء في العلاج.",
        "about.feat3_title": "خطط تقسيط ميسرة 0% فوائد",
        "about.feat3_desc": "رعاية صحية بمتناول يدك مع إمكانية الدفع على دفعات شهرية مريحة.",
        "services.subtitle": "خدماتنا وعلاجاتنا",
        "services.title": "عناية متكاملة بابتسامتك في مكان واحد",
        "services.desc": "حلول طبية متطورة مصممة لاستعادة صحة ووظيفة وجمال أسنانك بدقة تامة.",
        "services.s1_title": "فينير وابتسامة هوليوود",
        "services.s1_desc": "عدسات بورسلين فائقة الرقة لمعالجة التصبغات، الفراغات، وتناسق الأسنان لابتسامة ساحرة تدوم طويلاً.",
        "services.badge_pop": "الأكثر طلباً",
        "services.s2_title": "زراعة الأسنان الفورية",
        "services.s2_desc": "تعويض دائم للأسنان المفقودة بجذور تيتانيوم موجهة رقمياً 3D لثبات وقوة طبيعية مدى الحياة.",
        "services.s3_title": "التقويم الشفاف غير المرئي",
        "services.s3_desc": "تعديل محاذاة الأسنان بقوالب شفافة ومريحة، بدون أسلاك معدنية وقابلة للإزالة أثناء تناول الطعام.",
        "services.s4_title": "تبييض الأسنان بالليزر",
        "services.s4_desc": "تفتيح لون الأسنان حتى 8 درجات في جلسة واحدة مدتها 45 دقيقة مع حماية كاملة للمينا ومنع التحسس.",
        "services.learn_more": "تفاصيل الخدمة",
        "results.subtitle": "نتائج حقيقية",
        "results.title": "صور قبل وبعد لابتسامات مرضانا",
        "results.desc": "شاهد النتائج المبهرة التي نغير بها حياة مراجعينا يومياً بثقة متجددة.",
        "results.t1_badge": "تجميل كامل بالفينير",
        "results.t1_name": "إلينا ر. - 28 سنة",
        "results.t1_quote": "\"توقفت عن إخفاء ابتسامتي في الصور! العلاج كان بدون أي ألم واستغرق فقط جلستين.\"",
        "results.t2_badge": "تقويم شفاف + تبييض ليزر",
        "results.t2_name": "ماركوس ت. - 34 سنة",
        "results.t2_quote": "\"فريق عيادة لومينا فنانون حقيقيون. أسناني أصبحت متناسقة تماماً وناصعة البياض.\"",
        "reviews.r1_quote": "\"أفضل تجربة لعيادة أسنان منذ 10 سنوات. لم أشعر بأي ألم أثناء الزراعة وكان الشفاء سريعاً جداً.\"",
        "reviews.r1_author": "- ديفيد ك.، مراجع موثق على Google",
        "reviews.r2_quote": "\"فريق ودود جداً، أجهزة متطورة للغاية، والدكتورة شرحت كل خطوة بالتفصيل. أنصح بهم بشدة!\"",
        "reviews.r2_author": "- سارة م.، مراجعة موثقة على Google",
        "form.subtitle": "حجز سريع ومباشر",
        "form.title": "احجز كشفك واستشارتك المجانية",
        "form.desc": "اتخذ الخطوة الأولى نحو ابتسامة صحية وناصعة. املأ البيانات وسيتواصل معك منسق العلاج خلال ساعتين لتأكيد الموعد المناسب لك.",
        "form.perk1": "يشمل فحص كامل وأشعة بانورامية رقمية ثلاثية الأبعاد",
        "form.perk2": "خطة علاجية مخصصة ومفصلة بدون أي التزام إجباري",
        "form.perk3": "مواقف سيارات مجانية ومواعيد مسائية وفي العطلات",
        "form.wa_card_title": "تفضل الاستفسار عبر واتساب مباشرة؟",
        "form.wa_card_desc": "فريقنا متواجد للرد على أسئلتك وحجز المواعيد الفورية في نفس اليوم.",
        "form.btn_wa_chat": "تواصل عبر واتساب",
        "form.card_title": "تأكيد موعد الاستشارة",
        "form.card_subtitle": "لا يتطلب دفع مسبق. تقييم شامل مجاني لمدة 30 دقيقة.",
        "form.name_label": "الاسم بالكامل *",
        "form.phone_label": "رقم الهاتف / الواتساب *",
        "form.email_label": "البريد الإلكتروني",
        "form.service_label": "اختر نوع العلاج المطلوب",
        "form.s_opt1": "تجميل الأسنان وفينير",
        "form.s_opt2": "زراعة الأسنان",
        "form.s_opt3": "التقويم الشفاف غير المرئي",
        "form.s_opt4": "تبييض الأسنان بالليزر",
        "form.s_opt5": "فحص دوري وتنظيف جير",
        "form.s_opt6": "استشارة عامة أخرى",
        "form.time_label": "الوقت المفضل للزيارة",
        "form.t_opt1": "الفترة الصباحية (9:00 ص - 12:00 م)",
        "form.t_opt2": "فترة الظهيرة (12:00 م - 4:00 م)",
        "form.t_opt3": "الفترة المسائية (4:00 م - 8:00 م)",
        "form.btn_confirm": "تأكيد طلب الموعد المجاني",
        "form.privacy": "بياناتك سرية ومحمية 100% وفق أعلى معايير الخصوصية الطبية.",
        "footer.desc": "صناعة ابتسامات مشرقة بدون ألم وبأعلى معايير الدقة السريرية منذ عام 2011.",
        "footer.home": "الرئيسية",
        "footer.back_portfolio": "← العودة لمعرض أعمال يوسف",
        "footer.copy": "© 2026 عيادة لومينا للأسنان. نموذج مخصص لمعرض خدمات الفريلانس. جميع الحقوق محفوظة."
    }
};

let currentLang = 'en';

document.addEventListener('DOMContentLoaded', () => {
    initThemeManager();
    initLanguageManager();
    initMobileNav();
});

// Theme Manager (Light & Dark)
function initThemeManager() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');

    const savedTheme = localStorage.getItem('lumina_theme') || 'light';
    applyTheme(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = document.body.classList.contains('dark-mode');
            const nextTheme = isDark ? 'light' : 'dark';
            applyTheme(nextTheme);
            localStorage.setItem('lumina_theme', nextTheme);
        });
    }

    function applyTheme(theme) {
        if (theme === 'dark') {
            document.documentElement.classList.remove('light-mode');
            document.documentElement.classList.add('dark-mode');
            document.body.classList.remove('light-mode');
            document.body.classList.add('dark-mode');
            if (themeIcon) themeIcon.setAttribute('href', '#icon-sun');
        } else {
            document.documentElement.classList.remove('dark-mode');
            document.documentElement.classList.add('light-mode');
            document.body.classList.remove('dark-mode');
            document.body.classList.add('light-mode');
            if (themeIcon) themeIcon.setAttribute('href', '#icon-moon');
        }
    }
}

// Multilingual Manager (EN / AR) with RTL Support
function initLanguageManager() {
    const langToggle = document.getElementById('langToggle');
    const langLabel = document.getElementById('langLabel');

    const savedLang = localStorage.getItem('lumina_lang') || 'en';
    applyLanguage(savedLang);

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            const nextLang = currentLang === 'en' ? 'ar' : 'en';
            applyLanguage(nextLang);
            localStorage.setItem('lumina_lang', nextLang);
        });
    }

    function applyLanguage(lang) {
        currentLang = lang;
        const isRtl = lang === 'ar';
        document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;

        if (langLabel) {
            langLabel.textContent = isRtl ? 'EN' : 'عربي';
        }

        const dict = translations[lang] || translations.en;

        if (dict.doc_title) {
            document.title = dict.doc_title;
        }

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {
                el.textContent = dict[key];
            }
        });
    }
}

// Mobile Navigation Toggle
function initMobileNav() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        navMenu.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }
}

// Interactive Form Submission Simulation
function handleFormSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const submitBtn = document.getElementById('submitBtn');
    const feedback = document.getElementById('formFeedback');

    const originalBtnContent = submitBtn.innerHTML;
    submitBtn.disabled = true;

    const isAr = currentLang === 'ar';
    submitBtn.innerHTML = `<span>${isAr ? 'جاري حجز الموعد...' : 'Reserving Your Spot...'}</span>`;

    setTimeout(() => {
        submitBtn.innerHTML = `<span>${isAr ? 'تم طلب الموعد بنجاح!' : 'Appointment Requested!'}</span>`;
        feedback.className = 'form-feedback success';
        feedback.style.display = 'block';

        const name = form.name.value;
        const serviceText = form.service.options[form.service.selectedIndex].text;

        if (isAr) {
            feedback.innerHTML = `<strong>شكراً لك يا ${name}!</strong><br>تم استلام طلب الكشف والاستشارة المجانية لخدمة: <em>${serviceText}</em>. سيتواصل معك منسق العيادة هاتفياً خلال ساعتين لتأكيد موعدك.`;
        } else {
            feedback.innerHTML = `<strong>Thank you, ${name}!</strong><br>Your free consultation request for <em>${serviceText}</em> has been received. Our coordinator will call you within 2 hours.`;
        }

        form.reset();

        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnContent;
        }, 4000);
    }, 600);
}

// Speculative Idle Cache Warming for Below-Fold Assets
window.addEventListener('load', () => {
    const conn = navigator.connection;
    if (conn && (conn.saveData || conn.effectiveType === '2g' || conn.effectiveType === 'slow-2g')) {
        return;
    }

    const idleQueue = [
        'assets/images/clinic-interior.webp',
        'assets/images/before-after-1.webp',
        'assets/images/before-after-2.webp'
    ];

    function prefetchImage(src) {
        const img = new Image();
        img.decoding = 'async';
        if ('fetchPriority' in img) img.fetchPriority = 'low';
        img.src = src;
    }

    if ('requestIdleCallback' in window) {
        window.requestIdleCallback((deadline) => {
            while (idleQueue.length > 0 && (deadline.timeRemaining() > 5 || deadline.didTimeout)) {
                prefetchImage(idleQueue.shift());
            }
        });
    }
});
