/**
 * PULSEFIT COACHING - DEFERRED INTERACTIVE SCRIPT
 * Multilingual Engine (EN/AR), Light/Dark Theme Manager, Form Handling & Cache Warming
 */

// Bilingual Translation Dictionary
const translations = {
    en: {
        doc_title: "PulseFit Elite Online Coaching | 90-Day Physique Transformation",
        "nav.logo_tag": "Elite Performance Coaching",
        "nav.coach": "Coach Bio",
        "nav.methodology": "Methodology",
        "nav.results": "Transformations",
        "nav.cta": "Apply for Coaching",
        "hero.spots": "Only 4 Private Coaching Spots Open This Month",
        "hero.title": "Transform Your Physique & Energy in 90 Days.",
        "hero.desc": "Stop guessing in the gym and running on starvation diets. Get a science-backed, personalized training & nutrition blueprint engineered specifically for busy careers and sustained results.",
        "hero.btn_apply": "Apply for 1-on-1 Coaching",
        "hero.btn_wa": "Direct WhatsApp Chat",
        "hero.stat1_num": "500+",
        "hero.stat1_text": "Lives Transformed",
        "hero.stat2_num": "98%",
        "hero.stat2_text": "Goal Success Rate",
        "hero.stat3_num": "4.95/5",
        "hero.stat3_text": "Client Rating",
        "hero.coach_name": "Alex Rivera, CSCS",
        "hero.coach_title": "Master Strength & Nutrition Specialist",
        "about.tag": "Meet Your Coach",
        "about.title": "Built on Real Science, Not Fitness Fads",
        "about.desc": "After 10+ years in competitive athletics and coaching over 500 entrepreneurs, engineers, and executives, I built PulseFit around a fundamental truth: the best fitness plan is the one that fits your life seamlessly.",
        "about.cred1": "NSCA Certified Strength & Conditioning Specialist (CSCS)",
        "about.cred2": "Precision Nutrition Level 2 Master Sports Dietitian",
        "about.cred3": "Zero restrictive meal plans - 100% flexible lifestyle macros",
        "about.cred4": "Weekly video biofeedback audits & technique corrections",
        "method.tag": "The 3 Pillars of Success",
        "method.title": "What 1-on-1 Coaching Actually Looks Like",
        "method.desc": "Every client receives an individualized roadmap designed around their schedule, gym access, and metabolic baseline.",
        "method.card1_title": "1. Custom Training Programming",
        "method.card1_desc": "Periodized workout schedules delivered via our private mobile app. Video demonstrations for every movement, rep ranges, and auto-regulated progressive overload.",
        "method.card1_b1": "Commercial gym or home workout options",
        "method.card1_b2": "Form review on your lift videos within 24h",
        "method.card1_b3": "Prevents plateaus and protects joints",
        "method.badge": "Key Differentiator",
        "method.card2_title": "2. Flexible Nutrition Coaching",
        "method.card2_desc": "No generic chicken-and-broccoli diets. We calculate your exact calorie and macronutrient targets so you can eat meals you love, travel, and dine out with friends while burning body fat.",
        "method.card2_b1": "Custom grocery lists & restaurant guides",
        "method.card2_b2": "Targeted macro adjustments every 7 days",
        "method.card2_b3": "Metabolic recovery and reverse dieting",
        "method.card3_title": "3. Elite Accountability & Support",
        "method.card3_desc": "The secret to 90-day transformations isn't motivation-it's consistent accountability. Direct private WhatsApp access to Coach Alex Rivera for quick answers whenever you need them.",
        "method.card3_b1": "Weekly 15-minute 1-on-1 video deep dives",
        "method.card3_b2": "Daily check-ins & habit tracking",
        "method.card3_b3": "Mental resilience and mindset mentoring",
        "results.tag": "Proven Results",
        "results.title": "Real Clients. Real Transformations.",
        "results.desc": "No filters, no unrealistic crash diets. Verified results from everyday busy professionals.",
        "results.c1_badge": "-14 kg Fat Lost | 12 Weeks",
        "results.c1_name": "Michael B. (35, Software Architect)",
        "results.c1_quote": "\"Working 60 hours a week, I thought I didn't have time. Alex gave me 45-minute efficient sessions and flexible macros. My waist dropped from 38 to 32 inches and my energy levels doubled.\"",
        "results.c2_badge": "+6 kg Lean Muscle | 16 Weeks",
        "results.c2_name": "Jason K. (29, Financial Analyst)",
        "results.c2_quote": "\"I had lifted weights for 3 years without seeing any real muscle growth. Under Alex's progressive overload protocol, my deadlift shot up by 40kg and my posture completely transformed.\"",
        "results.app_title": "Everything Managed Inside Your Pocket",
        "results.app_desc": "Track your workouts, log weights, record lift videos for review, and message Coach Alex anytime in our streamlined mobile client portal.",
        "results.guarantee_title": "100% Money-Back Transformation Guarantee",
        "results.guarantee_desc": "Follow 85% of your customized roadmap for 90 days. If you don't look and feel noticeably leaner and stronger, get a full refund.",
        "form.tag": "Take Action",
        "form.title": "Apply for 1-on-1 Private Coaching",
        "form.desc": "Because Coach Alex works closely with every athlete, client intake is strictly capped at 25 individuals to maintain world-class coaching quality.",
        "form.step1_title": "Submit Your Assessment",
        "form.step1_desc": "Fill out the quick 60-second questionnaire with your background and goals.",
        "form.step2_title": "15-Min Strategy Call",
        "form.step2_desc": "Alex personally reviews your profile and hops on a quick call to audit your roadmap.",
        "form.step3_title": "Immediate Kickoff",
        "form.step3_desc": "Receive your custom nutrition targets and workout schedule within 24 hours.",
        "form.card_title": "Client Qualification Form",
        "form.card_subtitle": "Find out if you qualify for the 90-Day Physique Program.",
        "form.name_label": "Full Name *",
        "form.phone_label": "WhatsApp / Phone *",
        "form.email_label": "Email Address",
        "form.goal_label": "What is your #1 primary fitness goal?",
        "form.goal_opt1": "Drop Fat & Reveal Definition (Lean Physique)",
        "form.goal_opt2": "Build Significant Muscle & Strength",
        "form.goal_opt3": "Body Recomposition (Lose Fat + Build Muscle)",
        "form.goal_opt4": "Energy, Posture & Athletic Longevity",
        "form.level_label": "Current Training Experience",
        "form.level_opt1": "Beginner (0 - 1 year of consistent lifting)",
        "form.level_opt2": "Intermediate (1 - 3 years of training)",
        "form.level_opt3": "Advanced (3+ years, stuck on plateau)",
        "form.btn_submit": "Submit Application & Lock Spot",
        "form.privacy": "Zero spam. Direct review by Coach Alex within 24 hours.",
        "footer.desc": "Empowering busy individuals with high-yield strength, flexible nutrition, and lasting vitality.",
        "footer.home": "Home",
        "footer.back_portfolio": "← Back to Youssef's Portfolio",
        "footer.copy": "© 2026 PulseFit Coaching. Demo crafted for freelance showcase. All rights reserved."
    },
    ar: {
        doc_title: "بولس فيت كوتشينج | برنامج تحول الجسم في 90 يوماً",
        "nav.logo_tag": "تدريب رياضي احترافي خاص",
        "nav.coach": "عن الكوتش",
        "nav.methodology": "منهجية التدريب",
        "nav.results": "قصص التحول",
        "nav.cta": "انضم للتدريب الآن",
        "hero.spots": "متبقي 4 مقاعد تدريبية خاصة فقط هذا الشهر",
        "hero.title": "غيّر شكل جسمك وطاقتك بالكامل خلال 90 يوماً.",
        "hero.desc": "توقف عن التخبط في الجيم وحميات التجويع القاسية. احصل على خطة تدريب وتغذية مبنية على أسس علمية ومصممة خصيصاً لأصحاب الجداول المزدحمة لنتائج مستدامة.",
        "hero.btn_apply": "قدّم للانضمام للتدريب الخاص",
        "hero.btn_wa": "محادثة واتساب مباشرة",
        "hero.stat1_num": "+500",
        "hero.stat1_text": "شخص حقق هدفه",
        "hero.stat2_num": "98%",
        "hero.stat2_text": "نسبة النجاح والالتزام",
        "hero.stat3_num": "4.95/5",
        "hero.stat3_text": "تقييم المشتركين",
        "hero.coach_name": "أليكس ريفيرا (CSCS)",
        "hero.coach_title": "أخصائي معتمد في الإعداد البدني والتغذية الرياضية",
        "about.tag": "مدربك الشخصي",
        "about.title": "مبني على العلم والأرقام، لا الوصفات العشوائية",
        "about.desc": "بعد أكثر من 10 سنوات من التدريب وتحقيق أهداف أكثر من 500 رجل أعمال ومهندس وموظف، أسست بولس فيت على حقيقة واحدة: أفضل نظام تدريبي هو الذي يتناسب مع نمط حياتك دون حرمان.",
        "about.cred1": "شهادة معتمدة من الرابطة الوطنية للقوة والتأهيل البدني (CSCS)",
        "about.cred2": "أخصائي تغذية رياضية متقدم من Precision Nutrition",
        "about.cred3": "مرونة غذائية كاملة 100% بدون جداول أكل مملة",
        "about.cred4": "متابعة أسبوعية عبر الفيديو لتصحيح الأداء الحركي",
        "method.tag": "أركان النجاح الثلاثة",
        "method.title": "كيف تبدو المتابعة الفردية خطوة بخطوة؟",
        "method.desc": "كل مشترك يحصل على خريطة طريق فردية تناسب جدول أوقاته، بيئة تمرينه، ومعدل حرقه.",
        "method.card1_title": "1. برنامج تدريب مخصص ومفصل",
        "method.card1_desc": "جدول تمارين تدريجي وموزع على تطبيق الهاتف مع شروحات فيديو تفصيلية لكل تمرين مع زيادة تدريجية في الأوزان والأداء.",
        "method.card1_b1": "خيارات متكاملة للجيم أو التمارين المنزلية",
        "method.card1_b2": "تصحيح فيديوهات أدائك للتمرين خلال 24 ساعة",
        "method.card1_b3": "حماية المفاصل وكسر ثبات الوزن والأداء",
        "method.badge": "ميزتنا الحصرية",
        "method.card2_title": "2. تغذية مرنة بدون حرمان",
        "method.card2_desc": "لا حاجة لأكل دجاج وأرز مسلوق فقط. نحسب احتياجك اليومي بدقة لتأكل الأكلات التي تحبها وتسافر وتستمتع بعزائمك مع استمرار حرق الدهون.",
        "method.card2_b1": "قوائم مشتريات وبدائل المطاعم الجاهزة",
        "method.card2_b2": "تعديل الماكروز أسبوعياً وفق تطور جسمك",
        "method.card2_b3": "تنشيط معدل الحرق ومنع الهدم العضلي",
        "method.card3_title": "3. متابعة ومحاسبة حقيقية يومياً",
        "method.card3_desc": "السر في تحقيق تحول الـ 90 يوماً ليس الحماس المؤقت، بل الالتزام المستمر. وصول مباشر لواتساب الكوتش للإجابة عن أسئلتك فوراً.",
        "method.card3_b1": "مكالمة فيديو أسبوعية لمراجعة النتائج والتقدم",
        "method.card3_b2": "تسجيل يومي للالتزام وبناء عادات تدوم",
        "method.card3_b3": "دعم نفسي وتحفيز دائم لتخطي العقبات",
        "results.tag": "نتائج واقعية",
        "results.title": "مشتركون حقيقيون. نتائج موثقة.",
        "results.desc": "بدون فلاتر وبدون حرمان. نتائج حقيقية لأشخاص طبيعيين مشغولين في أعمالهم.",
        "results.c1_badge": "خسارة 14 كجم دهون | 12 أسبوع",
        "results.c1_name": "مايكل ب. (35 عاماً، مهندس برمجيات)",
        "results.c1_quote": "\"مع 60 ساعة عمل أسبوعياً، اعتقدت أنه مستحيل. الكوتش أعطاني خطة ذكية 45 دقيقة يومياً وتغذية مرنة. خسرت 6 درجات في مقاس الخصر وتضاعفت طاقتي.\"",
        "results.c2_badge": "زيادة 6 كجم عضل صافي | 16 أسبوع",
        "results.c2_name": "جيسون ك. (29 عاماً، محلل مالي)",
        "results.c2_quote": "\"تدربت 3 سنوات بدون نتائج تذكر. مع خطة الكوتش في التحميل التدريجي، رفعة الديدلفت زادت 40 كجم وجسمي تغير شكله تماماً.\"",
        "results.app_title": "كل خطتك في تطبيق واحد بهاتفك",
        "results.app_desc": "تابع تمارينك، سجّل أوزانك، ارفع فيديوهات أدائك، وتواصل مع الكوتش في أي وقت بكل سهولة.",
        "results.guarantee_title": "ضمان استرجاع الأموال 100%",
        "results.guarantee_desc": "التزم بـ 85% من خطتك المخصصة لمدة 90 يوماً. إذا لم ترَ فرقاً ملحوظاً في قوتك ومظهر جسمك، تسترد كامل المبلغ بدون شروط.",
        "form.tag": "ابدأ الآن",
        "form.title": "قدّم للانضمام للتدريب الخاص 1-on-1",
        "form.desc": "لأن الكوتش يتابع كل بطل شخصياً بدقة، يتم قبول 25 مشتركاً فقط شهرياً للحفاظ على أعلى مستوى من الجودة.",
        "form.step1_title": "املأ استمارة التقييم",
        "form.step1_desc": "أجب عن الأسئلة السريعة خلال 60 ثانية لتوضيح هدفك ومستواك الحالي.",
        "form.step2_title": "مكالمة استراتيجية 15 دقيقة",
        "form.step2_desc": "يراجع الكوتش بياناتك ويتواصل معك لتحديد تفاصيل خطتك.",
        "form.step3_title": "انطلاق الخطة فوراً",
        "form.step3_desc": "استلم خطتك التدريبية والغذائية المفصلة خلال 24 ساعة وابدأ التحول.",
        "form.card_title": "استمارة تقييم المشترك",
        "form.card_subtitle": "اكتشف ما إذا كنت مؤهلاً لبرنامج تحول الـ 90 يوماً.",
        "form.name_label": "الاسم بالكامل *",
        "form.phone_label": "رقم الواتساب / الهاتف *",
        "form.email_label": "البريد الإلكتروني",
        "form.goal_label": "ما هو هدفك الأساسي رقم 1؟",
        "form.goal_opt1": "حرق الدهون وإبراز العضلات (جسم رياضي مشدود)",
        "form.goal_opt2": "بناء كتلة عضلية واكتساب قوة واضحة",
        "form.goal_opt3": "إعادة تشكيل الجسم (حرق دهون وبناء عضل معاً)",
        "form.goal_opt4": "تحسين اللياقة العامة، النشاط وتعديل القوام",
        "form.level_label": "خبرتك التدريبية الحالية",
        "form.level_opt1": "مبتدئ (أقل من سنة تمرين منتظم)",
        "form.level_opt2": "متوسط (1 إلى 3 سنوات تمرين)",
        "form.level_opt3": "متقدم (أكثر من 3 سنوات وتواجه ثباتاً)",
        "form.btn_submit": "إرسال البيانات وحجز مقعدك",
        "form.privacy": "بياناتك سرية تماماً. مراجعة شخصية من الكوتش خلال 24 ساعة.",
        "footer.desc": "تمكين المشغولين والمهنيين من بناء قوة وصحة دائمة وجسم رشيق بدون تعقيدات.",
        "footer.home": "الرئيسية",
        "footer.back_portfolio": "← العودة لمعرض أعمال يوسف",
        "footer.copy": "© 2026 تدريب بولس فيت. نموذج مخصص لمعرض خدمات الفريلانس. جميع الحقوق محفوظة."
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

    const savedTheme = localStorage.getItem('pulsefit_theme') || 'dark';
    applyTheme(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = document.body.classList.contains('dark-mode');
            const nextTheme = isDark ? 'light' : 'dark';
            applyTheme(nextTheme);
            localStorage.setItem('pulsefit_theme', nextTheme);
        });
    }

    function applyTheme(theme) {
        if (theme === 'light') {
            document.documentElement.classList.remove('dark-mode');
            document.documentElement.classList.add('light-mode');
            document.body.classList.remove('dark-mode');
            document.body.classList.add('light-mode');
            if (themeIcon) themeIcon.setAttribute('href', '#icon-moon');
        } else {
            document.documentElement.classList.remove('light-mode');
            document.documentElement.classList.add('dark-mode');
            document.body.classList.remove('light-mode');
            document.body.classList.add('dark-mode');
            if (themeIcon) themeIcon.setAttribute('href', '#icon-sun');
        }
    }
}

// Multilingual Manager (EN / AR) with RTL Support
function initLanguageManager() {
    const langToggle = document.getElementById('langToggle');
    const langLabel = document.getElementById('langLabel');

    const savedLang = localStorage.getItem('pulsefit_lang') || 'en';
    applyLanguage(savedLang);

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            const nextLang = currentLang === 'en' ? 'ar' : 'en';
            applyLanguage(nextLang);
            localStorage.setItem('pulsefit_lang', nextLang);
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

        // Translate document title
        if (dict.doc_title) {
            document.title = dict.doc_title;
        }

        // Translate data-i18n elements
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

// Interactive Coaching Application Simulation
function handleApplySubmit(event) {
    event.preventDefault();
    const form = event.target;
    const applyBtn = document.getElementById('applyBtn');
    const feedback = document.getElementById('formFeedback');

    const originalBtnContent = applyBtn.innerHTML;
    applyBtn.disabled = true;

    const isAr = currentLang === 'ar';
    applyBtn.innerHTML = `<span>${isAr ? 'جاري إرسال البيانات...' : 'Submitting Assessment...'}</span>`;

    setTimeout(() => {
        applyBtn.innerHTML = `<span>${isAr ? 'تم استلام طلبك بنجاح!' : 'Application Received!'}</span>`;
        feedback.className = 'form-feedback success';
        feedback.style.display = 'block';

        const name = form.name.value;
        const goalText = form.goal.options[form.goal.selectedIndex].text;

        if (isAr) {
            feedback.innerHTML = `<strong>تهانينا يا ${name}!</strong><br>تم استلام طلب انضمامك لهدف: <em>${goalText}</em>. سيراجع الكوتش أليكس بياناتك ويتواصل معك عبر الواتساب خلال 24 ساعة.`;
        } else {
            feedback.innerHTML = `<strong>Congratulations, ${name}!</strong><br>Your 1-on-1 coaching application for <em>${goalText}</em> has been submitted. Coach Alex Rivera will review your answers and WhatsApp you within 24 hours.`;
        }

        form.reset();

        setTimeout(() => {
            applyBtn.disabled = false;
            applyBtn.innerHTML = originalBtnContent;
        }, 4000);
    }, 650);
}

// Speculative Idle Cache Warming for Below-Fold Assets
window.addEventListener('load', () => {
    const conn = navigator.connection;
    if (conn && (conn.saveData || conn.effectiveType === '2g' || conn.effectiveType === 'slow-2g')) {
        return;
    }

    const idleQueue = [
        'assets/images/coach-about.webp',
        'assets/images/transform-1.webp',
        'assets/images/transform-2.webp',
        'assets/images/workout-app.webp'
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
