
// ANIMACJA OBROTU

const video = document.getElementById("turntable-video");
const videoToggle = document.getElementById("video-toggle");

if (video && videoToggle && !video.closest('section')?.hidden) {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let wantsPlayback = !reduced.matches;
    // Animation is below the gallery; wait until actually visible.
    let visible = false;
    video.autoplay = false;
    video.preload = 'metadata';

    function updateVideoButton() {
        const pl = document.documentElement.lang === 'pl';
        const icon = video.paused ? 'play' : 'pause';
        if (videoToggle.dataset.playIcon !== icon) {
            videoToggle.dataset.playIcon = icon;
            videoToggle.innerHTML = `<i data-lucide="${icon}"></i>`;
            if (window.lucide) lucide.createIcons();
        }
        videoToggle.setAttribute('aria-label', video.paused
            ? (pl ? 'Odtwórz animację' : 'Play animation')
            : (pl ? 'Wstrzymaj animację' : 'Pause animation'));
    }
    function syncVideo() {
        if (wantsPlayback && visible && !document.hidden) {
            video.play().catch(updateVideoButton);
        } else {
            video.pause();
        }
        updateVideoButton();
    }
    videoToggle.addEventListener('click', () => {
        wantsPlayback = video.paused;
        syncVideo();
    });
    video.addEventListener('play', updateVideoButton);
    video.addEventListener('pause', updateVideoButton);
    const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.1;
        syncVideo();
    }, {threshold: 0.1});
    observer.observe(video);
    document.addEventListener('visibilitychange', syncVideo);
    reduced.addEventListener('change', () => {
        if (reduced.matches) wantsPlayback = false;
        syncVideo();
    });
    new MutationObserver(updateVideoButton).observe(document.documentElement,
        {attributes: true, attributeFilter: ['lang']});
    syncVideo();
}


// POWIĘKSZANIE ZDJĘĆ

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxClose = document.getElementById("lightbox-close");

const galleryImages =
    document.querySelectorAll(".gallery-image img");

galleryImages.forEach(image => {
    image.decoding = "async";
    if (!lightbox || !lightboxImage || !lightboxClose) return;

    image.addEventListener("click", () => {

        if (image.naturalWidth === 0) return;

        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt;

        lightbox.showModal();

    });

});

lightboxClose?.addEventListener("click", () => {

    lightbox.close();

});

lightbox?.addEventListener("click", event => {

    if (event.target === lightbox) {

        lightbox.close();

    }

});


// =========================================
// INTERACTIVE 3D VIEWER
// =========================================

const projectModel =
    document.getElementById("project-model");

const modelContainer =
    document.getElementById("model-container");

const rotateModel =
    document.getElementById("rotate-model");

const resetModel =
    document.getElementById("reset-model");

const fullscreenModel =
    document.getElementById("fullscreen-model");


if (projectModel && rotateModel &&
    resetModel && fullscreenModel && modelContainer) {

    // AUTOMATYCZNY OBRÓT

    rotateModel.addEventListener("click", () => {

        const rotating =
            projectModel.toggleAttribute("auto-rotate");

        rotateModel.classList.toggle("active", rotating);

        rotateModel.setAttribute(
            "aria-pressed",
            rotating
        );

    });


    // RESET KAMERY

    resetModel.addEventListener("click", async () => {

        await customElements.whenDefined("model-viewer");

        projectModel.cameraOrbit = "0deg 75deg 105%";
        projectModel.cameraTarget = "auto auto auto";
        projectModel.fieldOfView = "auto";

        projectModel.resetTurntableRotation();
        projectModel.jumpCameraToGoal();

    });


    // PEŁNY EKRAN

    fullscreenModel.addEventListener("click", async () => {

        try {

            if (document.fullscreenElement) {

                await document.exitFullscreen();

            } else {

                await modelContainer.requestFullscreen();

            }

        } catch (error) {

            console.log("Fullscreen is unavailable.");

        }

    });

}
