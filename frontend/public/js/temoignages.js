/**
 * DYG-BTP — Slider Témoignages
 */
'use strict';

(function () {
    const track   = document.getElementById('temoTrack');
    const dotsWrap= document.getElementById('temoDots');
    if (!track) return;

    let slides  = [];
    let dots = [];
    let current   = 0;
    let timer;

    function refresh() {
        slides = Array.from(track.querySelectorAll('.temo-slide'));
        dotsWrap.innerHTML = '';
        slides.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.className = 'temo-dot' + (i === 0 ? ' active' : '');
            dot.setAttribute('aria-label', `${document.documentElement.lang === 'en' ? 'Testimonial' : 'Témoignage'} ${i + 1}`);
            dot.addEventListener('click', () => goTo(i));
            dotsWrap.appendChild(dot);
        });
        dots = Array.from(dotsWrap.querySelectorAll('.temo-dot'));
        current = 0;
        show();
    }

    function show() {
        slides.forEach((slide, i) => slide.classList.toggle('is-active', i === current));
        track.style.transform = 'none';
    }

    function goTo(index) {
        const total = slides.length;
        if (!total) return;
        current = (index + total) % total;
        show();
        dots.forEach((d, i) => d.classList.toggle('active', i === current));
        resetTimer();
    }

    function resetTimer() {
        clearInterval(timer);
        if (slides.length > 1) timer = setInterval(() => goTo(current + 1), 5000);
    }

    /* Flèches */
    document.querySelector('.temo-prev')?.addEventListener('click', () => goTo(current - 1));
    document.querySelector('.temo-next')?.addEventListener('click', () => goTo(current + 1));

    /* Swipe tactile */
    let startX = 0;
    track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend',   e => {
        const diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
    });

    window.addEventListener('dyg:testimonials-updated', () => {
        refresh();
        resetTimer();
    });
    window.addEventListener('dyg:lang', () => {
        refresh();
        resetTimer();
    });

    /* Initialiser le carrousel */
    refresh();
    resetTimer();
})();
