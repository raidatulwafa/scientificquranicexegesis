(function () {

    'use strict';

    // =====================================
    // SECTION CLASSIFICATION
    // ENGLISH, MALAY AND ARABIC
    // =====================================

    const sectionTypes = {

        translation: [
            'translation',
            'quranic translation',
            'verse translation',
            'translation of the verse',
            'terjemahan',
            'terjemahan ayat',
            'maksud ayat',
            'ترجمة الآية',
            'الترجمة',
            'معنى الآية'
        ],

        verse: [
            'quranic verse',
            'quran verse',
            'ayat al-quran',
            'ayat al quran',
            'ayat al-quran dan bacaan',
            'الآية القرآنية',
            'الآيات القرآنية',
            'نص الآية'
        ],

        science: [
            'scientific explanation',
            'scientific interpretation',
            'scientific perspective',
            'scientific discussion',
            'scientific facts',
            'scientific analysis',
            'penerangan saintifik',
            'penjelasan saintifik',
            'fakta saintifik',
            'perspektif sains',
            'huraian saintifik',
            'tafsir saintifik',
            'التفسير العلمي',
            'الشرح العلمي',
            'الحقائق العلمية',
            'الإعجاز العلمي'
        ],

        takeaways: [
            'key takeaways',
            'summary',
            'conclusion',
            'lessons learned',
            'rumusan',
            'kesimpulan',
            'pengajaran',
            'ringkasan',
            'الخلاصة',
            'الخاتمة',
            'الدروس المستفادة',
            'الاستنتاج'
        ],

        references: [
            'references',
            'reference',
            'bibliography',
            'sources',
            'rujukan',
            'senarai rujukan',
            'sumber rujukan',
            'المراجع',
            'المصادر',
            'المصادر والمراجع'
        ]

    };

    // NORMALIZE HEADING TEXT

    function normalizeText(text) {

        return text
            .toLowerCase()
            .replace(/[\u064B-\u065F\u0670]/g, '')
            .replace(/^[\d.\s):\-–]+/, '')
            .replace(/[:：]\s*$/, '')
            .replace(/\s+/g, ' ')
            .trim();

    }

    // IDENTIFY SECTION TYPE

    function identifySection(text) {

        const title = normalizeText(text);

        for (const [type, keywords]
            of Object.entries(sectionTypes)) {

            if (keywords.some(keyword =>
                title === normalizeText(keyword)
            )) {

                return type;

            }

        }

        return null;

    }

    // EXCLUDE EXISTING WEBSITE FEATURES

    function isExcluded(element) {

        return element.closest(
            '.learning-media, ' +
            '.chapter-navigation, ' +
            '.chapter-cover, ' +
            '.chapter-banner, ' +
            '.interactive-toc, ' +
            '.chapter-toc, ' +
            '.table-of-contents, ' +
            '.notes-toc, ' +
            '.reading-progress-label, ' +
            '.toc-box'
        );

    }

    // APPLY DESIGN TO CHAPTER CONTENT

    function designContent() {

        const article = document.querySelector(
            '#chapterNotes .source-notes'
        );

        if (!article) {
            return;
        }

        const headings = Array.from(
            article.querySelectorAll('h2, h3, h4')
        );

        headings.forEach(heading => {

            if (isExcluded(heading)) {
                return;
            }

            const type = identifySection(
                heading.textContent
            );

            if (!type) {
                return;
            }

            const content = [];

            let next = heading.nextElementSibling;

            // Collect text until the next heading

            while (next) {

                if (
                    next.matches('h1, h2, h3, h4, h5, h6') ||
                    isExcluded(next)
                ) {
                    break;
                }

                if (!next.matches(
                    'p, ul, ol, blockquote'
                )) {
                    break;
                }

                content.push(next);

                next = next.nextElementSibling;

            }

            if (!content.length) {
                return;
            }

            // Apply heading style

            heading.classList.add(
                'content-section-heading',
                type + '-heading'
            );

            // Apply content style

            content.forEach(element => {

                element.classList.add(
                    'content-section-body',
                    type + '-content'
                );

                element.classList.remove(
                    'content-section-end'
                );

            });

            // Round the last content box

            content[content.length - 1]
                .classList.add(
                    'content-section-end'
                );

        });

    }

    // =====================================
    // INITIALIZATION
    // =====================================

    document.addEventListener(
        'DOMContentLoaded',
        function () {

            const root = document.getElementById(
                'chapterNotes'
            );

            if (!root) {
                return;
            }

            const observer = new MutationObserver(
                designContent
            );

            observer.observe(root, {
                childList: true,
                subtree: true,
                characterData: true
            });

            designContent();

            const languageSelect =
                document.getElementById(
                    'languageSelect'
                );

            if (languageSelect) {

                languageSelect.addEventListener(
                    'change',
                    function () {

                        setTimeout(designContent, 100);

                    }
                );

            }

        }
    );

})();
