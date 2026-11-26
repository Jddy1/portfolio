document.addEventListener("DOMContentLoaded", function () {

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        function updateBackToTop() {
            if (window.scrollY > 300) {
                backToTop.classList.add("visible");
            } else {
                backToTop.classList.remove("visible");
            }
        }

        window.addEventListener("scroll", updateBackToTop);

        updateBackToTop();

        backToTop.addEventListener("click", function () {

            const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            window.scrollTo({
                top: 0,
                behavior: reducedMotion ? "auto" : "smooth"
            });

        });
    }

    const navbarMenu = document.getElementById("navbarNav");

    const navigationLinks = document.querySelectorAll(
        "#navbarNav .nav-link"
    );

    if (navbarMenu && typeof bootstrap !== "undefined") {

        navigationLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                if (navbarMenu.classList.contains("show")) {

                    const collapse = bootstrap.Collapse.getOrCreateInstance(
                        navbarMenu,
                        { toggle: false }
                    );

                    collapse.hide();

                }

            });

        });

    }

});