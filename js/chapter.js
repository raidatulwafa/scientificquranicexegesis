const chapterPageTranslations = {
    en: {
        pageTitle: "Explore Our Chapters",
        pageDescription: "Discover the connection between Quranic verses, Islamic interpretation and scientific knowledge.",
        chapter: "CHAPTER",
        reference: "Quranic Reference",
        introduction: "Introduction",
        verse: "Quranic Verse",
        tafsir: "Tafsir of the Verse",
        science: "Scientific Explanation",
        relationship: "Quran and Science",
        video: "Video Learning",
        audio: "Quran Recitation",
        references: "References",
        previous: "← Previous Chapter",
        next: "Next Chapter →",
        all: "All Chapters",
        introText: "This chapter introduces the topic of {topic}. It provides an overview of the subject and its relevance to the study of the Quran.",
        tafsirText: "This section will present an explanation of the selected verse based on recognised classical and contemporary tafsir sources. The interpretation should be checked against the original references.",
        scienceText: "This section will explain the relevant scientific concepts, terminology and findings using reliable academic sources.",
        relationshipText: "This section will discuss the relationship between the Quranic verse and the scientific topic. It will distinguish the established tafsir from scientific observations and interpretations.",
        versePlaceholder: "The verified Arabic verse will be added here.",
        translationPlaceholder: "An authenticated translation of the verse will be added here.",
        videoPlaceholder: "Educational video will be added here.",
        audioPlaceholder: "Quranic recitation audio will be added here.",
        referencePlaceholder: "Verified Quranic, tafsir and scientific references will be added here.",
        invalid: "Chapter not found",
        invalidText: "Please select a chapter from the Explore page."
    },

    bm: {
        pageTitle: "Terokai Bab Kami",
        pageDescription: "Terokai hubungan antara ayat al-Quran, tafsiran Islam dan pengetahuan saintifik.",
        chapter: "BAB",
        reference: "Rujukan al-Quran",
        introduction: "Pengenalan",
        verse: "Ayat al-Quran",
        tafsir: "Tafsir Ayat",
        science: "Penjelasan Saintifik",
        relationship: "Al-Quran dan Sains",
        video: "Pembelajaran Video",
        audio: "Bacaan al-Quran",
        references: "Rujukan",
        previous: "← Bab Sebelumnya",
        next: "Bab Seterusnya →",
        all: "Semua Bab",
        introText: "Bab ini memperkenalkan topik {topic}. Ia memberikan gambaran umum tentang bidang tersebut serta kaitannya dengan kajian al-Quran.",
        tafsirText: "Bahagian ini akan membentangkan penjelasan ayat terpilih berdasarkan sumber tafsir klasik dan kontemporari yang diiktiraf. Huraian perlu disemak berdasarkan sumber asal.",
        scienceText: "Bahagian ini akan menerangkan konsep, istilah dan penemuan saintifik yang berkaitan dengan menggunakan sumber akademik yang boleh dipercayai.",
        relationshipText: "Bahagian ini membincangkan hubungan antara ayat al-Quran dengan topik saintifik. Huraian tafsir yang muktabar akan dibezakan daripada pemerhatian dan pentafsiran saintifik.",
        versePlaceholder: "Teks Arab ayat yang telah disahkan akan dimasukkan di sini.",
        translationPlaceholder: "Terjemahan ayat yang disahkan akan dimasukkan di sini.",
        videoPlaceholder: "Video pendidikan akan dimasukkan di sini.",
        audioPlaceholder: "Audio bacaan al-Quran akan dimasukkan di sini.",
        referencePlaceholder: "Rujukan al-Quran, tafsir dan sumber saintifik yang disahkan akan dimasukkan di sini.",
        invalid: "Bab tidak dijumpai",
        invalidText: "Sila pilih bab melalui halaman Explore."
    },

    ar: {
        pageTitle: "استكشف فصولنا",
        pageDescription: "اكتشف العلاقة بين آيات القرآن والتفسير الإسلامي والمعرفة العلمية.",
        chapter: "الفصل",
        reference: "المرجع القرآني",
        introduction: "المقدمة",
        verse: "الآية القرآنية",
        tafsir: "تفسير الآية",
        science: "التفسير العلمي",
        relationship: "القرآن والعلم",
        video: "التعلم بالفيديو",
        audio: "تلاوة القرآن",
        references: "المراجع",
        previous: "← الفصل السابق",
        next: "الفصل التالي →",
        all: "جميع الفصول",
        introText: "يقدم هذا الفصل موضوع {topic}، ويعرض لمحة عامة عن هذا المجال وصلته بدراسة القرآن الكريم.",
        tafsirText: "يعرض هذا القسم تفسير الآية المختارة بالاعتماد على مصادر تفسيرية معتمدة قديمة ومعاصرة، مع ضرورة الرجوع إلى المصادر الأصلية.",
        scienceText: "يشرح هذا القسم المفاهيم والمصطلحات والنتائج العلمية ذات الصلة بالاعتماد على مصادر أكاديمية موثوقة.",
        relationshipText: "يناقش هذا القسم العلاقة بين الآية القرآنية والموضوع العلمي، مع التمييز بين التفسير المعتمد والملاحظات والتفسيرات العلمية.",
        versePlaceholder: "سيُضاف النص العربي الموثق للآية هنا.",
        translationPlaceholder: "ستُضاف ترجمة موثوقة للآية هنا.",
        videoPlaceholder: "سيُضاف الفيديو التعليمي هنا.",
        audioPlaceholder: "ستُضاف تلاوة القرآن الكريم هنا.",
        referencePlaceholder: "ستُضاف المراجع القرآنية والتفسيرية والعلمية الموثقة هنا.",
        invalid: "الفصل غير موجود",
        invalidText: "يرجى اختيار فصل من صفحة الاستكشاف."
    }
};

function getChapterLanguage() {
    const language = localStorage.getItem("selectedLanguage") || "en";
    return chapterPageTranslations[language] ? language : "en";
}

function getChapterReference(chapter, language) {
    if (typeof chapter.reference === "string") {
        return chapter.reference;
    }

    return chapter.reference[language] || chapter.reference.en;
}

function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}

function renderChapterPage(language = getChapterLanguage()) {
    const chapters = window.chaptersData || [];
    const params = new URLSearchParams(window.location.search);
    const chapterId = Number(params.get("chapter"));
    const chapter = chapters.find(item => item.id === chapterId);

    const lang = chapterPageTranslations[language]
        ? language
        : "en";

    const t = chapterPageTranslations[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("rtl", lang === "ar");

    if (!chapter) {
        setText("chapterTitle", t.invalid);
        setText("chapterIntroduction", t.invalidText);
        setText("pageTitle", t.pageTitle);
        return;
    }

    const title = chapter.title[lang] || chapter.title.en;
    const subtitle = chapter.subtitle[lang] || chapter.subtitle.en;
    const reference = getChapterReference(chapter, lang);

    setText("pageTitle", t.pageTitle);
    setText("pageDescription", t.pageDescription);

    setText("chapterNumber", `${t.chapter} ${String(chapter.id).padStart(2, "0")}`);
    setText("chapterReference", `${t.reference}: ${reference}`);

    setText("chapterTitle", title);
    setText("chapterSubtitle", subtitle);
    setText("breadcrumbTitle", title);

    setText(
        "chapterIntroduction",
        t.introText.replace("{topic}", subtitle)
    );

    setText("introHeading", t.introduction);
    setText("introContent", t.introText.replace("{topic}", subtitle));

    setText("verseHeading", t.verse);
    setText("verseReference", reference);
    setText("arabicVerse", t.versePlaceholder);
    setText("verseTranslation", t.translationPlaceholder);

    setText("tafsirHeading", t.tafsir);
    setText("tafsirContent", t.tafsirText);

    setText("scienceHeading", t.science);
    setText("scienceContent", t.scienceText);

    setText("relationshipHeading", t.relationship);
    setText("relationshipContent", t.relationshipText);

    setText("videoHeading", t.video);
    setText("audioHeading", t.audio);
    setText("referencesHeading", t.references);

    const previousButton = document.getElementById("previousChapter");
    const nextButton = document.getElementById("nextChapter");

    previousButton.textContent = t.previous;
    nextButton.textContent = t.next;

    previousButton.disabled = chapter.id === 1;
    nextButton.disabled = chapter.id === chapters.length;

    previousButton.onclick = () => {
        if (chapter.id > 1) {
            window.location.href = `explore.html?chapter=${chapter.id - 1}`;
        }
    };

    nextButton.onclick = () => {
        if (chapter.id < chapters.length) {
            window.location.href = `explore.html?chapter=${chapter.id + 1}`;
        }
    };

    const allButton = document.querySelector(".back-chapters-button");

    if (allButton) {
        allButton.textContent = t.all;
    }

    const mediaPlaceholder = document.querySelector(".media-placeholder p");
    const audioPlaceholder = document.querySelector(".audio-placeholder p");

    if (mediaPlaceholder) {
        mediaPlaceholder.textContent = t.videoPlaceholder;
    }

    if (audioPlaceholder) {
        audioPlaceholder.textContent = t.audioPlaceholder;
    }

    const referenceList = document.getElementById("referencesList");

    if (referenceList) {
        referenceList.innerHTML = "";

        const item = document.createElement("li");
        item.textContent = t.referencePlaceholder;
        referenceList.appendChild(item);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const languageSelect = document.getElementById("languageSelect");

    renderChapterPage();

    if (languageSelect) {
        languageSelect.addEventListener("change", event => {
            renderChapterPage(event.target.value);
        });
    }
});
