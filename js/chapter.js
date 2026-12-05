(() => {

    // =========================================
    // LANGUAGE SETTINGS
    // =========================================

    const labels = {
        en: {
            title: 'Explore Our Chapters',
            all: 'All Chapters',
            prev: 'Previous Chapter',
            next: 'Next Chapter',
            chapter: 'Chapter',
            loading: 'Loading notes…',
            error: 'Unable to load notes.',
            source: 'Source document',
            toc: 'Table of Contents',
            back: 'Back to Top'
        },

        bm: {
            title: 'Terokai Bab',
            all: 'Semua Bab',
            prev: 'Bab Sebelumnya',
            next: 'Bab Seterusnya',
            chapter: 'Bab',
            loading: 'Memuatkan nota…',
            error: 'Nota tidak dapat dimuatkan.',
            source: 'Dokumen sumber',
            toc: 'Isi Kandungan',
            back: 'Kembali ke Atas'
        },

        ar: {
            title: 'استكشف الفصول',
            all: 'جميع الفصول',
            prev: 'الفصل السابق',
            next: 'الفصل التالي',
            chapter: 'الفصل',
            loading: 'جار تحميل المحتوى…',
            error: 'تعذر تحميل المحتوى.',
            source: 'الوثيقة المصدرية',
            toc: 'جدول المحتويات',
            back: 'العودة إلى الأعلى'
        }
    };

    let requestVersion = 0;

    // =========================================
    // CREATE HTML ELEMENT
    // =========================================

    function node(tag, text, cls) {

        const e = document.createElement(tag);

        if (text !== undefined) {
            e.textContent = text;
        }

        if (cls) {
            e.className = cls;
        }

        return e;
    }

    // =========================================
    // CHAPTER IMAGE
    // =========================================

    function createImage(id, className, alt) {

        const image = document.createElement('img');

        const filename =
            'chapter' +
            String(id).padStart(2, '0');

        const extensions = [
            'jpg',
            'jpeg',
            'png',
            'webp'
        ];

        let index = 0;

        image.className = className;
        image.alt = alt;
        image.loading = 'lazy';

        function loadImage() {

            image.src =
                './assets/image/' +
                filename + '.' +
                extensions[index];
        }

        image.onerror = function () {

            index++;

            if (index < extensions.length) {

                loadImage();

            } else {

                image.style.display = 'none';

                console.warn(
                    'Image not found:', filename
                );
            }
        };

        loadImage();

        return image;
    }

    // =========================================
    // LOAD CHAPTER JSON
    // =========================================

    async function loadChapter(id) {

        const filename =
            'chapter' +
            String(id).padStart(2, '0') +
            '.json';

        const paths = [
            './content/' + filename,
            './' + filename
        ];

        const errors = [];

        for (const path of paths) {

            try {

                const res = await fetch(path, {
                    cache: 'no-store'
                });

                if (!res.ok) {
                    throw new Error(
                        'HTTP ' + res.status
                    );
                }

                const content = await res.json();

                if (!content.languages) {
                    throw new Error(
                        'Languages not found'
                    );
                }

                return content;

            } catch (error) {

                errors.push(
                    path + ': ' + error.message
                );
            }
        }

        throw new Error(errors.join(' | '));
    }

    // =========================================
    // RENDER NOTES
    // =========================================

    function renderBlocks(target, blocks) {

        let list = null;
        let key = '';

        for (const b of blocks) {

            // LISTS

            if (b.type === 'list') {

                const k =
                    b.group + ':' +
                    b.level + ':' +
                    b.ordered;

                if (!list || key !== k) {

                    list = node(
                        b.ordered ? 'ol' : 'ul'
                    );

                    target.append(list);
                    key = k;
                }

                list.append(
                    node('li', b.text)
                );

                continue;
            }

            list = null;

            // TABLES

            if (b.type === 'table') {

                const wrap = node(
                    'div',
                    undefined,
                    'notes-table-wrap'
                );

                const table = node('table');

                for (const row of b.rows) {

                    const tr = node('tr');

                    for (const cell of row) {

                        tr.append(
                            node('td', cell)
                        );
                    }

                    table.append(tr);
                }

                wrap.append(table);
                target.append(wrap);

            } else {

                // HEADINGS AND PARAGRAPHS

                const e = node(

                    b.type === 'title' ? 'h2' :
                    b.type === 'h2' ? 'h3' :
                    b.type === 'h3' ? 'h4' : 'p',

                    b.text,

                    b.type === 'verse'
                        ? 'notes-verse'
                        : ''
                );

                if (b.type === 'verse') {

                    e.dir = 'rtl';
                    e.lang = 'ar';

                } else {

                    e.dir = 'auto';
                }

                target.append(e);
            }
        }
    }

    // =========================================
    // TABLE OF CONTENTS
    // =========================================

    function createTOC(article, title) {

        const headings =
            article.querySelectorAll('h3, h4');

        if (headings.length === 0) {
            return;
        }

        const toc = node(
            'div',
            undefined,
            'chapter-toc'
        );

        toc.append(node('h2', title));

        const list = node('ul');

        headings.forEach((heading, index) => {

            heading.id = 'topic-' + (index + 1);

            const li = node('li');

            if (heading.tagName === 'H4') {
                li.className = 'toc-subtopic';
            }

            const link = node(
                'a',
                heading.textContent
            );

            link.href = '#' + heading.id;

            li.append(link);
            list.append(li);
        });

        toc.append(list);

        const mainTitle =
            article.querySelector('h2');

        if (mainTitle) {

            mainTitle.after(toc);

        } else {

            article.insertBefore(
                toc,
                headings[0]
            );
        }
    }

    // =========================================
    // BACK TO TOP BUTTON
    // =========================================

    function createBackToTop(title) {

        let button =
            document.getElementById('backToTop');

        if (!button) {

            button = node('button', '↑');

            button.id = 'backToTop';
            button.type = 'button';

            document.body.append(button);

            button.addEventListener('click', () => {

                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });

            window.addEventListener('scroll', () => {

                button.classList.toggle(
                    'visible',
                    window.scrollY > 400
                );
            });
        }

        button.title = title;
        button.setAttribute('aria-label', title);

        button.classList.toggle(
            'visible',
            window.scrollY > 400
        );
    }

    // =========================================
    // MAIN RENDER FUNCTION
    // =========================================

    async function renderNotes() {

        const version = ++requestVersion;

        const lang =
            localStorage.getItem('selectedLanguage')
            || 'en';

        const l = labels[lang] ? lang : 'en';
        const t = labels[l];

        document.documentElement.lang =
            l === 'bm' ? 'ms' : l;

        document.documentElement.dir =
            l === 'ar' ? 'rtl' : 'ltr';

        document.body.classList.toggle(
            'rtl',
            l === 'ar'
        );

        const root =
            document.getElementById('chapterNotes');

        const pageTitle =
            document.getElementById('pageTitle');

        if (!root) {
            console.error('chapterNotes not found');
            return;
        }

        root.replaceChildren();

        if (pageTitle) {
            pageTitle.textContent = t.title;
        }

        const data =
            window.chaptersData ||
            (
                typeof chapters !== 'undefined'
                    ? chapters
                    : []
            );

        const raw =
            new URLSearchParams(
                location.search
            ).get('chapter');

        const id = Number(raw);

        createBackToTop(t.back);

        // =====================================
        // EXPLORE PAGE - ALL 15 CHAPTERS
        // =====================================

        if (
            raw === null ||
            !Number.isInteger(id) ||
            id < 1 ||
            id > 15
        ) {

            const grid = node(
                'div',
                undefined,
                'chapter-grid'
            );

            for (let i = 1; i <= 15; i++) {

                const c = Array.isArray(data)

                    ? data.find(
                        x => Number(x.id) === i
                    )

                    : undefined;

                const title =
                    c?.title?.[l] ||
                    t.chapter + ' ' + i;

                const a = node(
                    'a',
                    undefined,
                    'chapter-card notes-card'
                );

                a.href =
                    'explore.html?chapter=' + i;

                // CHAPTER CARD IMAGE

                a.append(
                    createImage(
                        i,
                        'chapter-card-image',
                        title
                    )
                );

                const info = node(
                    'div',
                    undefined,
                    'chapter-card-info'
                );

                info.append(

                    node(
                        'small',
                        t.chapter + ' ' + i
                    ),

                    node('h3', title),

                    node(
                        'p',
                        c?.subtitle?.[l] || ''
                    )
                );

                a.append(info);
                grid.append(a);
            }

            root.append(grid);

            return;
        }

        // =====================================
        // INDIVIDUAL CHAPTER PAGE
        // =====================================

        root.append(node('p', t.loading));

        try {

            const content = await loadChapter(id);

            if (version !== requestVersion) {
                return;
            }

            if (!Array.isArray(content.languages?.[l])) {

                throw new Error(
                    'Missing language: ' + l
                );
            }

            root.replaceChildren();

            const article = node(
                'article',
                undefined,
                'chapter-detail-card source-notes'
            );

            // CHAPTER NUMBER

            article.append(

                node(
                    'span',
                    t.chapter + ' ' +
                    String(id).padStart(2, '0'),
                    'detail-chapter-number'
                )
            );

            // CHAPTER BANNER IMAGE

            article.append(

                createImage(
                    id,
                    'chapter-banner-image',
                    t.chapter + ' ' + id
                )
            );

            // DISPLAY NOTES

            renderBlocks(
                article,
                content.languages[l]
            );

            // TABLE OF CONTENTS

            createTOC(article, t.toc);

            // SOURCE DOCUMENT

            if (content.source) {

                article.append(

                    node(
                        'p',
                        t.source + ': ' +
                        content.source,
                        'notes-source'
                    )
                );
            }

            // =================================
            // CHAPTER NAVIGATION
            // =================================

            const nav = node(
                'div',
                undefined,
                'chapter-navigation'
            );

            const navigation = [
                [t.prev, id - 1],
                [t.all, null],
                [t.next, id + 1]
            ];

            for (const [label, num] of navigation) {

                if (
                    num !== null &&
                    (num < 1 || num > 15)
                ) {
                    continue;
                }

                const a = node(
                    'a',
                    label,
                    'chapter-nav-button'
                );

                a.href = num === null

                    ? 'explore.html'

                    : 'explore.html?chapter=' + num;

                nav.append(a);
            }

            article.append(nav);
            root.append(article);

        } catch (error) {

            if (version === requestVersion) {

                root.replaceChildren(

                    node(
                        'p',
                        t.error,
                        'notes-error'
                    ),

                    node(
                        'p',
                        String(error)
                    )
                );
            }

            console.error(error);
        }
    }

    // =========================================
    // INITIALIZE WEBSITE
    // =========================================

    function initialize() {

        const select =
            document.getElementById('languageSelect');

        if (select) {

            select.value =
                localStorage.getItem('selectedLanguage')
                || 'en';

            select.addEventListener('change', () => {

                localStorage.setItem(
                    'selectedLanguage',
                    select.value
                );

                renderNotes();
            });
        }

        renderNotes();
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

// =================================
// HIDE SOURCE DOCUMENT BOX
// =================================

(function () {

    function hideSourceDocument() {

        document.querySelectorAll(
            '.source-notes p, ' +
            '.source-notes div, ' +
            '.source-notes small, ' +
            '.source-notes footer'
        ).forEach(element => {

            const text = element.textContent.trim();

            if (
                element.children.length === 0 &&
                /\.docx\s*$/i.test(text) &&
                /^(Source document|Dokumen sumber|Sumber dokumen|الوثيقة المصدرية|المصدر|مصدر الوثيقة)/i.test(text)
            ) {

                element.style.display = 'none';

            }

        });

    }

    hideSourceDocument();

    const observer = new MutationObserver(
        hideSourceDocument
    );

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

})();
