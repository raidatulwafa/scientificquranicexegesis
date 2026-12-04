
(function () {

    'use strict';

    const TOTAL_CHAPTERS = 15;

    const STORAGE_KEY =
        'quranScienceCompletedChapters';

    let memoryProgress = [];

    // =====================================
    // LANGUAGE TRANSLATIONS
    // =====================================

    const labels = {

        en: {
            title: 'My Learning Progress',
            chapters: 'Chapters',
            completed: 'Completed',
            remaining: 'Remaining',
            continue: 'Continue Learning',
            reset: 'Reset Progress',
            confirmReset:
                'Are you sure you want to reset your learning progress?',
            finishTitle: 'Completed This Chapter?',
            finishText:
                'Mark this chapter as completed to record your learning progress.',
            mark: 'Mark as Completed',
            unmark: '✓ Completed — Undo',
            badge: '✓ Completed',
            allDone:
                'Congratulations! All chapters completed!'
        },

        bm: {
            title: 'Kemajuan Pembelajaran Saya',
            chapters: 'Bab',
            completed: 'Selesai',
            remaining: 'Belum Selesai',
            continue: 'Sambung Pembelajaran',
            reset: 'Tetapkan Semula Kemajuan',
            confirmReset:
                'Adakah anda pasti mahu menetapkan semula kemajuan pembelajaran?',
            finishTitle: 'Sudah Selesai Bab Ini?',
            finishText:
                'Tandakan bab ini sebagai selesai untuk merekod kemajuan pembelajaran anda.',
            mark: 'Tandakan Sebagai Selesai',
            unmark: '✓ Selesai — Batal',
            badge: '✓ Selesai',
            allDone:
                'Tahniah! Semua bab telah diselesaikan!'
        },

        ar: {
            title: 'تقدم التعلم الخاص بي',
            chapters: 'الفصول',
            completed: 'مكتمل',
            remaining: 'متبقي',
            continue: 'متابعة التعلم',
            reset: 'إعادة ضبط التقدم',
            confirmReset:
                'هل أنت متأكد من إعادة ضبط تقدم التعلم؟',
            finishTitle: 'هل أكملت هذا الفصل؟',
            finishText:
                'حدد هذا الفصل كمكتمل لتسجيل تقدمك في التعلم.',
            mark: 'تحديد كمكتمل',
            unmark: '✓ مكتمل — تراجع',
            badge: '✓ مكتمل',
            allDone:
                'تهانينا! لقد أكملت جميع الفصول!'
        }

    };

    function getLanguage() {

        let lang = 'en';

        try {
            lang = localStorage.getItem(
                'selectedLanguage'
            ) || 'en';
        } catch (error) {}

        return labels[lang] ? lang : 'en';

    }

    // =====================================
    // GET SAVED PROGRESS
    // =====================================

    function getProgress() {

        try {

            const data = JSON.parse(
                localStorage.getItem(STORAGE_KEY)
                || '[]'
            );

            if (!Array.isArray(data)) {
                return [];
            }

            return [...new Set(data.map(Number))]
                .filter(id =>
                    Number.isInteger(id) &&
                    id >= 1 &&
                    id <= TOTAL_CHAPTERS
                );

        } catch (error) {

            return memoryProgress.slice();

        }

    }

    // SAVE PROGRESS

    function saveProgress(progress) {

        memoryProgress = progress.slice();

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(progress)
            );

        } catch (error) {

            console.warn(
                'Learning progress cannot be saved permanently.'
            );

        }

    }

    // CURRENT CHAPTER

    function getCurrentChapter() {

        const id = Number(
            new URLSearchParams(
                window.location.search
            ).get('chapter')
        );

        return Number.isInteger(id) &&
            id >= 1 &&
            id <= TOTAL_CHAPTERS
            ? id : null;

    }

    // TOGGLE CHAPTER COMPLETION

    function toggleChapter(id) {

        let progress = getProgress();

        if (progress.includes(id)) {

            progress = progress.filter(
                chapter => chapter !== id
            );

        } else {

            progress.push(id);

        }

        saveProgress(progress);

        updateProgressUI();

    }

    // =====================================
    // CREATE ELEMENT
    // =====================================

    function createElement(tag, className, text) {

        const element =
            document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (text !== undefined) {
            element.textContent = text;
        }

        return element;

    }

    // =====================================
    // PROGRESS DASHBOARD
    // =====================================

    function renderDashboard(root, lang, progress) {

        const t = labels[lang];

        let dashboard = root.querySelector(
            '.learning-progress-dashboard'
        );

        const signature =
            lang + ':' + progress.slice().sort(
                (a, b) => a - b
            ).join(',');

        if (
            dashboard &&
            dashboard.dataset.signature === signature
        ) {
            return;
        }

        if (!dashboard) {

            dashboard = createElement(
                'section',
                'learning-progress-dashboard'
            );

            root.prepend(dashboard);

        }

        dashboard.dataset.signature = signature;

        dashboard.dir =
            lang === 'ar' ? 'rtl' : 'ltr';

        dashboard.replaceChildren();

        const count = progress.length;

        const percent = Math.round(
            count / TOTAL_CHAPTERS * 100
        );

        dashboard.append(

            createElement(
                'h2',
                '',
                t.title
            ),

            createElement(
                'div',
                'learning-progress-count',
                count + ' / ' +
                TOTAL_CHAPTERS + ' ' +
                t.chapters
            )

        );

        const track = createElement(
            'div',
            'learning-progress-track'
        );

        track.setAttribute('role', 'progressbar');

        track.setAttribute('aria-label', t.title);

        track.setAttribute('aria-valuemin', '0');

        track.setAttribute('aria-valuemax', '100');

        track.setAttribute(
            'aria-valuenow',
            String(percent)
        );

        const fill = createElement(
            'div',
            'learning-progress-fill'
        );

        fill.style.width = percent + '%';

        track.append(fill);

        dashboard.append(

            track,

            createElement(
                'div',
                'learning-progress-percent',
                percent + '%'
            )

        );

        const stats = createElement(
            'div',
            'learning-progress-stats'
        );

        function addStat(value, label) {

            const box = createElement(
                'div',
                'learning-stat'
            );

            box.append(

                createElement(
                    'strong', '', value
                ),

                createElement(
                    'span', '', label
                )

            );

            stats.append(box);

        }

        addStat(count, t.completed);

        addStat(
            TOTAL_CHAPTERS - count,
            t.remaining
        );

        dashboard.append(stats);

        const actions = createElement(
            'div',
            'learning-progress-actions'
        );

        // Find first incomplete chapter

        let nextChapter = null;

        for (
            let i = 1;
            i <= TOTAL_CHAPTERS;
            i++
        ) {

            if (!progress.includes(i)) {

                nextChapter = i;

                break;

            }

        }

        if (nextChapter !== null) {

            const continueButton = createElement(
                'a',
                'learning-continue-btn',
                t.continue + ' →'
            );

            continueButton.href =
                'explore.html?chapter=' +
                nextChapter;

            actions.append(continueButton);

        } else {

            dashboard.append(
                createElement(
                    'p', '', t.allDone
                )
            );

        }

        const resetButton = createElement(
            'button',
            'learning-reset-btn',
            t.reset
        );

        resetButton.type = 'button';

        resetButton.addEventListener(
            'click',
            function () {

                if (window.confirm(t.confirmReset)) {

                    saveProgress([]);

                    updateProgressUI();

                }

            }
        );

        actions.append(resetButton);

        dashboard.append(actions);

    }

    // =====================================
    // CHAPTER COMPLETION BUTTON
    // =====================================

    function renderCompletionBox(
        article, id, lang, progress
    ) {

        const t = labels[lang];

        const completed =
            progress.includes(id);

        const signature =
            id + ':' + lang + ':' + completed;

        let box = article.querySelector(
            '.chapter-completion-box'
        );

        if (
            box &&
            box.dataset.signature === signature
        ) {
            return;
        }

        if (!box) {

            box = createElement(
                'section',
                'chapter-completion-box'
            );

            const navigation = article.querySelector(
                '.chapter-navigation'
            );

            if (navigation) {

                navigation.before(box);

            } else {

                article.append(box);

            }

        }

        box.dataset.signature = signature;

        box.dir =
            lang === 'ar' ? 'rtl' : 'ltr';

        box.replaceChildren();

        // Use h2 to avoid adding this box
        // to the existing h3/h4 contents list.

        const title = createElement(
            'h2',
            '',
            t.finishTitle
        );

        const description = createElement(
            'p',
            '',
            t.finishText
        );

        const button = createElement(
            'button',
            'chapter-complete-btn',
            completed ? t.unmark : t.mark
        );

        button.type = 'button';

        button.setAttribute(
            'aria-pressed',
            String(completed)
        );

        button.classList.toggle(
            'is-completed',
            completed
        );

        button.addEventListener(
            'click',
            function () {

                toggleChapter(id);

            }
        );

        box.append(
            title,
            description,
            button
        );

    }

    // =====================================
    // UPDATE CHAPTER CARD STATUS
    // =====================================

    function updateChapterCards(root, lang, progress) {

        const t = labels[lang];

        const links = root.querySelectorAll(
            'a[href*="chapter="]'
        );

        links.forEach(link => {

            if (link.closest(
                '.learning-progress-dashboard'
            )) {
                return;
            }

            let id;

            try {

                const url = new URL(
                    link.href,
                    window.location.href
                );

                id = Number(
                    url.searchParams.get('chapter')
                );

            } catch (error) {
                return;
            }

            if (
                !Number.isInteger(id) ||
                id < 1 ||
                id > TOTAL_CHAPTERS
            ) {
                return;
            }

            const card = link.closest(
                '.chapter-card, .topic-card'
            ) || link;

            const completed =
                progress.includes(id);

            let badge = card.querySelector(
                '.learning-card-status'
            );

            card.classList.toggle(
                'learning-card-completed',
                completed
            );

            if (completed) {

                if (!badge) {

                    badge = createElement(
                        'span',
                        'learning-card-status',
                        t.badge
                    );

                    card.append(badge);

                } else if (
                    badge.textContent !== t.badge
                ) {

                    badge.textContent = t.badge;

                }

            } else if (badge) {

                badge.remove();

            }

        });

    }

    // =====================================
    // UPDATE USER INTERFACE
    // =====================================

    function updateProgressUI() {

        const root = document.getElementById(
            'chapterNotes'
        );

        if (!root) {
            return;
        }

        const lang = getLanguage();

        const progress = getProgress();

        const id = getCurrentChapter();

        if (id !== null) {

            const article = root.querySelector(
                '.source-notes'
            );

            if (article) {

                renderCompletionBox(
                    article,
                    id,
                    lang,
                    progress
                );

            }

        } else {

            renderDashboard(
                root,
                lang,
                progress
            );

            updateChapterCards(
                root,
                lang,
                progress
            );

        }

    }

    // =====================================
    // INITIALIZE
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
                updateProgressUI
            );

            observer.observe(root, {
                childList: true,
                subtree: true
            });

            const languageSelect =
                document.getElementById(
                    'languageSelect'
                );

            if (languageSelect) {

                languageSelect.addEventListener(
                    'change',
                    function () {

                        setTimeout(
                            updateProgressUI,
                            100
                        );

                    }
                );

            }

            window.addEventListener(
                'storage',
                updateProgressUI
            );

            updateProgressUI();

        }
    );

})();
