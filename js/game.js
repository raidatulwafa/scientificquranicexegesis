/* =========================================
   LEARNING GAMES SYSTEM
========================================= */

(function () {

    "use strict";

    /* =====================================
       THREE LANGUAGE TRANSLATIONS
    ===================================== */

    const translations = {

        /* ENGLISH */

        en: {

            brand: "Scientific Quranic Exegesis",

            home: "Home",
            explore: "Explore",
            games: "Games",
            about: "About Us",

            pageTitle: "Learning Games",

            subtitle: "Learn, Play and Discover",

            chooseGame: "Choose Your Game",

            description:
                "Explore Quranic science through interactive educational games.",

            quizTitle: "Quiz Challenge",

            quizDescription:
                "Test your understanding of Quranic verses and scientific concepts.",

            memoryTitle: "Memory Puzzle",

            memoryDescription:
                "Match related scientific concepts and strengthen your memory.",

            wordTitle: "Word Search",

            wordDescription:
                "Discover hidden words related to Quranic science and interpretation.",

            fillTitle: "Fill in the Blanks",

            fillDescription:
                "Complete the missing words using your scientific knowledge.",

            playNow: "Play Now",

            comingSoon:
                "This game is currently under development. Stay tuned!",

            footerText:
                "Connecting Revelation and Scientific Knowledge"

        },

        /* BAHASA MELAYU */

        bm: {

            brand: "Tafsir Saintifik al-Quran",

            home: "Utama",
            explore: "Terokai",
            games: "Permainan",
            about: "Tentang Kami",

            pageTitle: "Permainan Pembelajaran",

            subtitle: "Belajar, Bermain dan Meneroka",

            chooseGame: "Pilih Permainan Anda",

            description:
                "Terokai sains al-Quran melalui permainan pendidikan yang interaktif.",

            quizTitle: "Cabaran Kuiz",

            quizDescription:
                "Uji kefahaman anda tentang ayat al-Quran dan konsep saintifik.",

            memoryTitle: "Teka-teki Memori",

            memoryDescription:
                "Padankan konsep saintifik yang berkaitan dan tingkatkan daya ingatan anda.",

            wordTitle: "Cari Perkataan",

            wordDescription:
                "Cari perkataan tersembunyi berkaitan sains dan tafsir al-Quran.",

            fillTitle: "Isi Tempat Kosong",

            fillDescription:
                "Lengkapkan perkataan yang hilang menggunakan pengetahuan saintifik anda.",

            playNow: "Main Sekarang",

            comingSoon:
                "Permainan ini sedang dibangunkan. Nantikan kemunculannya!",

            footerText:
                "Menghubungkan Wahyu dan Pengetahuan Saintifik"

        },

        /* ARABIC */

        ar: {

            brand: "التفسير العلمي للقرآن",

            home: "الرئيسية",
            explore: "استكشف",
            games: "الألعاب",
            about: "من نحن",

            pageTitle: "الألعاب التعليمية",

            subtitle: "تعلّم والعب واكتشف",

            chooseGame: "اختر لعبتك",

            description:
                "استكشف العلوم القرآنية من خلال الألعاب التعليمية التفاعلية.",

            quizTitle: "تحدي الاختبار",

            quizDescription:
                "اختبر فهمك للآيات القرآنية والمفاهيم العلمية.",

            memoryTitle: "لعبة الذاكرة",

            memoryDescription:
                "طابق المفاهيم العلمية المرتبطة وعزّز ذاكرتك.",

            wordTitle: "البحث عن الكلمات",

            wordDescription:
                "اكتشف الكلمات المخفية المتعلقة بالعلوم القرآنية والتفسير.",

            fillTitle: "املأ الفراغات",

            fillDescription:
                "أكمل الكلمات الناقصة باستخدام معرفتك العلمية.",

            playNow: "العب الآن",

            comingSoon:
                "هذه اللعبة قيد التطوير. ترقبوا إطلاقها قريبًا!",

            footerText:
                "الربط بين الوحي والمعرفة العلمية"

        }

    };

    /* =====================================
       AVAILABLE GAMES
    ===================================== */

    const availableGames = {

        "quiz.html": false,

        "memory.html": false,

        "wordsearch.html": false,

        "fillblanks.html": false

    };

    /* =====================================
       LANGUAGE SYSTEM
    ===================================== */

    let currentLanguage = "en";

    function getSavedLanguage() {

        try {

            const saved = localStorage.getItem(
                "selectedLanguage"
            );

            if (saved === "ms") return "bm";

            return translations[saved]
                ? saved
                : "en";

        } catch (error) {

            return "en";

        }

    }

    function applyLanguage(language) {

        if (!translations[language]) {

            language = "en";

        }

        currentLanguage = language;

        const text = translations[language];

        document.documentElement.lang =
            language === "bm" ? "ms" : language;

        document.documentElement.dir =
            language === "ar" ? "rtl" : "ltr";

        document.title =
            text.pageTitle + " | " + text.brand;

        document.querySelectorAll(
            "[data-game]"
        ).forEach(function (element) {

            const key = element.dataset.game;

            if (text[key] !== undefined) {

                element.textContent = text[key];

            }

        });

        const selector = document.getElementById(
            "languageSelect"
        );

        if (selector) {

            selector.value = language;

        }

        try {

            localStorage.setItem(
                "selectedLanguage",
                language
            );

        } catch (error) {

            // Language still works without storage.

        }

        const notification = document.getElementById(
            "gameNotification"
        );

        if (notification && !notification.hidden) {

            document.getElementById(
                "notificationText"
            ).textContent = text.comingSoon;

        }

    }

    /* =====================================
       GAME BUTTONS
    ===================================== */

    let notificationTimer;

    function showNotification() {

        const notification = document.getElementById(
            "gameNotification"
        );

        const message = document.getElementById(
            "notificationText"
        );

        if (!notification || !message) return;

        message.textContent =
            translations[currentLanguage].comingSoon;

        notification.hidden = false;

        clearTimeout(notificationTimer);

        notificationTimer = setTimeout(function () {

            notification.hidden = true;

        }, 4500);

    }

    function initializeButtons() {

        document.querySelectorAll(
            ".game-button"
        ).forEach(function (button) {

            button.addEventListener(
                "click",
                function () {

                    const target = button.dataset.target;

                    if (availableGames[target] === true) {

                        window.location.href = target;

                    } else {

                        showNotification();

                    }

                }

            );

        });

        const closeButton = document.getElementById(
            "closeNotification"
        );

        if (closeButton) {

            closeButton.addEventListener(
                "click",
                function () {

                    document.getElementById(
                        "gameNotification"
                    ).hidden = true;

                    clearTimeout(notificationTimer);

                }
            );

        }

    }

    /* =====================================
       SCROLL REVEAL ANIMATION
    ===================================== */

    function initializeMotion() {

        if (
            !("IntersectionObserver" in window) ||
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) {

            return;

        }

        const cards = document.querySelectorAll(
            ".game-card"
        );

        document.documentElement.classList.add(
            "games-motion-ready"
        );

        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "game-visible"
                        );

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.1
            }

        );

        cards.forEach(function (card) {

            observer.observe(card);

        });

    }

    /* =====================================
       INITIALIZE PAGE
    ===================================== */

    function initializeGames() {

        applyLanguage(getSavedLanguage());

        const selector = document.getElementById(
            "languageSelect"
        );

        if (selector) {

            selector.addEventListener(
                "change",
                function () {

                    applyLanguage(selector.value);

                }
            );

        }

        initializeButtons();

        initializeMotion();

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeGames
        );

    } else {

        initializeGames();

    }

})();
