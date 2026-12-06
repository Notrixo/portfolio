
// FILTROWANIE PRAC 3D

const filterButtons = document.querySelectorAll(".filter-btn");
const workCards = document.querySelectorAll(".work-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.dataset.filter;

        workCards.forEach(card => {

            const category = card.dataset.category;

            if (filter === "all" || category === filter) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


// =========================================
// KONTAKT - KOPIOWANIE EMAIL
// =========================================

const copyEmailButton =
    document.getElementById("copy-email");

const emailAddress =
    document.getElementById("email-address");

const copyStatus =
    document.getElementById("copy-status");

let copyStatusTimeout;

if (copyEmailButton && emailAddress && copyStatus) {

    copyEmailButton.addEventListener("click", async () => {

        try {

            await navigator.clipboard.writeText(
                emailAddress.textContent.trim()
            );

            copyStatus.textContent = document.documentElement.lang === "pl" ? "Skopiowano adres e-mail!" : "Email copied!";

        } catch (error) {

            copyStatus.textContent =
                document.documentElement.lang === "pl" ? "Skopiuj adres e-mail ręcznie." : "Please copy the email manually.";

        }

        clearTimeout(copyStatusTimeout);

        copyStatusTimeout = setTimeout(() => {

            copyStatus.textContent = "";

        }, 2500);

    });

}


// MENU MOBILNE
(() => {
    const nav = document.querySelector('.navbar');
    const toggle = nav?.querySelector('.menu-toggle');
    const links = document.getElementById('main-navigation');
    if (!nav || !toggle || !links) return;
    const mobile = window.matchMedia('(max-width: 900px)');
    function updateLabel() {
        const pl = document.documentElement.lang === 'pl';
        const open = nav.classList.contains('menu-open');
        toggle.setAttribute('aria-label', pl ? (open ? 'Zamknij menu' : 'Otwórz menu') : (open ? 'Close menu' : 'Open menu'));
    }
    function setOpen(open) {
        nav.classList.toggle('menu-open', open && mobile.matches);
        toggle.setAttribute('aria-expanded', String(nav.classList.contains('menu-open')));
        updateLabel();
    }
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('menu-open')));
    links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('click', event => { if (!nav.contains(event.target)) setOpen(false); });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && nav.classList.contains('menu-open')) { setOpen(false); toggle.focus(); }
    });
    mobile.addEventListener('change', () => setOpen(false));
    new MutationObserver(updateLabel).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    setOpen(false);
})();


// PODŚWIETLANIE AKTYWNEJ SEKCJI

const scrollNavLinks = document.querySelectorAll(
    ".nav-links a[href^='#']"
);

const scrollSections = Array.from(scrollNavLinks)
    .map(link => document.getElementById(
        link.getAttribute("href").slice(1)
    ))
    .filter(Boolean);

function updateActiveSection() {

    if (!scrollSections.length) return;

    const scrollPosition =
        window.scrollY + window.innerHeight * 0.35;

    let currentSection = scrollSections[0].id;

    scrollSections.forEach(section => {

        if (section.getBoundingClientRect().top
            + window.scrollY <= scrollPosition) {

            currentSection = section.id;

        }

    });

    if (window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5) {

        currentSection =
            scrollSections[scrollSections.length - 1].id;

    }

    scrollNavLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") === "#" + currentSection;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }

    });

}

let navFrame = 0;
function scheduleActiveSection() {
    if (navFrame) return;
    navFrame = requestAnimationFrame(() => {
        navFrame = 0;
        updateActiveSection();
    });
}

window.addEventListener("scroll", scheduleActiveSection, {
    passive: true
});

window.addEventListener("resize", updateActiveSection);
window.addEventListener("load", updateActiveSection);

updateActiveSection();


// OPTYMALIZACJA FILMU W TLE
(() => {
    const heroVideo = document.querySelector('.hero-video');
    if (!heroVideo) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    heroVideo.autoplay = false;
    function sync() {
        if (visible && !document.hidden && !reduced.matches) {
            heroVideo.play().catch(() => {});
        } else {
            heroVideo.pause();
        }
    }
    const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.1;
        sync();
    }, { threshold: 0.1 });
    observer.observe(heroVideo);
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener('change', sync);
    sync();
})();
