
(() => {

    // ==========================================
    // LANGUAGE SETTINGS
    // ==========================================

    const labels = {
        en: {
            title: 'Explore Our Chapters',
            all: 'All Chapters',
            prev: 'Previous Chapter',
            next: 'Next Chapter',
            chapter: 'Chapter',
            loading: 'Loading notes…',
            error: 'Unable to load notes. Please check the chapter file.',
            source: 'Source document'
        },

        bm: {
            title: 'Terokai Bab',
            all: 'Semua Bab',
            prev: 'Bab Sebelumnya',
            next: 'Bab Seterusnya',
            chapter: 'Bab',
            loading: 'Memuatkan nota…',
            error: 'Nota tidak dapat dimuatkan. Sila semak fail bab.',
            source: 'Dokumen sumber'
        },

        ar: {
            title: 'استكشف الفصول',
            all: 'جميع الفصول',
            prev: 'الفصل السابق',
            next: 'الفصل التالي',
            chapter: 'الفصل',
            loading: 'جار تحميل المحتوى…',
            error: 'تعذر تحميل المحتوى. يرجى التحقق من الملف.',
            source: 'الوثيقة المصدرية'
        }
    };

    let requestVersion = 0;

    // ==========================================
    // CREATE HTML ELEMENT
    // ==========================================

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
    
    // ==========================================
    // DISPLAY NOTES CONTENT
    // ==========================================

    function renderBlocks(target, blocks) {

        let list = null;
        let key = '';

        for (const b of blocks) {

            // LIST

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

                list.append(node('li', b.text));

                continue;
            }

            list = null;

            // TABLE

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
                        tr.append(node('td', cell));
                    }

                    table.append(tr);
                }

                wrap.append(table);
                target.append(wrap);

            } else {

                // TITLE, PARAGRAPH AND QURAN VERSE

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

    // ==========================================
    // LOAD JSON FILE
    // ==========================================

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

                console.log('Loading:', path);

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
                        'Invalid JSON: languages not found'
                    );
                }

                console.log(
                    'Chapter loaded successfully:',
                    path
                );

                return content;

            } catch (error) {

                errors.push(
                    path + ': ' + error.message
                );

                console.warn(
                    'Unable to load:',
                    path,
                    error
                );
            }
        }

        throw new Error(errors.join(' | '));
    }

    // ==========================================
    // RENDER CHAPTER PAGE
    // ==========================================

    async function renderNotes() {

        const version = ++requestVersion;

        const lang =
            localStorage.getItem('selectedLanguage')
            || 'en';

        const l = labels[lang] ? lang : 'en';

        const t = labels[l];

        // LANGUAGE DIRECTION

        document.documentElement.lang =
            l === 'bm' ? 'ms' : l;

        document.documentElement.dir =
            l === 'ar' ? 'rtl' : 'ltr';

        document.body.classList.toggle(
            'rtl',
            l === 'ar'
        );

        // FIND HTML CONTAINER

        const root =
            document.getElementById('chapterNotes');

        const pageTitle =
            document.getElementById('pageTitle');

        if (!root) {

            console.error(
                'HTML element #chapterNotes not found.'
            );

            return;
        }

        root.replaceChildren();

        if (pageTitle) {
            pageTitle.textContent = t.title;
        }

        // GET CHAPTER DATA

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

        // ======================================
        // DISPLAY ALL 15 CHAPTERS
        // ======================================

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
                    ? data.find(x => Number(x.id) === i)
                    : undefined;

                const a = node(
                    'a',
                    undefined,
                    'chapter-card notes-card'
                );

                a.href =
                    'explore.html?chapter=' + i;

                a.append(

                    node(
                        'small',
                        t.chapter + ' ' + i
                    ),

                    node(
                        'h3',
                        c?.title?.[l] ||
                        t.chapter + ' ' + i
                    ),

                    node(
                        'p',
                        c?.subtitle?.[l] || ''
                    )
                );

                grid.append(a);
            }

            root.append(grid);

            return;
        }

        // ======================================
        // DISPLAY INDIVIDUAL CHAPTER
        // ======================================

        root.append(
            node('p', t.loading)
        );

        try {

            const content = await loadChapter(id);

            if (version !== requestVersion) {
                return;
            }

            // CHECK LANGUAGE CONTENT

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

// CHAPTER IMAGE

const image = document.createElement('img');

image.src =
    'assets/image/chapter' +
    String(id).padStart(2, '0') +
    '.jpg';

image.alt = t.chapter + ' ' + id;

image.className = 'chapter-banner-image';

image.onerror = function () {
    this.style.display = 'none';
};

article.append(image);
            
            // DISPLAY NOTES

            renderBlocks(
                article,
                content.languages[l]
            );

            // SOURCE DOCUMENT

            if (content.source) {

                article.append(

                    node(
                        'p',
                        t.source + ': ' + content.source,
                        'notes-source'
                    )
                );
            }

            // ==================================
            // CHAPTER NAVIGATION
            // ==================================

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

        } catch (e) {

            if (version === requestVersion) {

                root.replaceChildren(

                    node(
                        'p',
                        t.error,
                        'notes-error'
                    ),

                    node(
                        'p',
                        String(e)
                    )
                );
            }

            console.error(e);
        }
    }

    // ==========================================
    // INITIALIZE WEBSITE
    // ==========================================

    function initialize() {

        const s =
            document.getElementById('languageSelect');

        if (s) {

            s.value =
                localStorage.getItem('selectedLanguage')
                || 'en';

            s.addEventListener('change', () => {

                localStorage.setItem(
                    'selectedLanguage',
                    s.value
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
