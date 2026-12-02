export function scrollToSection(hash) {
    const el = document.querySelector(hash);
    if (!el) return;
    if (window.__lenis) {
        window.__lenis.scrollTo(el, {
            offset: -72,
            duration: 1.25
        });
    } else {
        el.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}