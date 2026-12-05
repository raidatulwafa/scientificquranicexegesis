(function () {
    'use strict';

    const languageData = {

        en: {
            siteName: "Scientific Quranic Exegesis",
            home: "Home",
            explore: "Explore",
            games: "Games",
            about: "About Us",

            heroTitle: "Welcome to Scientific Quranic Exegesis",

            heroDesc: "Explore the connection between the Quran and the wonders of the natural world through knowledge, reflection and discovery.",

            start: "Start Learning →",

            vision: "Our Vision",

            visionText: "To inspire people to appreciate the Quran as a source of guidance, reflection and knowledge about the wonders of creation.",

            mission: "Our Mission",

            missionText: "To provide an engaging educational platform that connects Quranic verses, authentic interpretations and scientific knowledge.",

            exploreTitle: "Explore 15 Chapters",
            explorePageTitle: "Explore Our Chapters",

            gamesTitle: "Interactive Games",

            quiz: "Quiz Challenge",
            quizDesc: "Test your knowledge with exciting questions.",

            memory: "Memory Puzzle",
            memoryDesc: "Match related concepts and improve your memory.",

            wordsearch: "Word Search",
            wordDesc: "Find hidden scientific and Quranic terms.",

            fill: "Fill in the Blanks",
            fillDesc: "Complete sentences to test your understanding.",

            playNow: "Play Now →",

            footerText: "Explore, reflect and discover the wonders of creation.",

            copyright: "© 2026 Scientific Quranic Exegesis. All Rights Reserved.",

            language: "Website language"
        },

        bm: {
            siteName: "Tafsir Saintifik al-Quran",
            home: "Utama",
            explore: "Terokai",
            games: "Permainan",
            about: "Tentang Kami",

            heroTitle: "Selamat Datang ke Tafsir Saintifik al-Quran",

            heroDesc: "Terokai hubungan antara al-Quran dengan keajaiban alam semula jadi melalui ilmu, penghayatan dan penemuan.",

            start: "Mula Belajar →",

            vision: "Visi Kami",

            visionText: "Memberi inspirasi kepada masyarakat untuk menghargai al-Quran sebagai sumber petunjuk, penghayatan dan ilmu tentang keajaiban penciptaan.",

            mission: "Misi Kami",

            missionText: "Menyediakan platform pendidikan yang menarik dengan menghubungkan ayat-ayat al-Quran, tafsiran yang sahih dan pengetahuan saintifik.",

            exploreTitle: "Terokai 15 Bab",
            explorePageTitle: "Terokai Bab Kami",

            gamesTitle: "Permainan Interaktif",

            quiz: "Cabaran Kuiz",
            quizDesc: "Uji pengetahuan anda dengan soalan yang menarik.",

            memory: "Teka-teki Memori",
            memoryDesc: "Padankan konsep berkaitan dan tingkatkan daya ingatan anda.",

            wordsearch: "Carian Perkataan",
            wordDesc: "Cari istilah saintifik dan al-Quran yang tersembunyi.",

            fill: "Isi Tempat Kosong",
            fillDesc: "Lengkapkan ayat untuk menguji kefahaman anda.",

            playNow: "Main Sekarang →",

            footerText: "Terokai, hayati dan temui keajaiban penciptaan.",

            copyright: "© 2026 Tafsir Saintifik al-Quran. Hak Cipta Terpelihara.",

            language: "Bahasa laman web"
        },

        ar: {
            siteName: "التفسير العلمي للقرآن",
            home: "الرئيسية",
            explore: "استكشف",
            games: "الألعاب",
            about: "من نحن",

            heroTitle: "مرحبًا بكم في التفسير العلمي للقرآن",

            heroDesc: "استكشف العلاقة بين القرآن الكريم وعجائب العالم الطبيعي من خلال المعرفة والتدبر والاكتشاف.",

            start: "ابدأ التعلم ←",

            vision: "رؤيتنا",

            visionText: "إلهام الناس لتقدير القرآن الكريم بوصفه مصدرًا للهداية والتدبر والمعرفة بعجائب الخلق.",

            mission: "رسالتنا",

            missionText: "توفير منصة تعليمية جذابة تربط بين الآيات القرآنية والتفسيرات الموثوقة والمعرفة العلمية.",

            exploreTitle: "استكشف ١٥ فصلًا",
            explorePageTitle: "استكشف فصولنا",

            gamesTitle: "الألعاب التفاعلية",

            quiz: "تحدي الاختبار",
            quizDesc: "اختبر معرفتك من خلال أسئلة ممتعة.",

            memory: "لغز الذاكرة",
            memoryDesc: "طابق المفاهيم المرتبطة وحسّن ذاكرتك.",

            wordsearch: "البحث عن الكلمات",
            wordDesc: "ابحث عن المصطلحات العلمية والقرآنية المخفية.",

            fill: "املأ الفراغات",
            fillDesc: "أكمل الجمل لاختبار فهمك.",

            playNow: "العب الآن ←",

            footerText: "استكشف وتدبر واكتشف عجائب الخلق.",

            copyright: "© 2026 التفسير العلمي للقرآن. جميع الحقوق محفوظة.",

            language: "لغة الموقع"
        }
    };

    // GET CURRENT LANGUAGE

    function getLanguage() {

        const lang = localStorage.getItem(
            'selectedLanguage'
        ) || 'en';

        return languageData[lang] ? lang : 'en';
    }

    // UPDATE TEXT SAFELY

    function setText(element, value) {

        if (element && element.textContent !== value) {
            element.textContent = value;
        }
    }

    // TRANSLATE HERO WITHOUT LOSING DESIGN

    function translateHero(lang) {

        const hero = document.querySelector(
            '.hero h1'
        );

        if (!hero) return;

        const titles = {

            en: 'Welcome to <br><span>Scientific Quranic</span><br>Exegesis',

            bm: 'Selamat Datang ke <br><span>Tafsir Saintifik</span><br>al-Quran',

            ar: 'مرحبًا بكم في <br><span>التفسير العلمي</span><br>للقرآن'
        };

        if (hero.innerHTML !== titles[lang]) {
            hero.innerHTML = titles[lang];
        }
    }

    // TRANSLATE NAVIGATION

    function translateNavbar(t) {

        const navKeys = {

            'index.html': 'home',
            'explore.html': 'explore',
            'games.html': 'games',
            'about.html': 'about'
        };

        document.querySelectorAll(
            '.navbar nav a'
        ).forEach(link => {

            const href = link.getAttribute('href');
            const key = navKeys[href];

            if (key) {
                setText(link, t[key]);
            }
        });

        const logo = document.querySelector(
            '.navbar .logo'
        );

        if (logo) {

            let logoText = logo.querySelector(
                '.global-logo-text'
            );

            if (!logoText) {

                logoText = document.createElement('span');

                logoText.className = 'global-logo-text';

                const icon = logo.querySelector(
                    '.logo-icon'
                );

                if (icon) {
                    logo.replaceChildren(icon, logoText);
                } else {
                    logo.replaceChildren(logoText);
                }
            }

            setText(logoText, t.siteName);
        }
    }

    // TRANSLATE FOOTER

    function translateFooter(t) {

        const footerLogo = document.querySelector(
            '.footer-logo'
        );

        if (footerLogo) {

            let name = footerLogo.querySelector(
                '.global-footer-name'
            );

            if (!name) {

                name = document.createElement('span');

                name.className = 'global-footer-name';

                const icon = footerLogo.querySelector('span');

                if (icon) {
                    footerLogo.replaceChildren(icon, name);
                } else {
                    footerLogo.replaceChildren(name);
                }
            }

            setText(name, t.siteName);
        }

        setText(
            document.querySelector('.copyright'),
            t.copyright
        );

        const footer = document.querySelector('.footer');

        if (footer && footer.children.length === 0) {
            setText(footer, t.siteName);
        }
    }

    // APPLY LANGUAGE TO WEBSITE

    function applyGlobalLanguage() {

        const lang = getLanguage();

        const t = languageData[lang];

        const isArabic = lang === 'ar';

        document.documentElement.lang =
            lang === 'bm' ? 'ms' : lang;

        document.documentElement.dir =
            isArabic ? 'rtl' : 'ltr';

        document.body.classList.toggle(
            'rtl', isArabic
        );

        // TRANSLATE STATIC TEXT

        document.querySelectorAll(
            '[data-i18n]'
        ).forEach(element => {

            const key = element.dataset.i18n;

            // Keep hero design and chapter content

            if (
                key === 'heroTitle' ||
                element.closest('.source-notes')
            ) {
                return;
            }

            if (t[key] !== undefined) {
                setText(element, t[key]);
            }
        });

        translateHero(lang);

        translateNavbar(t);

        translateFooter(t);

        // EXPLORE PAGE TITLE

        const pageTitle = document.getElementById(
            'pageTitle'
        );

        const chapter = new URLSearchParams(
            window.location.search
        ).get('chapter');

        if (pageTitle && !chapter) {

            setText(
                pageTitle,
                t.explorePageTitle
            );
        }

        // UPDATE LANGUAGE SELECTOR

        const selector = document.getElementById(
            'languageSelect'
        );

        if (selector) {

            selector.value = lang;

            selector.setAttribute(
                'aria-label', t.language
            );
        }

        // WEBSITE TITLE

        document.title = t.siteName;
    }

    // INITIALIZE

    function initialize() {

        const selector = document.getElementById(
            'languageSelect'
        );

        if (selector) {

            selector.value = getLanguage();

            selector.addEventListener(
                'change',
                function () {

                    const lang = selector.value;

                    if (!languageData[lang]) return;

                    localStorage.setItem(
                        'selectedLanguage', lang
                    );

                    // Reload so all existing modules
                    // use the same selected language.

                    window.location.reload();
                },
                true
            );
        }

        applyGlobalLanguage();

        // Translate content added by existing scripts.

        const observer = new MutationObserver(
            applyGlobalLanguage
        );

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            initialize
        );

    } else {

        initialize();

    }

})();
