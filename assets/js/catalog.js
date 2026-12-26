// Jeden katalog danych dla galerii i podstron. Uruchamiany przed language.js.
(() => {
    const $ = (s, r = document) => r.querySelector(s);
    const node = (tag, cls) => { const n = document.createElement(tag); if (cls)
        n.className = cls; return n; };
    let serial = 0;
    function text(n, v, k) { if (!n)
        return; delete n.dataset.i18n; if (v && typeof v === 'object') {
        k = 'catalog_' + (++serial);
        translations.en[k] = v.en || v.pl || '';
        translations.pl[k] = v.pl || v.en || '';
    } if (k) {
        n.dataset.i18n = k;
        n.textContent = translations.en[k] || '';
    }
    else
        n.textContent = v ?? ''; }
    Object.assign(translations.en, { catalogSoon: 'Project details coming soon', catalogMissing: 'Image coming soon', catalogDemo: 'Temporary demonstration video and model (not my artwork).', catalogNotFound: 'Project not found' });
    Object.assign(translations.pl, { catalogSoon: 'Szczegóły projektu wkrótce', catalogMissing: 'Grafika wkrótce', catalogDemo: 'Tymczasowy film i model testowy (nie są moimi pracami).', catalogNotFound: 'Nie znaleziono projektu' });
    function img(src, alt) { const n = node('img'); if (src)
        n.src = src; n.alt = alt; n.loading = 'lazy'; n.decoding = 'async'; return n; }
    function icon(name) { const n = node('i'); n.dataset.lucide = name; return n; }
    const nameOf = d => translations.en[d.nameKey] || d.name?.en || d.name || '';
    function cards(items, kind, grid) { if (!grid)
        return; for (const [id, d] of Object.entries(items)) {
        const game = kind === 'game', p = game ? 'game' : 'work', a = node('a', p + '-card');
        a.href = kind + '.html?id=' + encodeURIComponent(id);
        if (!game)
            a.dataset.category = d.category;
        const cover = node('div', p + '-image');
        cover.append(img(d.cover, nameOf(d)));
        const info = node('div', p + '-info'), title = node('h3');
        text(title, d.name, d.nameKey);
        if (game)
            info.append(title);
        else {
            const group = node('div'), desc = node('p');
            text(desc, d.card, d.cardKey);
            group.append(title, desc);
            info.append(group);
        }
        info.append(icon('arrow-up-right'));
        a.append(cover, info);
        grid.append(a);
    } }
    cards(projects, 'project', $('.works-grid'));
    cards(games, 'game', $('.games-grid'));
    const isGame = document.body.classList.contains('game-page');
    if (!isGame && !document.body.classList.contains('project-page'))
        return;
    const id = new URLSearchParams(location.search).get('id') || (isGame ? 'before-she-left' : 'vintage-telephone'), items = isGame ? games : projects, d = Object.hasOwn(items, id) ? items[id] : null, name = d ? nameOf(d) : 'Project';
    text($('title'), { en: name + ' | Portfolio', pl: (translations.pl[d?.nameKey] || d?.name?.pl || name) + ' | Portfolio' });
    if (!d || !d.ready) {
        $('header').hidden = true;
        const main = $('main'), back = $('.project-bottom'), section = node('section', 'project-section'), h = node('h1', 'project-title'), p = node('p', 'project-description');
        if (d)
            text(h, d.name, d.nameKey);
        else
            text(h, '', 'catalogNotFound');
        text(p, '', 'catalogSoon');
        section.append(h, p);
        main.replaceChildren(section, back);
        return;
    }
    function specs(values) { document.querySelectorAll('.spec-card h3').forEach((n, i) => text(n, ...values[i])); }
    function gallery(list) { const grid = $('.render-gallery'); for (const [i, src] of (list || []).entries()) {
        const div = node('div', 'gallery-image' + (i === 0 ? ' gallery-large' : ''));
        div.append(img(src, name + ' – ' + (i + 1)));
        grid.append(div);
    } if (!list?.length)
        grid.closest('section').hidden = true; }
    if (!isGame) {
        text($('.project-title'), d.name, d.nameKey);
        text($('.project-description'), d.description, d.descriptionKey);
        specs([[d.software], [d.categoryLabel, d.categoryKey], [d.triangles || '', d.triangles ? null : 'projectToBeAdded'], [d.textureResolution || '', d.textureResolution ? null : 'projectToBeAdded']]);
        // The large still is the very same asset used by the homepage card.
        const cover = $('#project-cover');
        if (d.cover) {
            cover.src = d.cover;
            cover.alt = name;
        } else {
            cover.closest('header').hidden = true;
        }
        const v = $('#turntable-video');
        if (d.video) {
            v.poster = d.renders?.[0] || d.cover || '';
            $('source', v).src = d.video;
            v.load();
        } else {
            $('#turntable-section').hidden = true;
            // Keep section numbers sequential when a project has no animation.
            text($('[data-i18n="projectBehindModel"]'), '', 'projectBehindModelNoVideo');
            text($('[data-i18n="projectExploreModel"]'), '', 'projectExploreModelNoVideo');
        }
        const viewer = $('#model-container');
        if (/^[0-9a-f]{32}$/.test(d.sketchfab?.uid || '')) {
            // Real model from the artist's Sketchfab profile; load it only on demand.
            const frame = node('iframe', 'sketchfab-frame');
            frame.title = name + ' — Sketchfab 3D Viewer';
            frame.src = 'https://sketchfab.com/models/' + d.sketchfab.uid + '/embed?ui_theme=dark';
            frame.loading = 'lazy';
            frame.allow = 'autoplay; fullscreen; xr-spatial-tracking';
            frame.allowFullscreen = true;
            frame.referrerPolicy = 'strict-origin-when-cross-origin';
            frame.style.cssText = 'display:block;width:100%;height:clamp(340px,55vw,550px);border:0;background:#141414;';
            $('#project-model').replaceWith(frame);
            $('.viewer-controls', viewer).remove();
            const hint = $('.viewer-hint', viewer);
            hint.removeAttribute('data-i18n');
            hint.replaceChildren();
            hint.style.paddingTop = '15px';
            const help = node('span'), a = node('a');
            text(help, {en:'Drag to rotate · Scroll or pinch to zoom',pl:'Przeciągnij, aby obracać · Przewiń lub zbliż palce, aby przybliżyć'});
            text(a, {en:'Open on Sketchfab ↗',pl:'Otwórz na Sketchfabie ↗'});
            a.href = d.sketchfab.url;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.style.cssText = 'display:block;margin-top:8px;color:var(--accent);';
            hint.append(help, a);
        } else if (d.video && d.imageSpin) {
            // An interactive photographic turntable, not a downloadable geometric model.
            const group = viewer.closest('section');
            text($('h2 span:first-child', group), {en:'Interactive',pl:'Interaktywny'});
            text($('h2 span:last-child', group), {en:'360° turntable',pl:'obrót 360°'});
            text($('.viewer-title span', viewer), {en:'Rendered turntable',pl:'Podgląd renderowany'});
            const spin = node('video', 'rendered-spin');
            spin.src = d.video;
            spin.poster = d.renders?.[0] || d.cover || '';
            spin.preload = 'metadata';
            spin.muted = true;
            spin.playsInline = true;
            spin.loop = true;
            spin.disablePictureInPicture = true;
            spin.setAttribute('aria-label', name + ' — 360°');
            spin.style.cssText = 'display:block;width:100%;aspect-ratio:16/9;object-fit:contain;background:#171717;cursor:grab;touch-action:pan-y;';
            $('#project-model').replaceWith(spin);
            const controls = $('.viewer-controls', viewer);
            controls.replaceChildren();
            controls.style.cssText = 'display:flex;align-items:center;gap:12px;flex-wrap:wrap;';
            const slider = node('input');
            slider.type = 'range'; slider.min = '0'; slider.max = '249'; slider.step = '1'; slider.value = '0';
            slider.setAttribute('aria-label', '360°');
            slider.style.cssText = 'flex:1;min-width:120px;accent-color:var(--accent);';
            const angle = node('output');
            angle.textContent = '0°';
            angle.style.cssText = 'min-width:44px;text-align:right;font-variant-numeric:tabular-nums;';
            const play = node('button');
            play.type = 'button'; play.textContent = '▶'; play.setAttribute('aria-label','Play / Pause');
            const reset = node('button');
            reset.type = 'button'; reset.textContent = '↺'; reset.setAttribute('aria-label','Reset');
            controls.append(play, slider, angle, reset);
            const show = frame => { slider.value = String(frame); angle.textContent = Math.round(frame * 360 / 250) + '°'; };
            let wanted = 0, pending = false;
            const seek = frame => {
                wanted = ((Math.round(frame) % 250) + 250) % 250;
                show(wanted);
                if (spin.readyState >= 1 && !pending) {
                    pending = true;
                    requestAnimationFrame(() => { pending = false; spin.currentTime = wanted / 30; });
                }
            };
            slider.addEventListener('input', () => { spin.pause(); seek(Number(slider.value)); });
            play.addEventListener('click', () => { if (spin.paused) spin.play().catch(() => {}); else spin.pause(); });
            reset.addEventListener('click', () => { spin.pause(); seek(0); });
            spin.addEventListener('play', () => { play.textContent = 'Ⅱ'; });
            spin.addEventListener('pause', () => { play.textContent = '▶'; });
            spin.addEventListener('timeupdate', () => { if (!spin.paused) show(Math.min(249, Math.floor(spin.currentTime * 30))); });
            spin.addEventListener('loadedmetadata', () => seek(wanted));
            let drag = null;
            spin.addEventListener('pointerdown', e => {
                if (e.button !== 0 || !e.isPrimary) return;
                spin.pause();
                drag = {id:e.pointerId,x:e.clientX,frame:Number(slider.value)};
                spin.setPointerCapture(e.pointerId);
                spin.style.cursor = 'grabbing';
            });
            spin.addEventListener('pointermove', e => {
                if (!drag || drag.id !== e.pointerId) return;
                seek(drag.frame + (e.clientX - drag.x) * 250 / Math.max(1,spin.clientWidth));
            });
            const end = e => { if (drag && drag.id === e.pointerId) { drag = null; spin.style.cursor = 'grab'; } };
            spin.addEventListener('pointerup', end);
            spin.addEventListener('pointercancel', end);
            spin.addEventListener('lostpointercapture', end);
            text($('.viewer-hint',viewer), {en:'Drag or use the slider to rotate · 250 rendered images, not a live 3D model',pl:'Przeciągnij lub użyj suwaka · 250 renderowanych klatek, nie jest to podgląd modelu 3D na żywo'});
        } else if (d.model) {
            $('#project-model').setAttribute('src', d.model);
        } else {
            viewer.closest('section').hidden = true;
        }
        if (d.demoMedia) {
            const p = node('p', 'demo-notice');
            text(p, '', 'catalogDemo');
            $('main').prepend(p);
        }
        gallery(d.renders);
        const breakdown = [['wireframe', 'projectWireframe', 'projectWireframeDescription'], ['clay', 'projectClay', 'projectClayDescription'], ['textures', 'projectTextureMaps', 'projectTextureMapsDescription']];
        for (const [key, title, desc] of breakdown) {
            if (!d.breakdown?.[key])
                continue;
            const a = node('article', 'breakdown-card' + (key === 'textures' ? ' breakdown-card--textures' : '')), pic = node('div', 'gallery-image'), info = node('div', 'breakdown-info'), h = node('h3'), p = node('p');
            const preview = img(d.breakdown[key], translations.en[title]);
            pic.append(preview);
            text(h, '', title);
            text(p, '', desc);
            info.append(h, p);
            // Every map is displayed from the original material set, never merged or re-unwrapped.
            if (key === 'textures' && d.materials?.length) {
                text(p, {en:'Original texture exports, including their original padding. Packed mask channels are shown separately when present.',pl:'Oryginalne eksporty tekstur, wraz z ich paddingiem. Kanały MaskMap pokazano również osobno.'});
                const field = node('label', 'material-picker'), label = node('span'), select = node('select', 'material-select');
                text(label, {en:'Material', pl:'Materiał'});
                field.append(label, select);
                for (const [i, material] of d.materials.entries()) {
                    const option = node('option'); option.value = String(i);
                    text(option, material.name); select.append(option);
                }
                const show = () => {
                    const material = d.materials[Number(select.value)];
                    if (!material?.[key]) return;
                    preview.src = material[key];
                    const lang = document.documentElement.lang === 'pl' ? 'pl' : 'en';
                    preview.alt = `${translations[lang][title] || title} · ${material.name[lang]}`;
                };
                select.addEventListener('change', show);
                info.append(field);
                show();
            }
            a.append(pic, info);
            $('.breakdown-grid').append(a);
        }
        if (!$('.breakdown-grid').children.length)
            $('.breakdown-grid').closest('section').hidden = true;
    }
    else {
        text($('.game-hero h1'), d.name, d.nameKey);
        text($('.game-hero h2'), d.genre, d.genreKey);
        $('.game-hero').style.backgroundImage = d.cover ? 'url(' + JSON.stringify(d.cover) + ')' : '';
        text($('.project-section .project-description'), d.description, d.descriptionKey);
        text(document.querySelectorAll('.project-description')[1], d.contributionDescription, d.contributionKey);
        specs([[d.engine], [d.role, d.roleKey], [d.type, d.typeKey], [d.status, d.statusKey]]);
        for (const c of d.contributions || []) {
            const item = node('div', 'contribution-card'), h = node('h3');
            text(h, c.name, c.key);
            item.append(icon(c.icon || 'box'), h);
            $('.contribution-grid').append(item);
        }
        gallery(d.screenshots);
        text($('.game-download p'), d.platform);
        if (d.trailer) {
            const v = node('video', 'game-trailer');
            v.controls = true;
            v.preload = 'metadata';
            v.src = d.trailer;
            $('.trailer-placeholder').replaceWith(v);
        }
        if (d.download) {
            const b = $('.game-download-btn'), a = node('a', b.className);
            a.href = d.download;
            a.append(...b.childNodes);
            b.replaceWith(a);
            $('.game-release-status').hidden = true;
        }
    }
})();
