const chapters = [
    {
        id: 1,
        title: {
            en: "Introduction to Scientific Quranic Exegesis",
            bm: "Pengenalan kepada Tafsir Ilmi al-Quran",
            ar: "مقدمة في التفسير العلمي للقرآن الكريم"
        },
        subtitle: {
            en: "Its Development, Scientific Exegesis and I'jaz Ilmi",
            bm: "Perkembangan, Tafsir Saintifik dan I'jaz Ilmi",
            ar: "نشأته وتطوره وعلاقته بالإعجاز العلمي"
        },
        reference: {
            en: "General Introduction",
            bm: "Pengenalan Umum",
            ar: "مقدمة عامة"
        }
    },
    {
        id: 2,
        title: {
            en: "Meteorology",
            bm: "Meteorologi",
            ar: "علم الأرصاد الجوية"
        },
        subtitle: {
            en: "The Phenomena of Lightning and Thunder",
            bm: "Fenomena Kilat dan Guruh",
            ar: "ظاهرتا البرق والرعد"
        },
        reference: "Al-Baqarah 2:19"
    },
    {
        id: 3,
        title: {
            en: "Astrophysics",
            bm: "Astrofizik",
            ar: "الفيزياء الفلكية"
        },
        subtitle: {
            en: "The Creation and Integrity of the Heavens",
            bm: "Penciptaan dan Kesempurnaan Langit",
            ar: "خلق السماوات وإحكام بنائها"
        },
        reference: "Al-Baqarah 2:22"
    },
    {
        id: 4,
        title: {
            en: "Entomology",
            bm: "Entomologi",
            ar: "علم الحشرات"
        },
        subtitle: {
            en: "The Wonders of Insect Creation",
            bm: "Keajaiban Penciptaan Serangga",
            ar: "عجائب خلق الحشرات"
        },
        reference: "Al-Baqarah 2:26"
    },
    {
        id: 5,
        title: {
            en: "Geology",
            bm: "Geologi",
            ar: "علم الجيولوجيا"
        },
        subtitle: {
            en: "The Diversity of Rocks and the Lessons They Offer to Humanity",
            bm: "Kepelbagaian Batu-Batuan dan Pengajarannya kepada Manusia",
            ar: "تنوع الصخور والعبر المستفادة منها"
        },
        reference: "Al-Baqarah 2:74"
    },
    {
        id: 6,
        title: {
            en: "Gynaecology",
            bm: "Ginekologi",
            ar: "طب النساء"
        },
        subtitle: {
            en: "The Wisdom Behind the Prohibition of Sexual Intercourse During Menstruation",
            bm: "Hikmah Larangan Persetubuhan Ketika Haid",
            ar: "الحكمة من تحريم الجماع أثناء الحيض"
        },
        reference: "Al-Baqarah 2:222"
    },
    {
        id: 7,
        title: {
            en: "Dermatology",
            bm: "Dermatologi",
            ar: "علم الأمراض الجلدية"
        },
        subtitle: {
            en: "The Layers and Functions of Human Skin",
            bm: "Lapisan dan Fungsi Kulit Manusia",
            ar: "طبقات جلد الإنسان ووظائفه"
        },
        reference: "An-Nisa' 4:56"
    },
    {
        id: 8,
        title: {
            en: "Ornithology",
            bm: "Ornitologi",
            ar: "علم الطيور"
        },
        subtitle: {
            en: "The Life of Crows from Historical and Contemporary Perspectives",
            bm: "Kehidupan Burung Gagak dari Perspektif Sejarah dan Kontemporari",
            ar: "حياة الغربان من منظور تاريخي ومعاصر"
        },
        reference: "Al-Ma'idah 5:31"
    },
    {
        id: 9,
        title: {
            en: "Geodesy",
            bm: "Geodesi",
            ar: "علم الجيوديسيا"
        },
        subtitle: {
            en: "The Geographical Position of Makkah at the Centre of the Earth's Landmass",
            bm: "Kedudukan Geografi Makkah di Pusat Daratan Bumi",
            ar: "الموقع الجغرافي لمكة بالنسبة إلى يابسة الأرض"
        },
        reference: "Al-An'am 6:92"
    },
    {
        id: 10,
        title: {
            en: "Atmospheric Science",
            bm: "Sains Atmosfera",
            ar: "علم الغلاف الجوي"
        },
        subtitle: {
            en: "Changes in Atmospheric Oxygen Levels with Increasing Altitude",
            bm: "Perubahan Tahap Oksigen Atmosfera Mengikut Peningkatan Altitud",
            ar: "تغير مستويات الأكسجين في الغلاف الجوي مع الارتفاع"
        },
        reference: "Al-An'am 6:125"
    },
    {
        id: 11,
        title: {
            en: "Apidology and Apitherapy",
            bm: "Apidologi dan Apiterapi",
            ar: "علم النحل والعلاج بمنتجاته"
        },
        subtitle: {
            en: "The Wonders of Bees and the Therapeutic Properties of Honey",
            bm: "Keajaiban Lebah dan Sifat Terapeutik Madu",
            ar: "عجائب النحل والخصائص العلاجية للعسل"
        },
        reference: "An-Nahl 16:68–69"
    },
    {
        id: 12,
        title: {
            en: "Embryology",
            bm: "Embriologi",
            ar: "علم الأجنة"
        },
        subtitle: {
            en: "The Stages of Human Creation in the Womb",
            bm: "Peringkat Penciptaan Manusia di dalam Rahim",
            ar: "مراحل خلق الإنسان في الرحم"
        },
        reference: "Al-Hajj 22:5"
    },
    {
        id: 13,
        title: {
            en: "Oceanography",
            bm: "Oseanografi",
            ar: "علم المحيطات"
        },
        subtitle: {
            en: "The Barrier Between Saltwater and Freshwater",
            bm: "Pemisah antara Air Masin dan Air Tawar",
            ar: "الحاجز بين المياه المالحة والعذبة"
        },
        reference: "Al-Furqan 25:53"
    },
    {
        id: 14,
        title: {
            en: "Metallurgy",
            bm: "Metalurgi",
            ar: "علم الفلزات"
        },
        subtitle: {
            en: "Iron as a Foundation of Human Civilisation",
            bm: "Besi sebagai Asas Ketamadunan Manusia",
            ar: "الحديد أساس الحضارة الإنسانية"
        },
        reference: "Al-Hadid 57:25"
    },
    {
        id: 15,
        title: {
            en: "Geomorphology and Geotectonics",
            bm: "Geomorfologi dan Geotektonik",
            ar: "علم أشكال سطح الأرض والتكتونية الأرضية"
        },
        subtitle: {
            en: "The Role of Mountains in the Structure of the Earth",
            bm: "Peranan Gunung dalam Struktur Bumi",
            ar: "دور الجبال في بنية الأرض"
        },
        reference: "An-Naba' 78:6–7"
    }
];

const translations = {
    en: {
        chapterLabel: "CHAPTER",
        referenceLabel: "Quranic Reference",
        exploreTitle: "Explore Our Chapters",
        exploreDescription: "Discover the relationship between Quranic verses and the wonders of the natural world.",
        startLearning: "Start Learning",
        readMore: "Explore Chapter"
    },
    bm: {
        chapterLabel: "BAB",
        referenceLabel: "Rujukan al-Quran",
        exploreTitle: "Terokai Bab Kami",
        exploreDescription: "Terokai hubungan antara ayat al-Quran dengan keajaiban alam semula jadi.",
        startLearning: "Mula Belajar",
        readMore: "Terokai Bab"
    },
    ar: {
        chapterLabel: "الفصل",
        referenceLabel: "المرجع القرآني",
        exploreTitle: "استكشف فصولنا",
        exploreDescription: "اكتشف العلاقة بين آيات القرآن وعجائب العالم الطبيعي.",
        startLearning: "ابدأ التعلم",
        readMore: "استكشف الفصل"
    }
};

// Get selected language
function getCurrentLanguage() {
    return localStorage.getItem("selectedLanguage") || "en";
}

// Render all chapters
function renderChapters(language = getCurrentLanguage()) {
    const chapterGrid = document.getElementById("chapterGrid");

    if (!chapterGrid) return;

    const lang = translations[language] ? language : "en";

    chapterGrid.innerHTML = chapters.map(chapter => `
        <article class="chapter-card">
            <div class="chapter-number">
                ${translations[lang].chapterLabel} ${chapter.id}
            </div>

            <h3>${chapter.title[lang]}</h3>

            <p class="chapter-subtitle">
                ${chapter.subtitle[lang]}
            </p>

            <div class="chapter-reference">
                <strong>${translations[lang].referenceLabel}:</strong>
                ${typeof chapter.reference === "string"
                    ? chapter.reference
                    : chapter.reference[lang]}
            </div>

            <a href="explore.html?chapter=${chapter.id}" class="chapter-link">
                ${translations[lang].readMore} →
            </a>
        </article>
    `).join("");

     // Make chapter data available to other JavaScript files
window.chaptersData = chapters;
    
}

// Change website language
function changeLanguage(language) {
    const lang = translations[language] ? language : "en";

    localStorage.setItem("selectedLanguage", lang);

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.body.classList.toggle("rtl", lang === "ar");

    // Update homepage chapter section
    renderChapters(lang);

    // Update translated text
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");

        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
}

// Initialize website
document.addEventListener("DOMContentLoaded", () => {
    const languageSelect = document.getElementById("languageSelect");

    const savedLanguage = getCurrentLanguage();

    if (languageSelect) {
        languageSelect.value = savedLanguage;

        languageSelect.addEventListener("change", event => {
            changeLanguage(event.target.value);
        });
    }

    changeLanguage(savedLanguage);
});
