(() => {

    // =========================================
    // CHAPTER TOPICS
    // =========================================

    const mediaTopics = [
        'Quranic scientific exegesis',
        'Lightning and thunder',
        'Earth and the heavens',
        'Mosquito anatomy',
        'Rocks and groundwater',
        'Menstrual cycle',
        'Human skin',
        'Crow intelligence',
        'Makkah and qibla',
        'Atmospheric pressure and altitude',
        'Honey bees',
        'Embryonic development',
        'Estuaries and salinity',
        'Iron and metallurgy',
        'Mountains and tectonics'
    ];

    // =========================================
    // QURAN VERSE REFERENCES
    // =========================================

    const versePaths = [
        null,
        '2/19',
        '2/22',
        '2/26',
        '2/74',
        '2/222',
        '4/56',
        '5/31',
        '6/92',
        '6/125',
        '16/68-69',
        '22/5',
        '25/53',
        '57/25',
        '78/6-7'
    ];

    const verseNames = [
        null,
        'Al-Baqarah (2:19)',
        'Al-Baqarah (2:22)',
        'Al-Baqarah (2:26)',
        'Al-Baqarah (2:74)',
        'Al-Baqarah (2:222)',
        'Al-Nisa (4:56)',
        'Al-Maidah (5:31)',
        'Al-Anam (6:92)',
        'Al-Anam (6:125)',
        'Al-Nahl (16:68-69)',
        'Al-Hajj (22:5)',
        'Al-Furqan (25:53)',
        'Al-Hadid (57:25)',
        'Al-Naba (78:6-7)'
    ];

    // =========================================
    // YOUTUBE VIDEO IDS
    // =========================================

    const youtubeIds = {

        // Add reviewed YouTube video IDs here.

        // 1: 'VIDEO_ID',
        // 2: 'VIDEO_ID',
        // 3: 'VIDEO_ID',

    };

    // =========================================
    // LANGUAGE SETTINGS
    // =========================================

    const mediaLabels = {

        en: {
            heading: 'Learning Media',
            audio: 'Quran Recitation',
            audioDescription:
                'Listen and reflect on the Quranic verse.',
            audioMissing:
                'Local audio is not available yet.',
            quranLink: 'Listen on Quran.com',
            video: 'Educational Video',
            videoMissing:
                'Educational video is not available yet.',
            videoLink: 'Find Educational Videos'
        },

        bm: {
            heading: 'Media Pembelajaran',
            audio: 'Bacaan Ayat Al-Quran',
            audioDescription:
                'Dengar dan hayati bacaan ayat al-Quran.',
            audioMissing:
                'Audio belum dimuat naik.',
            quranLink: 'Dengar di Quran.com',
            video: 'Video Pembelajaran',
            videoMissing:
                'Video pembelajaran belum dimuat naik.',
            videoLink: 'Cari Video Pendidikan'
        },

        ar: {
            heading: 'وسائط التعلم',
            audio: 'تلاوة القرآن الكريم',
            audioDescription:
                'استمع إلى تلاوة القرآن الكريم وتدبر معانيه.',
            audioMissing:
                'لم يُرفع الصوت بعد.',
            quranLink: 'استمع عبر Quran.com',
            video: 'الفيديو التعليمي',
            videoMissing:
                'لم يُرفع الفيديو بعد.',
            videoLink: 'ابحث عن فيديوهات تعليمية'
        }

    };

    // =========================================
    // HELPER FUNCTIONS
    // =========================================

    function createText(tag, text, className) {

        const element = document.createElement(tag);

        element.textContent = text;

        if (className) {
            element.className = className;
        }

        return element;

    }

    function createLink(text, url) {

        const link = document.createElement('a');

        link.textContent = text;
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = 'media-link';

        return link;

    }

    // =========================================
    // AUDIO PLAYER
    // =========================================

    
function createAudioPanel(id, name, t) {

    const panel = document.createElement('div');

    panel.className = 'quran-audio-box';

    panel.append(
        createText('h3', '♫ ' + t.audio)
    );

    // SPECIAL CHAPTERS WITH TWO AUDIO FILES

    const multipleAudio = {

        11: [
            {
                verse: 'Al-Nahl (16:68)',
                file: 'chapter11-68.mp3',
                path: '16/68'
            },
            {
                verse: 'Al-Nahl (16:69)',
                file: 'chapter11-69.mp3',
                path: '16/69'
            }
        ],

        15: [
            {
                verse: 'Al-Naba (78:6)',
                file: 'chapter15-6.mp3',
                path: '78/6'
            },
            {
                verse: 'Al-Naba (78:7)',
                file: 'chapter15-7.mp3',
                path: '78/7'
            }
        ]

    };

    // NORMAL CHAPTERS WITH ONE AUDIO FILE

    const audioList = multipleAudio[id] || [

        {
            verse: verseNames[id - 1],
            file: name + '.mp3',
            path: versePaths[id - 1]
        }

    ];

    // CREATE AUDIO PLAYER FOR EACH VERSE

    audioList.forEach(item => {

        const audioItem =
            document.createElement('div');

        audioItem.className = 'quran-audio-item';

        audioItem.append(
            createText(
                'p',
                item.verse,
                'quran-audio-reference'
            )
        );

        const audio =
            document.createElement('audio');

        audio.controls = true;
        audio.preload = 'metadata';
        audio.className = 'quran-audio-player';

        audio.setAttribute(
            'aria-label',
            item.verse
        );

        const status = createText(
            'p',
            t.audioDescription,
            'quran-audio-description'
        );

        audio.addEventListener('error', () => {

            audio.hidden = true;

            status.textContent =
                t.audioMissing;

            status.classList.add('audio-error');

        });

        audio.addEventListener(
            'loadedmetadata',
            () => {

                audio.hidden = false;

                status.textContent =
                    t.audioDescription;

                status.classList.remove(
                    'audio-error'
                );

            }
        );

        // STOP OTHER AUDIO WHEN PLAYING

        audio.addEventListener('play', () => {

            document.querySelectorAll(
                '.quran-audio-player'
            ).forEach(other => {

                if (other !== audio) {
                    other.pause();
                }

            });

        });

        audioItem.append(audio, status);

        audio.src =
            'assets/audio/' + item.file;

        audioItem.append(
            createLink(
                t.quranLink,
                'https://quran.com/' + item.path
            )
        );

        panel.append(audioItem);

    });

    return panel;

}

    // =========================================
    // VIDEO PLAYER
    // =========================================

    function createVideoPanel(id, name, t) {

        const panel = document.createElement('div');

        panel.className = 'media-panel video-panel';

        panel.append(
            createText('h3', '▶ ' + t.video)
        );

        const youtubeId = youtubeIds[id];

        // YOUTUBE VIDEO

        if (
            youtubeId &&
            /^[\w-]{11}$/.test(youtubeId)
        ) {

            const wrapper =
                document.createElement('div');

            wrapper.className = 'video-wrapper';

            const frame =
                document.createElement('iframe');

            frame.src =
                'https://www.youtube-nocookie.com/embed/'
                + youtubeId;

            frame.title = t.video;
            frame.loading = 'lazy';
            frame.allowFullscreen = true;

            frame.allow =
                'accelerometer; autoplay; clipboard-write; ' +
                'encrypted-media; gyroscope; picture-in-picture; web-share';

            wrapper.append(frame);

            panel.append(wrapper);

        } else {

            // LOCAL MP4 VIDEO

            const video =
                document.createElement('video');

            video.controls = true;
            video.preload = 'metadata';
            video.playsInline = true;
            video.hidden = true;

            const status = createText(
                'p',
                t.videoMissing,
                'media-status'
            );

            video.addEventListener('loadedmetadata', () => {

                video.hidden = false;
                status.hidden = true;

            });

            video.addEventListener('error', () => {

                video.hidden = true;
                status.hidden = false;

            });

            panel.append(video, status);

            video.src =
                'assets/video/' + name + '.mp4';

        }

        panel.append(
            createLink(
                t.videoLink,
                'https://www.youtube.com/results?search_query=' +
                encodeURIComponent(
                    mediaTopics[id - 1] +
                    ' educational science'
                )
            )
        );

        return panel;

    }

    // =========================================
    // DISPLAY LEARNING MEDIA
    // =========================================

    function addLearningMedia() {

        const id = Number(
            new URLSearchParams(location.search)
                .get('chapter')
        );

        const article = document.querySelector(
            '#chapterNotes .source-notes'
        );

        if (
            !article ||
            !Number.isInteger(id) ||
            id < 1 ||
            id > 15
        ) {
            return;
        }

        const lang =
            localStorage.getItem('selectedLanguage')
            || 'en';

        const t =
            mediaLabels[lang] || mediaLabels.en;

        const existing =
            article.querySelector('.learning-media');

        if (
            existing &&
            existing.dataset.language === lang &&
            existing.dataset.chapter === String(id)
        ) {
            return;
        }

        if (existing) {
            existing.remove();
        }

        const name =
            'chapter' + String(id).padStart(2, '0');

        const section =
            document.createElement('section');

        section.className = 'learning-media';
        section.dataset.language = lang;
        section.dataset.chapter = String(id);

        section.lang = lang;
        section.dir = lang === 'ar' ? 'rtl' : 'ltr';

        section.append(
            createText('h2', t.heading)
        );

        // AUDIO: CHAPTER 2 - 15

        if (versePaths[id - 1]) {

            section.append(
                createAudioPanel(id, name, t)
            );

        }

        // VIDEO: CHAPTER 1 - 15

        section.append(
            createVideoPanel(id, name, t)
        );

        // INSERT BEFORE CHAPTER NAVIGATION

        const nav =
            article.querySelector('.chapter-navigation');

        if (nav && nav.parentNode === article) {

            article.insertBefore(section, nav);

        } else if (nav) {

            nav.before(section);

        } else {

            article.append(section);

        }

    }

    // =========================================
    // INITIALIZE MULTIMEDIA
    // =========================================

    function initializeMultimedia() {

        const root =
            document.getElementById('chapterNotes');

        if (!root) return;

        const observer = new MutationObserver(
            addLearningMedia
        );

        observer.observe(root, {
            childList: true,
            subtree: true
        });

        const languageSelect =
            document.getElementById('languageSelect');

        if (languageSelect) {

            languageSelect.addEventListener(
                'change',
                () => setTimeout(addLearningMedia, 0)
            );

        }

        addLearningMedia();

    }

    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            initializeMultimedia
        );

    } else {

        initializeMultimedia();

    }

})();
