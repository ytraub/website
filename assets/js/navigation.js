
document.addEventListener("DOMContentLoaded", () => {
    const navigation = document.querySelector(".navigation");
    const toggle = document.querySelector(".menu-toggle");

    if (!navigation || !toggle) return;

    const menu = navigation.querySelector(".navigation-menu");
    menu.querySelectorAll(":scope > li").forEach((item, index) => {
        item.style.setProperty("--i", index + 1);
    });

    function closeMenu() {
        navigation.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
    }

    function toggleMenu() {
        const isOpen = navigation.classList.toggle("is-open");

        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    }

    toggle.addEventListener("click", toggleMenu);

    document.addEventListener("click", (event) => {
        if (!navigation.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
            toggle.focus();
        }
    });

    menu.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 1024) {
            closeMenu();
        }
    });
});
