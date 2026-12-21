
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-carousel]").forEach((carousel) => {
        const slides = [...carousel.querySelectorAll(".carousel-slide")];
        const dots = [...carousel.querySelectorAll(".carousel-dot")];

        const prev = carousel.querySelector(".carousel-prev");
        const next = carousel.querySelector(".carousel-next");

        if (slides.length <= 1) {
            if (prev) prev.hidden = true;
            if (next) next.hidden = true;
            return;
        }

        let current = 0;
        let autoplayTimer;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        function showSlide(index) {
            current = (index + slides.length) % slides.length;

            slides.forEach((slide, i) => {
                slide.classList.toggle("active", i === current);
            });

            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === current);
                dot.setAttribute(
                    "aria-current",
                    i === current ? "true" : "false"
                );
            });
        }

        function startAutoplay() {
            if (
                !carousel.dataset.autoplay ||
                reducedMotion
            ) return;

            stopAutoplay();

            autoplayTimer = setInterval(() => {
                showSlide(current + 1);
            }, 5000);
        }

        function stopAutoplay() {
            clearInterval(autoplayTimer);
        }

        prev.addEventListener("click", () => {
            showSlide(current - 1);
            startAutoplay();
        });

        next.addEventListener("click", () => {
            showSlide(current + 1);
            startAutoplay();
        });

        dots.forEach((dot, i) => {
            dot.addEventListener("click", () => {
                showSlide(i);
                startAutoplay();
            });
        });

        // Touch / swipe support

        let touchStart = 0;

        carousel.addEventListener("touchstart", (event) => {
            touchStart = event.changedTouches[0].screenX;
        }, { passive: true });

        carousel.addEventListener("touchend", (event) => {
            const touchEnd = event.changedTouches[0].screenX;
            const distance = touchEnd - touchStart;

            if (Math.abs(distance) > 50) {
                showSlide(current + (distance < 0 ? 1 : -1));
                startAutoplay();
            }
        }, { passive: true });

        // Pause autoplay when hovering or focusing

        carousel.addEventListener("mouseenter", stopAutoplay);
        carousel.addEventListener("mouseleave", startAutoplay);
        carousel.addEventListener("focusin", stopAutoplay);
        carousel.addEventListener("focusout", startAutoplay);

        showSlide(0);
        startAutoplay();
    });
});
