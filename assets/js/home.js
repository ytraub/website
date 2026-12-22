document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll(".counter");

    const duration = 1000;
    const startPortion = 0.8;

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;


            const counter = entry.target;
            const startTime = performance.now();

            const target = Number(counter.dataset.target);
            const start = target * startPortion;

            function update(currentTime) {
                const progress = Math.min(
                    (currentTime - startTime) / duration,
                    1
                );

                const eased = 1 - Math.pow(1 - progress, 3);

                console.log(eased)

                const current = Math.floor((eased * (target - start)) + start);

                counter.textContent =
                    current.toLocaleString("en-US") + "+";

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    counter.textContent =
                        target.toLocaleString("en-US") + "+";
                }
            }

            requestAnimationFrame(update);
            observer.unobserve(counter);
        });
    }, {
        threshold: 0.5
    });

    counters.forEach(counter => observer.observe(counter));
});