// Wspólne komponenty; działają przed inicjalizacją języka i animacji.
(() => {
 const home = !document.body.matches('.project-page, .game-page');
 const game = document.body.classList.contains('game-page');
 const nav = document.querySelector('[data-component="nav"]');
 const footer = document.querySelector('[data-component="footer"]');
 const homeNav = `
<nav aria-label="Main navigation" class="navbar">
<a class="logo" href="#home">
<img alt="NF" src="assets/images/logo.png"/>
</a>
<div class="nav-links" id="main-navigation">
<a data-i18n="navHome" href="#home">Home</a>
<a data-i18n="navAbout" href="#about">About</a>
<a data-i18n="navWork" href="#work">3D Works</a>
<a data-i18n="navGames" href="#games">Games</a>
<a class="contact-btn" data-i18n="navContact" href="#contact">Contact</a>
</div>
<div class="nav-actions">
<div class="language-switch">
<button class="lang-btn" data-lang="pl" type="button">
                PL
            </button>
<button class="lang-btn active" data-lang="en" type="button">
                EN
            </button>
</div>
<button aria-controls="main-navigation" aria-expanded="false" aria-label="Open menu" class="menu-toggle" type="button">
<span aria-hidden="true" class="menu-lines"><span></span><span></span><span></span></span>
</button>
</div>
</nav>
`;
 const detailNav = `
<nav class="project-nav">
<a class="logo" href="index.html"><img src="assets/images/logo.png" alt="NF"></a>
<a class="back-link" href="index.html#work">
<i data-lucide="arrow-left"></i>
<span data-i18n="projectBackPortfolio">Back to portfolio</span>
</a>
<div class="language-switch">
<button class="lang-btn" data-lang="pl" type="button">PL</button>
<button class="lang-btn active" data-lang="en" type="button">EN</button>
</div>
</nav>
`;
 const footerHTML = `
<footer class="site-footer">
<div class="footer-container">
<div class="footer-main">
<div class="footer-brand">
<a class="logo" href="#home">
<img alt="NF" src="assets/images/logo.png"/>
</a>
<div>
<h3>Norbert Filipczak</h3>
<p data-i18n="footerRole">
                        3D Artist &amp; Game Developer
                    </p>
</div>
</div>
<div class="footer-links">
<a data-i18n="navHome" href="#home">Home</a>
<a data-i18n="navAbout" href="#about">About</a>
<a data-i18n="navWork" href="#work">3D Works</a>
<a data-i18n="navGames" href="#games">Games</a>
</div>
<a aria-label="Back to top" class="back-to-top" href="#home" title="Back to top">
<i data-lucide="arrow-up"></i>
</a>
</div>
<div class="footer-bottom">
<p>
                © <span id="footer-year">2026</span>
                Norbert Filipczak.

                <span data-i18n="footerRights">
                    All rights reserved.
                </span>
</p>
<p data-i18n="footerDesign">
                Designed for creativity.
            </p>
</div>
</div>
</footer>
`;
 if(nav) { nav.outerHTML = home ? homeNav : detailNav; if(game) { const a=document.querySelector('.back-link'); a.href='index.html#games'; a.querySelector('span').dataset.i18n='gameBack'; } }
 if(footer) { footer.outerHTML=footerHTML; if(!home) document.querySelectorAll('.site-footer a[href^="#"]').forEach(a=>{a.href='index.html'+a.getAttribute('href')}); }
 const year=document.getElementById('footer-year'); if(year) year.textContent=new Date().getFullYear();

 // Wspólna paralaksa Cross Waves. Bez ciągłej pętli animacji.
 const motion = window.matchMedia('(min-width: 769px) and (prefers-reduced-motion: no-preference)');
 const waveBody = document.body;
 let frame = 0;
 function updateWaves() {
     frame = 0;
     if (!motion.matches) {
         waveBody.style.removeProperty('--wave-offset-front');
         waveBody.style.removeProperty('--wave-offset-back');
         return;
     }
     const scroll = Math.max(0, window.scrollY);
     // Cykliczny ruch przez całą długość strony, bez zatrzymania przy dole.
     const front = 180 * Math.sin(scroll / 210);
     const back = 110 * Math.sin(scroll / 260);
     waveBody.style.setProperty('--wave-offset-front', `${-front.toFixed(2)}px`);
     waveBody.style.setProperty('--wave-offset-back', `${back.toFixed(2)}px`);
 }
 function scheduleWaves() {
     if (!frame) frame = requestAnimationFrame(updateWaves);
 }
 window.addEventListener('scroll', () => { if (motion.matches) scheduleWaves(); }, { passive: true });
 motion.addEventListener('change', scheduleWaves);
 window.addEventListener('pageshow', scheduleWaves);
 window.addEventListener('resize', scheduleWaves, { passive: true });
 scheduleWaves();
})();
