
/* =========================================
   QUIZ CHALLENGE SYSTEM
========================================= */

(function () {

    "use strict";

    const $ = id => document.getElementById(id);

    /* THREE LANGUAGE SYSTEM */

    const translations = {

        en: {
            brand: "Scientific Quranic Exegesis",
            home: "Home",
            explore: "Explore",
            games: "Games",
            about: "About Us",
            title: "Quiz Challenge",
            subtitle: "Test Your Knowledge",
            back: "← Back to Games",
            selectChapter: "Select Your Chapter",
            instructions: "Choose a chapter to begin your quiz.",
            chapter: "Chapter",
            start: "Start Quiz",
            points: "pts",
            question: "Question",
            of: "of",
            next: "Next Question",
            viewResult: "View Result",
            completed: "Quiz Completed!",
            correct: "Correct Answers",
            wrong: "Incorrect Answers",
            totalScore: "Total Score",
            again: "Play Again",
            another: "Choose Another Chapter",
            correctFeedback: "Excellent! Correct answer.",
            wrongFeedback: "Incorrect. The correct answer is:",
            soundOn: "🔊 Sound On",
            soundOff: "🔇 Sound Off",
            excellent: "Excellent work! Keep learning.",
            good: "Good effort! Keep practising.",
            tryAgain: "Keep learning and try again!",
            unavailable: "Questions for this chapter are coming soon.",
            available: "Questions available:",
            loading: "Loading questions...",
            loadError: "Unable to load questions. Please refresh the page.",
            footer: "Connecting Revelation and Scientific Knowledge"
        },

        bm: {
            brand: "Tafsir Saintifik al-Quran",
            home: "Utama",
            explore: "Terokai",
            games: "Permainan",
            about: "Tentang Kami",
            title: "Cabaran Kuiz",
            subtitle: "Uji Pengetahuan Anda",
            back: "← Kembali ke Permainan",
            selectChapter: "Pilih Bab Anda",
            instructions: "Pilih bab untuk memulakan kuiz.",
            chapter: "Bab",
            start: "Mula Kuiz",
            points: "mata",
            question: "Soalan",
            of: "daripada",
            next: "Soalan Seterusnya",
            viewResult: "Lihat Keputusan",
            completed: "Kuiz Selesai!",
            correct: "Jawapan Betul",
            wrong: "Jawapan Salah",
            totalScore: "Jumlah Markah",
            again: "Main Semula",
            another: "Pilih Bab Lain",
            correctFeedback: "Tahniah! Jawapan betul.",
            wrongFeedback: "Jawapan salah. Jawapan yang betul ialah:",
            soundOn: "🔊 Bunyi Hidup",
            soundOff: "🔇 Bunyi Mati",
            excellent: "Cemerlang! Teruskan pembelajaran.",
            good: "Bagus! Teruskan berlatih.",
            tryAgain: "Teruskan belajar dan cuba lagi!",
            unavailable: "Soalan untuk bab ini akan datang.",
            available: "Soalan tersedia:",
            loading: "Memuatkan soalan...",
            loadError: "Soalan gagal dimuatkan. Sila muat semula halaman.",
            footer: "Menghubungkan Wahyu dan Pengetahuan Saintifik"
        },

        ar: {
            brand: "التفسير العلمي للقرآن",
            home: "الرئيسية",
            explore: "استكشف",
            games: "الألعاب",
            about: "من نحن",
            title: "تحدي الاختبار",
            subtitle: "اختبر معرفتك",
            back: "العودة إلى الألعاب",
            selectChapter: "اختر الفصل",
            instructions: "اختر فصلاً لبدء الاختبار.",
            chapter: "الفصل",
            start: "ابدأ الاختبار",
            points: "نقاط",
            question: "السؤال",
            of: "من",
            next: "السؤال التالي",
            viewResult: "عرض النتيجة",
            completed: "اكتمل الاختبار!",
            correct: "الإجابات الصحيحة",
            wrong: "الإجابات الخاطئة",
            totalScore: "مجموع النقاط",
            again: "العب مرة أخرى",
            another: "اختر فصلاً آخر",
            correctFeedback: "أحسنت! إجابة صحيحة.",
            wrongFeedback: "إجابة خاطئة. الإجابة الصحيحة هي:",
            soundOn: "🔊 الصوت مفعّل",
            soundOff: "🔇 الصوت متوقف",
            excellent: "ممتاز! واصل التعلم.",
            good: "جهد جيد! واصل التدريب.",
            tryAgain: "واصل التعلم وحاول مرة أخرى!",
            unavailable: "أسئلة هذا الفصل ستتوفر قريبًا.",
            available: "الأسئلة المتاحة:",
            loading: "جارٍ تحميل الأسئلة...",
            loadError: "تعذر تحميل الأسئلة. يرجى تحديث الصفحة.",
            footer: "الربط بين الوحي والمعرفة العلمية"
        }

    };

    /* CHAPTER TITLES */

    const chapters = [

        ["Introduction", "Pengenalan", "المقدمة"],

        ["Meteorology", "Meteorologi", "علم الأرصاد الجوية"],

        ["Astrophysics", "Astrofizik", "الفيزياء الفلكية"],

        ["Entomology", "Entomologi", "علم الحشرات"],

        ["Geology", "Geologi", "علم الجيولوجيا"],

        ["Gynaecology", "Ginekologi", "طب النساء"],

        ["Dermatology", "Dermatologi", "طب الجلد"],

        ["Ornithology", "Ornitologi", "علم الطيور"],

        ["Geodesy", "Geodesi", "علم الجيوديسيا"],

        ["Atmospheric Science", "Sains Atmosfera", "علوم الغلاف الجوي"],

        ["Apidology & Apitherapy", "Apidologi dan Apiterapi", "علم النحل والعلاج بمنتجاته"],

        ["Embryology", "Embriologi", "علم الأجنة"],

        ["Oceanography", "Oseanografi", "علم المحيطات"],

        ["Metallurgy", "Metalurgi", "علم المعادن"],

        ["Geomorphology & Geotectonics", "Geomorfologi dan Geotektonik", "علم أشكال الأرض والتكتونية"]

    ];

    /* GAME VARIABLES */

    let language = "en";

    let bank = {};

    let bankStatus = "loading";

    let questions = [];

    let currentChapter = 1;

    let currentIndex = 0;

    let correctAnswers = 0;

    let selectedAnswer = null;

    let soundEnabled = true;

    let audioContext;

    let screen = "selection";

    const t = key => translations[language][key];

    function chapterName(number) {

        const index = {
            en: 0,
            bm: 1,
            ar: 2
        }[language];

        return chapters[number - 1][index];

    }

    /* RANDOM SHUFFLE */

    function shuffle(array) {

        const copy = [...array];

        for (let i = copy.length - 1; i > 0; i--) {

            const j = Math.floor(
                Math.random() * (i + 1)
            );

            [copy[i], copy[j]] =
                [copy[j], copy[i]];

        }

        return copy;

    }

    /* LANGUAGE */

    function getSavedLanguage() {

        try {

            const saved = localStorage.getItem(
                "selectedLanguage"
            );

            if (saved === "ms") return "bm";

            return translations[saved]
                ? saved : "en";

        } catch {

            return "en";

        }

    }

    function applyLanguage(value) {

        language = translations[value]
            ? value : "en";

        document.documentElement.lang =
            language === "bm" ? "ms" : language;

        document.documentElement.dir =
            language === "ar" ? "rtl" : "ltr";

        document.title =
            t("title") + " | " + t("brand");

        document.querySelectorAll("[data-quiz]")
            .forEach(element => {

                element.textContent =
                    t(element.dataset.quiz);

            });

        $("languageSelect").value = language;

        try {

            localStorage.setItem(
                "selectedLanguage", language
            );

        } catch {}

        populateChapters();

        updateSoundButton();

        if (screen === "quiz") {

            renderQuestion();

        }

        if (screen === "result") {

            renderResult();

        }

    }

    /* CHAPTER SELECTION */

    function populateChapters() {

        const select = $("chapterSelect");

        const previous =
            select.value || String(currentChapter);

        select.replaceChildren();

        chapters.forEach((item, index) => {

            const number = index + 1;

            const option =
                document.createElement("option");

            option.value = number;

            option.textContent =
                t("chapter") + " " +
                String(number).padStart(2, "0") +
                " — " + chapterName(number);

            select.appendChild(option);

        });

        select.value = previous;

        updateSelection();

    }

    function updateSelection() {

        const number =
            Number($("chapterSelect").value);

        const items = bank[number] || [];

        $("startQuiz").disabled =
            bankStatus !== "ready" ||
            items.length === 0;

        if (bankStatus === "loading") {

            $("selectionMessage").textContent =
                t("loading");

        } else if (bankStatus === "error") {

            $("selectionMessage").textContent =
                t("loadError");

        } else {

            $("selectionMessage").textContent =
                items.length
                ? t("available") + " " + items.length
                : t("unavailable");

        }

    }

    /* LOAD QUESTION BANK */

    async function loadQuestions() {

        try {

            const response = await fetch(
                "content/games/quiz.json?v=1"
            );

            if (!response.ok) {

                throw new Error("Question bank unavailable");

            }

            bank = await response.json();

            bankStatus = "ready";

        } catch (error) {

            bankStatus = "error";

            console.error(error);

        }

        updateSelection();

    }

    /* SCREEN MANAGEMENT */

    function showScreen(name) {

        screen = name;

        $("selectionScreen").hidden =
            name !== "selection";

        $("quizScreen").hidden =
            name !== "quiz";

        $("resultScreen").hidden =
            name !== "result";

    }

    /* START QUIZ */

    function startQuiz() {

        currentChapter =
            Number($("chapterSelect").value);

        const items = bank[currentChapter] || [];

        if (!items.length) return;

        questions = shuffle(items).map(item => ({

            item: item,

            order: shuffle([0, 1, 2, 3])

        }));

        currentIndex = 0;

        correctAnswers = 0;

        selectedAnswer = null;

        showScreen("quiz");

        renderQuestion();

        $("questionText").focus();

    }

    /* RENDER QUESTION */

    function renderQuestion() {

        const current = questions[currentIndex];

        if (!current) return;

        const item = current.item;

        const percentage = Math.round(
            (currentIndex + 1) /
            questions.length * 100
        );

        $("chapterLabel").textContent =
            t("chapter") + " " +
            String(currentChapter).padStart(2, "0");

        $("chapterName").textContent =
            chapterName(currentChapter);

        $("scoreValue").textContent =
            correctAnswers * 10;

        $("questionCounter").textContent =
            t("question") + " " +
            (currentIndex + 1) + " " +
            t("of") + " " + questions.length;

        $("progressPercent").textContent =
            percentage + "%";

        $("quizProgressBar").style.width =
            percentage + "%";

        $("questionText").textContent =
            item.question[language];

        const options = $("answerOptions");

        options.replaceChildren();

        current.order.forEach((originalIndex, index) => {

            const button =
                document.createElement("button");

            button.type = "button";

            button.className = "answer-option";

            const letter =
                document.createElement("span");

            letter.className = "answer-letter";

            letter.textContent =
                language === "ar"
                ? ["أ", "ب", "ج", "د"][index]
                : ["A", "B", "C", "D"][index];

            const text =
                document.createElement("span");

            text.textContent =
                item.options[language][originalIndex];

            button.append(letter, text);

            if (selectedAnswer !== null) {

                button.disabled = true;

                if (originalIndex === item.answer) {

                    button.classList.add(
                        "correct-answer"
                    );

                    text.textContent += " ✓";

                } else if (
                    originalIndex === selectedAnswer
                ) {

                    button.classList.add(
                        "wrong-answer"
                    );

                    text.textContent += " ✗";

                }

            }

            button.addEventListener("click", () => {

                checkAnswer(originalIndex);

            });

            options.appendChild(button);

        });

        renderFeedback();

    }

    /* CHECK ANSWER */

    function checkAnswer(answer) {

        if (selectedAnswer !== null) return;

        selectedAnswer = answer;

        const correct =
            questions[currentIndex].item.answer;

        if (answer === correct) {

            correctAnswers++;

            playSound(true);

        } else {

            playSound(false);

        }

        renderQuestion();

        $("nextQuestion").focus();

    }

    /* FEEDBACK */

    function renderFeedback() {

        const feedback = $("answerFeedback");

        const next = $("nextQuestion");

        if (selectedAnswer === null) {

            feedback.hidden = true;

            next.hidden = true;

            return;

        }

        const item = questions[currentIndex].item;

        const correct =
            selectedAnswer === item.answer;

        feedback.hidden = false;

        feedback.className =
            "answer-feedback " +
            (correct
                ? "feedback-correct"
                : "feedback-wrong");

        feedback.textContent = correct

            ? "✓ " + t("correctFeedback")

            : "✗ " + t("wrongFeedback") + " " +
              item.options[language][item.answer];

        if (item.explanation &&
            item.explanation[language]) {

            const explanation =
                document.createElement("p");

            explanation.textContent =
                item.explanation[language];

            feedback.appendChild(explanation);

        }

        next.hidden = false;

        next.textContent =
            currentIndex === questions.length - 1

                ? t("viewResult")

                : t("next");

    }

    /* NEXT QUESTION */

    function nextQuestion() {

        if (selectedAnswer === null) return;

        if (currentIndex < questions.length - 1) {

            currentIndex++;

            selectedAnswer = null;

            renderQuestion();

            $("questionText").focus();

        } else {

            showScreen("result");

            renderResult();

        }

    }

    /* RESULT */

    function renderResult() {

        const percentage = Math.round(
            correctAnswers / questions.length * 100
        );

        $("resultPercentage").textContent =
            percentage + "%";

        $("correctCount").textContent =
            correctAnswers;

        $("wrongCount").textContent =
            questions.length - correctAnswers;

        $("finalScore").textContent =
            correctAnswers * 10;

        $("resultMessage").textContent =

            percentage >= 80

                ? t("excellent")

                : percentage >= 50

                    ? t("good")

                    : t("tryAgain");

    }

    /* SOUND EFFECTS */

    function playSound(correct) {

        if (!soundEnabled) return;

        try {

            const AudioClass =
                window.AudioContext ||
                window.webkitAudioContext;

            if (!AudioClass) return;

            audioContext =
                audioContext || new AudioClass();

            audioContext.resume().catch(() => {});

            const notes = correct

                ? [523.25, 659.25, 783.99]

                : [330, 220];

            notes.forEach((frequency, index) => {

                const oscillator =
                    audioContext.createOscillator();

                const gain =
                    audioContext.createGain();

                const start =
                    audioContext.currentTime +
                    index * 0.13;

                oscillator.type = "sine";

                oscillator.frequency.value =
                    frequency;

                gain.gain.setValueAtTime(
                    0.001, start
                );

                gain.gain.exponentialRampToValueAtTime(
                    0.07, start + 0.02
                );

                gain.gain.exponentialRampToValueAtTime(
                    0.001, start + 0.18
                );

                oscillator.connect(gain);

                gain.connect(
                    audioContext.destination
                );

                oscillator.start(start);

                oscillator.stop(start + 0.2);

            });

        } catch (error) {

            console.warn("Sound unavailable", error);

        }

    }

    function updateSoundButton() {

        $("soundToggle").textContent =
            soundEnabled
                ? t("soundOn")
                : t("soundOff");

        $("soundToggle").setAttribute(
            "aria-pressed",
            String(soundEnabled)
        );

    }

    /* INITIALIZE */

    function initialize() {

        $("languageSelect").addEventListener(
            "change",
            event => applyLanguage(event.target.value)
        );

        $("chapterSelect").addEventListener(
            "change", updateSelection
        );

        $("startQuiz").addEventListener(
            "click", startQuiz
        );

        $("nextQuestion").addEventListener(
            "click", nextQuestion
        );

        $("playAgain").addEventListener(
            "click", startQuiz
        );

        $("chooseAnother").addEventListener(
            "click", () => {

                showScreen("selection");

                updateSelection();

                $("chapterSelect").focus();

            }
        );

        $("soundToggle").addEventListener(
            "click", () => {

                soundEnabled = !soundEnabled;

                updateSoundButton();

            }
        );

        applyLanguage(getSavedLanguage());

        loadQuestions();

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded", initialize
        );

    } else {

        initialize();

    }

})();
