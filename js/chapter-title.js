(function () {

    "use strict";

    // =================================
    // CHAPTER TITLES IN THREE LANGUAGES
    // =================================

    const chapterTitles = {

        1: {
            en: "Introduction",
            bm: "Pengenalan",
            ar: "المقدمة"
        },

        2: {
            en: "Meteorology",
            bm: "Meteorologi",
            ar: "علم الأرصاد الجوية"
        },

        3: {
            en: "Astrophysics",
            bm: "Astrofizik",
            ar: "الفيزياء الفلكية"
        },

        4: {
            en: "Entomology",
            bm: "Entomologi",
            ar: "علم الحشرات"
        },

        5: {
            en: "Geology",
            bm: "Geologi",
            ar: "علم الجيولوجيا"
        },

        6: {
            en: "Gynaecology",
            bm: "Ginekologi",
            ar: "طب النساء"
        },

        7: {
            en: "Dermatology",
            bm: "Dermatologi",
            ar: "علم الأمراض الجلدية"
        },

        8: {
            en: "Ornithology",
            bm: "Ornitologi",
            ar: "علم الطيور"
        },

        9: {
            en: "Geodesy",
            bm: "Geodesi",
            ar: "علم الجيوديسيا"
        },

        10: {
            en: "Atmospheric Science",
            bm: "Sains Atmosfera",
            ar: "علم الغلاف الجوي"
        },

        11: {
            en: "Apidology & Apitherapy",
            bm: "Apidologi dan Apiterapi",
            ar: "علم النحل والعلاج بمنتجاته"
        },

        12: {
            en: "Embryology",
            bm: "Embriologi",
            ar: "علم الأجنة"
        },

        13: {
            en: "Oceanography",
            bm: "Oseanografi",
            ar: "علم المحيطات"
        },

        14: {
            en: "Metallurgy",
            bm: "Metalurgi",
            ar: "علم الفلزات"
        },

        15: {
            en: "Geomorphology & Geotectonics",
            bm: "Geomorfologi dan Geotektonik",
            ar: "علم أشكال سطح الأرض والتكتونية الأرضية"
        }

    };

    // =================================
    // EXPLORE PAGE DEFAULT TITLE
    // =================================

    const defaultTitles = {

        en: "Explore Our Chapters",

        bm: "Terokai Bab Kami",

        ar: "استكشف فصولنا"

    };

    // =================================
    // UPDATE CHAPTER BANNER TITLE
    // =================================

    function updateChapterTitle() {

        const params = new URLSearchParams(
            window.location.search
        );

        const chapter = Number(
            params.get("chapter")
        );

        let lang = localStorage.getItem(
            "selectedLanguage"
        ) || "en";

        if (!defaultTitles[lang]) {
            lang = "en";
        }

        const title = document.getElementById(
            "pageTitle"
        );

        if (!title) return;

        // Select chapter title or default title

        const newTitle = chapterTitles[chapter]

            ? chapterTitles[chapter][lang]

            : defaultTitles[lang];

        // Prevent conflict with old translation

        title.removeAttribute("data-i18n");

        // Update banner title

        if (title.textContent.trim() !== newTitle) {

            title.textContent = newTitle;

        }

    }

    // =================================
    // INITIALIZE
    // =================================

    function initialize() {

        updateChapterTitle();

        const selector = document.getElementById(
            "languageSelect"
        );

        if (selector) {

            selector.addEventListener(
                "change",
                function () {

                    setTimeout(
                        updateChapterTitle,
                        100
                    );

                }
            );

        }

        // Keep title updated when content changes

        const observer = new MutationObserver(
            updateChapterTitle
        );

        observer.observe(document.body, {

            childList: true,

            subtree: true,

            characterData: true

        });

        window.addEventListener(
            "popstate",
            updateChapterTitle
        );

        window.addEventListener(
            "storage",
            updateChapterTitle
        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialize
        );

    } else {

        initialize();

    }

})();
