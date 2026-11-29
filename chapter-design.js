(() => {
    const chapter = new URLSearchParams(
        window.location.search
    ).get("chapter");

    // Uji reka bentuk pada Chapter 1 sahaja
    if (chapter !== "1") return;

    const translations = {
        en: {
            contents: "Table of Contents",
            top: "Back to Top"
        },
        bm: {
            contents: "Isi Kandungan",
            top: "Kembali ke Atas"
        },
        ar: {
            contents: "جدول المحتويات",
            top: "العودة إلى الأعلى"
        }
    };

    function enhanceChapter() {
        const article = document.querySelector(".source-notes");

        if (!article || article.dataset.enhanced) return;

        article.dataset.enhanced = "true";

        const language =
            localStorage.getItem("selectedLanguage") || "en";

        const text =
            translations[language] || translations.en;

        // HEADER IMAGE
        const image = document.createElement("img");

        image.src = "assets/images/chapter01.jpg";
        image.alt = "Scientific Quranic Exegesis";
        image.className = "chapter-cover";

        image.onerror = () => image.remove();

        article.prepend(image);

        // TABLE OF CONTENTS
        const headings = Array.from(
            article.querySelectorAll("h3, h4")
        );

        if (headings.length) {
            const toc = document.createElement("section");
            toc.className = "chapter-toc";

            const title = document.createElement("h2");
            title.textContent = text.contents;

            const list = document.createElement("ul");

            headings.forEach((heading, index) => {
                heading.id = "topic-" + (index + 1);

                const item = document.createElement("li");
                const link = document.createElement("a");

                link.href = "#" + heading.id;
                link.textContent = heading.textContent;

                if (heading.tagName === "H4") {
                    item.className = "toc-subtopic";
                }

                item.appendChild(link);
                list.appendChild(item);
            });

            toc.append(title, list);

            article.insertBefore(toc, headings[0]);
        }

        // BACK TO TOP BUTTON
        let button = document.getElementById("backToTop");

        if (!button) {
            button = document.createElement("button");
            button.id = "backToTop";
            button.type = "button";

            document.body.appendChild(button);

            button.addEventListener("click", () => {
                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            });

            window.addEventListener("scroll", () => {
                button.classList.toggle(
                    "visible",
                    window.scrollY > 400
                );
            });
        }

        button.textContent = "↑";
        button.title = text.top;
        button.setAttribute("aria-label", text.top);
    }

    function initialize() {
        const root = document.getElementById("chapterNotes");

        if (!root) return;

        const observer = new MutationObserver(enhanceChapter);

        observer.observe(root, {
            childList: true,
            subtree: true
        });

        enhanceChapter();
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
