
/* =========================================
   HOMEPAGE SCROLL REVEAL ANIMATION
========================================= */

(function () {

    "use strict";

    function initializeMotion() {

        const elements = document.querySelectorAll(
            ".motion-left, " +
            ".motion-right, " +
            ".motion-up"
        );

        if (!elements.length) return;

        // Accessibility and browser support

        if (
            !("IntersectionObserver" in window) ||
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) {
            return;
        }

        document.documentElement.classList.add(
            "motion-ready"
        );

        // Detect elements entering the screen

        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "motion-visible"
                        );

                    } else {

                        entry.target.classList.remove(
                            "motion-visible"
                        );

                    }

                });

            },

            {
                threshold: 0.15,
                rootMargin: "0px"
            }

        );

        // Activate animation

        elements.forEach(function (element) {

            observer.observe(element);

        });

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeMotion
        );

    } else {

        initializeMotion();

    }

})();
