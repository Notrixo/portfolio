// Zastępstwo brakujących renderów. Nie zastępuje ich cudzymi pracami.
(() => {
    function missing(img) { if (img.dataset.missing || !img.closest('.work-image,.game-image,.gallery-image'))
        return; img.dataset.missing = 'true'; const p = document.createElement('span'); p.className = 'media-missing'; p.dataset.i18n = 'catalogMissing'; p.textContent = document.documentElement.lang === 'pl' ? 'Grafika wkrótce' : 'Image coming soon'; img.hidden = true; img.after(p); }
    document.querySelectorAll('img').forEach(img => { img.addEventListener('error', () => missing(img), { once: true }); if (img.complete && !img.naturalWidth)
        missing(img); });
})();
