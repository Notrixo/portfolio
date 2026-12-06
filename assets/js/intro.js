// Intro uruchamiane raz na sesję w danej karcie.
(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try { if (sessionStorage.getItem('portfolioIntroSeen')) return; } catch (_) {}
    const intro = document.createElement('div');
    intro.id = 'portfolio-intro';
    const pl = document.documentElement.lang === 'pl';
    intro.innerHTML = `
      <svg viewBox="55 55 290 290" aria-hidden="true">
        <defs>
          <linearGradient id="intro-gold" x1="0" y1="0" x2="0.8" y2="1">
            <stop stop-color="#e4b580"/><stop offset="1" stop-color="#a56d40"/>
          </linearGradient>
          <path id="intro-nf" pathLength="1" d="M94 251 L120 147 L137 147 L192 212 L208 147 L314 147 L295 167 L226 167 L203 261 L136 182 L120 251 Z M228 188 L289 188 L270 209 L239 209 L230 251 L213 251 Z"/>
        </defs>
        <g class="intro-guides" fill="none" stroke="#cfa478" stroke-width=".65">
          <path stroke-dasharray="4 4" d="M65 147H335 M65 251H335 M94 65V335 M314 65V335 M200 65V335 M65 200H335 M65 65L335 335 M65 335L335 65"/>
          <circle cx="200" cy="200" r="125"/><circle cx="200" cy="200" r="110"/>
        </g>
        <use href="#intro-nf" class="intro-outline" pathLength="1"/>
        <g class="intro-fill" fill="url(#intro-gold)"><use href="#intro-nf"/><circle cx="284" cy="240" r="13"/></g>
        <g class="intro-ring" fill="url(#intro-gold)">
          <path d="M78 229 C55 166 119 74 199 75 C237 74 264 90 282 111 C252 84 225 79 199 79 C125 79 67 160 78 229Z"/>
          <path d="M324 188 C337 253 273 322 200 322 C164 322 135 306 113 280 C139 306 169 318 200 318 C268 318 323 255 324 188Z"/>
        </g>
      </svg>
      <button type="button" class="intro-skip">${pl ? 'Pomiń animację' : 'Skip intro'}</button>`;
    const previouslyFocused = document.activeElement;
    const siblings = [...document.body.children].filter(e => !e.inert && !['SCRIPT','STYLE','LINK'].includes(e.tagName));
    document.body.append(intro);
    document.documentElement.classList.add('intro-active');
    siblings.forEach(e => e.inert = true);
    const skip = intro.querySelector('button');
    skip.focus({preventScroll:true});
    let finished = false;
    const timer = setTimeout(finish,4500);
    function finish() {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        try { sessionStorage.setItem('portfolioIntroSeen','1'); } catch (_) {}
        intro.classList.add('is-finished');
        siblings.forEach(e => e.inert = false);
        document.documentElement.classList.remove('intro-active');
        if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus({preventScroll:true});
        document.removeEventListener('keydown', onKey);
        // Usuń nakładkę dopiero po zakończeniu zanikania.
        const cleanup = () => intro.remove();
        intro.addEventListener('transitionend', event => {
            if (event.target === intro && event.propertyName === 'opacity') cleanup();
        });
        setTimeout(cleanup, 1700);
    }
    function onKey(e) { if(e.key === 'Escape') finish(); }
    skip.addEventListener('click',finish);
    document.addEventListener('keydown',onKey);
})();
