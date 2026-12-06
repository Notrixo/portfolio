// Scroll Reveal – shared by the homepage and project/game pages.
(() => {
    if (!('IntersectionObserver' in window) || !CSS.supports('translate', '0 0')) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;
    const rules = [
        ['.about-header, .services > h2, .skills-container > h2, .skills-intro, .education-container > h2, .education-intro, .qualification-heading, .works-container > h2, .works-intro, .works-filters, .games-container > h2, .games-intro, .contact-header, .project-label, .project-title, .project-section > h2, .project-section > .project-description, .project-bottom', 0, 24, 1],
        ['.profile-image', -24, 0, 1],
        ['.about-description', 24, 0, 1],
        ['.service-card, .education-card, .qualification-card, .resume-panel, .work-card, .social-card, .spec-card, .contribution-card, .breakdown-card, .render-gallery > .gallery-image, .trailer-placeholder, .game-download', 0, 24, 1],
        ['.skill-item', -18, 0, 1],
        ['.game-card', 0, 16, .97]
    ];
    const targets = new Set();
    function clear(el) {
        el.classList.remove('reveal-pending', 'reveal-running');
        for (const key of ['x','y','scale','delay']) el.style.removeProperty('--reveal-' + key);
        targets.delete(el);
    }
    const observer = new IntersectionObserver(entries => {
        entries.filter(entry => entry.isIntersecting).forEach((entry, index) => {
            const el = entry.target;
            observer.unobserve(el);
            el.style.setProperty('--reveal-delay', `${Math.min(index, 4) * 90}ms`);
            el.classList.remove('reveal-pending');
            el.classList.add('reveal-running');
            el.addEventListener('animationend', event => {
                if (event.target === el && event.animationName === 'portfolio-reveal') clear(el);
            });
            // Fallback if another stylesheet cancels an animation.
            setTimeout(() => clear(el), 1300);
        });
    }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });
    for (const [selector, x, y, scale] of rules) {
        document.querySelectorAll(selector).forEach(el => {
            if (targets.has(el)) return;
            const rect = el.getBoundingClientRect();
            // Never hide content already visible (including deep links).
            if (rect.height && rect.top < innerHeight && rect.bottom > 0) return;
            el.style.setProperty('--reveal-x', `${x}px`);
            el.style.setProperty('--reveal-y', `${y}px`);
            el.style.setProperty('--reveal-scale', scale);
            el.classList.add('reveal-pending');
            targets.add(el);
            observer.observe(el);
            el.addEventListener('focusin', () => { observer.unobserve(el); clear(el); }, { once: true });
        });
    }
    reduced.addEventListener('change', event => {
        if (event.matches) { observer.disconnect(); targets.forEach(clear); }
    });
})();
