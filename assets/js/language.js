// Wspólna obsługa języka na wszystkich stronach
(() => {
    const buttons = document.querySelectorAll('.lang-btn');
    function setLanguage(language) {
        if (!Object.hasOwn(translations, language)) language = 'en';
        const dictionary = translations[language];
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.dataset.i18n;
            if (Object.hasOwn(dictionary, key)) element.textContent = dictionary[key];
        });
        buttons.forEach(button => {
            const active = button.dataset.lang === language;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', String(active));
        });
        document.documentElement.lang = language;
        try { localStorage.setItem('portfolioLanguage', language); } catch (error) {}
    }
    buttons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
    let saved = 'en';
    try { saved = localStorage.getItem('portfolioLanguage') || 'en'; } catch (error) {}
    setLanguage(saved);
})();
