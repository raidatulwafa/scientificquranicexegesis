(function () {

    "use strict";

    // =========================================
    // SECTION CATEGORIES
    // =========================================

    const categories = {

        translation: [
            "translation",
            "meaning of the verse",
            "terjemahan",
            "maksud ayat",
            "ترجمة",
            "معنى الآية"
        ],

        tafsir: [
            "tafsir",
            "interpretation",
            "exegesis",
            "tafsiran",
            "penafsiran",
            "تفسير"
        ],

        science: [
            "scientific",
            "science",
            "scientific explanation",
            "saintifik",
            "sains",
            "علمي",
            "العلمية"
        ],

        conclusion: [
            "conclusion",
            "lessons",
            "reflection",
            "summary",
            "kesimpulan",
            "pengajaran",
            "rumusan",
            "الخاتمة",
            "الدروس",
            "العبر",
            "الاستنتاج"
        ],

        references: [
            "references",
            "bibliography",
            "rujukan",
            "bibliografi",
            "المراجع",
            "المصادر"
        ]

    };

    // =========================================
    // GET SECTION TYPE
    // =========================================

    function getCategory(text) {

        const value = text.toLowerCase().trim();

        for (const [category, words]
            of Object.entries(categories)) {

            if (
                words.some(word =>
                    value.includes(word)
                )
            ) {

                return category;

            }

        }

        return null;

    }

    // =========================================
    // STYLE ORIGINAL CHAPTER HEADINGS
    // =========================================

    function styleHeadings(article) {

        Array.from(article.children)
            .forEach(heading => {

                if (heading.tagName === "H3") {

                    heading.classList.add(
                        "layout-heading"
                    );

                } else if (
                    heading.tagName === "H4"
                ) {

                    heading.classList.add(
                        "layout-subheading"
                    );

                } else {

                    return;

                }

                const category = getCategory(
                    heading.textContent
                );

                if (category) {

                    heading.classList.add(
                        "layout-" + category
                    );

                }

            });

    }

    // =========================================
    // STYLE CHAPTER IMAGE
    // =========================================

    function styleImage(article) {

        const image = article.querySelector(
            ".chapter-banner-image"
        );

        if (image) {

            image.classList.add(
                "chapter-cover"
            );

        }

    }

    // =========================================
    // MOVE AUDIO BELOW QURANIC VERSE
    // =========================================

    function moveAudio(article) {

        const verse = article.querySelector(
            ".notes-verse"
        );

        const media = article.querySelector(
            ".learning-media"
        );

        if (!media) return;

        const audio = media.querySelector(
            ".quran-audio-box"
        );

        if (!verse || !audio) return;

        // Keep original audio players and links

        media.classList.add(
            "chapter-inline-audio"
        );

        // Avoid repeated movement

        if (
            verse.nextElementSibling !== media
        ) {

            verse.after(media);

        }

    }

    // =========================================
    // HIDE UNNECESSARY ELEMENTS
    // =========================================

    function hideExtras(article) {

        article.querySelectorAll(
            ".notes-source, " +
            ".reading-progress-label, " +
            ".reading-progress-container"
        ).forEach(element => {

            element.hidden = true;

        });

    }

    // =========================================
    // MAIN CHAPTER LAYOUT
    // =========================================

    function applyLayout() {

        const root = document.getElementById(
            "chapterNotes"
        );

        if (!root) return;

        const id = Number(
            new URLSearchParams(
                window.location.search
            ).get("chapter")
        );

        const article = root.querySelector(
            ".source-notes"
        );

        const isChapter =
            Number.isInteger(id) &&
            id >= 1 &&
            id <= 15 &&
            Boolean(article);

        document.body.classList.toggle(
            "chapter-layout-active",
            isChapter
        );

        if (!isChapter) return;

        article.classList.add(
            "modern-chapter"
        );

        styleImage(article);

        styleHeadings(article);

        moveAudio(article);

        hideExtras(article);

    }

    // =========================================
    // INITIALIZE
    // =========================================

    function initialize() {

        const root = document.getElementById(
            "chapterNotes"
        );

        if (!root) return;

        let scheduled = false;

        const observer = new MutationObserver(
            function () {

                if (scheduled) return;

                scheduled = true;

                requestAnimationFrame(() => {

                    scheduled = false;

                    applyLayout();

                });

            }
        );

        observer.observe(root, {

            childList: true,

            subtree: true

        });

        applyLayout();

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

// =========================================
// MOVE TABLE OF CONTENTS BELOW CHAPTER IMAGE
// =========================================

(function () {

    "use strict";

    function rearrangeChapter() {

        const article = document.querySelector(
            "#chapterNotes .source-notes"
        );

        if (!article) return;

        // Find chapter image

        const image = article.querySelector(
            ".chapter-banner-image, " +
            ".chapter-cover img, " +
            ".chapter-banner img, " +
            "img.chapter-cover, " +
            "img.chapter-banner"
        );

        // Find Table of Contents

        const toc = article.querySelector(
            ".interactive-toc"
        ) || article.querySelector(
            ".chapter-toc, " +
            ".toc-box, " +
            ".table-of-contents, " +
            ".notes-toc"
        );

        if (!image || !toc) return;

        // Find the main image container

        let imageContainer = image;

        while (
            imageContainer.parentElement &&
            imageContainer.parentElement !== article
        ) {

            imageContainer =
                imageContainer.parentElement;

        }

        if (
            imageContainer.parentElement !== article ||
            imageContainer.contains(toc)
        ) return;

        // Move Table of Contents below image

        if (
            imageContainer.nextElementSibling !== toc
        ) {

            imageContainer.after(toc);

        }

    }

    function initialize() {

        const root = document.getElementById(
            "chapterNotes"
        );

        if (!root) return;

        rearrangeChapter();

        const observer = new MutationObserver(
            rearrangeChapter
        );

        observer.observe(root, {

            childList: true,
            subtree: true

        });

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
