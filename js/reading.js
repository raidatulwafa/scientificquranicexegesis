(function () {

    'use strict';

    // LANGUAGE TRANSLATIONS

    const readingLabels = {

        en: {
            contents: 'Table of Contents',
            progress: 'Reading Progress'
        },

        bm: {
            contents: 'Isi Kandungan',
            progress: 'Kemajuan Bacaan'
        },

        ar: {
            contents: 'جدول المحتويات',
            progress: 'تقدم القراءة'
        }

    };

    let currentArticle = null;
    let currentLanguage = null;
    let headings = [];
    let tocLinks = [];
    let progressBar = null;
    let percentage = null;

    function getLanguage() {

        const lang = localStorage.getItem(
            'selectedLanguage'
        ) || 'en';

        return readingLabels[lang] ? lang : 'en';

    }

    // CREATE PROGRESS BAR

    function createProgressBar() {

        let container = document.getElementById(
            'readingProgressContainer'
        );

        if (!container) {

            container = document.createElement('div');

            container.id = 'readingProgressContainer';

            container.className =
                'reading-progress-container';

            progressBar = document.createElement('div');

            progressBar.className =
                'reading-progress-bar';

            container.setAttribute(
                'aria-hidden', 'true'
            );

            container.appendChild(progressBar);

            document.body.appendChild(container);

        } else {

            progressBar = container.querySelector(
                '.reading-progress-bar'
            );

        }

        container.hidden = false;

    }

    // CREATE TABLE OF CONTENTS

    function setupReading() {

        const chapter = Number(
            new URLSearchParams(
                window.location.search
            ).get('chapter')
        );

        if (
            !Number.isInteger(chapter) ||
            chapter < 1 ||
            chapter > 15
        ) {
            return;
        }

        const article = document.querySelector(
            '#chapterNotes .source-notes'
        );

        if (!article) {
            return;
        }

        const lang = getLanguage();
        const labels = readingLabels[lang];

        if (
            article === currentArticle &&
            lang === currentLanguage &&
            article.querySelector('.interactive-toc')
        ) {
            return;
        }

        currentArticle = article;
        currentLanguage = lang;

        // Remove previous generated components

        article.querySelectorAll(
            '.interactive-toc, .reading-progress-label'
        ).forEach(element => element.remove());

        // Find chapter headings only

        headings = Array.from(
            article.querySelectorAll('h3, h4')
        ).filter(heading => {

            return !heading.closest(
                '.learning-media, ' +
                '.chapter-navigation, ' +
                '.chapter-toc, ' +
                '.toc-box, ' +
                '.table-of-contents, ' +
                '.notes-toc, ' +
                '.interactive-toc'
            );

        });

        // Hide old table of contents

        article.querySelectorAll(
            '.chapter-toc, ' +
            '.toc-box, ' +
            '.table-of-contents, ' +
            '.notes-toc'
        ).forEach(element => {

            element.hidden = true;

        });

        createProgressBar();

        // Reading progress percentage

        const progressLabel =
            document.createElement('div');

        progressLabel.className =
            'reading-progress-label';

        const label = document.createElement('span');

        label.textContent = labels.progress;

        percentage = document.createElement('span');

        percentage.className =
            'reading-percentage';

        percentage.textContent = '0%';

        progressLabel.append(label, percentage);

        // Create TOC container

        const toc = document.createElement('nav');

        toc.className = 'interactive-toc';

        toc.setAttribute(
            'aria-label',
            labels.contents
        );

        toc.dir = lang === 'ar' ? 'rtl' : 'ltr';

        progressLabel.dir = toc.dir;

        const title = document.createElement('div');

        title.className = 'reading-toc-title';

        title.textContent = '☰ ' + labels.contents;

        const list = document.createElement('ul');

        tocLinks = [];

        headings.forEach((heading, index) => {

            if (!heading.id) {

                heading.id =
                    'reading-section-' + (index + 1);

            }

            const item = document.createElement('li');

            if (heading.tagName === 'H4') {

                item.className = 'toc-subheading';

            }

            const link = document.createElement('a');

            link.href = '#' + heading.id;

            link.textContent =
                heading.textContent.trim();

            link.addEventListener('click', event => {

                event.preventDefault();

                heading.scrollIntoView({
                    behavior: window.matchMedia(
                        '(prefers-reduced-motion: reduce)'
                    ).matches ? 'auto' : 'smooth',
                    block: 'start'
                });

            });

            item.appendChild(link);
            list.appendChild(item);

            tocLinks.push(link);

        });

        toc.append(title, list);

        if (!headings.length) {
            toc.hidden = true;
        }

        // Insert after chapter cover

        const cover = article.querySelector(
            '.chapter-cover, .chapter-banner'
        );

        if (cover && cover.parentElement === article) {

            cover.after(progressLabel, toc);

        } else {

            article.prepend(progressLabel, toc);

        }

        updateReading();

    }

    // UPDATE READING PROGRESS

    function updateReading() {

        if (
            !currentArticle ||
            !currentArticle.isConnected
        ) {
            return;
        }

        
const navbar = document.querySelector('.navbar');

const progressLabel = document.querySelector(
    '.reading-progress-label'
);

const navbarHeight = navbar
    ? navbar.offsetHeight
    : 0;

const progressHeight = progressLabel
    ? progressLabel.offsetHeight
    : 50;

const offset =
    navbarHeight + progressHeight + 25;

// Detect navbar height automatically

document.documentElement.style.setProperty(
    '--navbar-height',
    navbarHeight + 'px'
);

// Detect reading progress label height

document.documentElement.style.setProperty(
    '--progress-label-height',
    progressHeight + 'px'
);

// Prevent headings from being hidden
// when clicking Table of Contents

document.documentElement.style.setProperty(
    '--reading-offset',
    offset + 'px'
);

        const rect =
            currentArticle.getBoundingClientRect();

        const start = rect.top + window.scrollY;

        const distance = Math.max(
            1,
            rect.height - window.innerHeight + offset
        );

        const scrolled =
            window.scrollY - start + offset;

        const progress = Math.min(
            100,
            Math.max(
                0,
                Math.round(scrolled / distance * 100)
            )
        );

        if (progressBar) {

            progressBar.style.width = progress + '%';

        }

        if (percentage) {

            percentage.textContent = progress + '%';

        }

        // Highlight current heading

        let activeIndex = -1;

        headings.forEach((heading, index) => {

            if (
                heading.getBoundingClientRect().top
                <= offset + 30
            ) {
                activeIndex = index;
            }

        });

        tocLinks.forEach((link, index) => {

            const active = index === activeIndex;

            link.classList.toggle('active', active);

            if (active) {

                link.setAttribute(
                    'aria-current', 'location'
                );

            } else {

                link.removeAttribute('aria-current');

            }

        });

    }

    // INITIALIZE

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
                setupReading
            );

            observer.observe(root, {
                childList: true,
                subtree: true
            });

            window.addEventListener(
                'scroll',
                updateReading,
                { passive: true }
            );

            window.addEventListener(
                'resize',
                updateReading
            );

            const languageSelect =
                document.getElementById(
                    'languageSelect'
                );

            if (languageSelect) {

                languageSelect.addEventListener(
                    'change',
                    function () {

                        setTimeout(setupReading, 100);

                    }
                );

            }

            setupReading();

        }
    );

})();
