/**
 * DYG-BTP — Réalisations Lightbox
 */
'use strict';

(function () {
    const lb      = document.getElementById('projLightbox');
    const lbImg   = document.getElementById('projLbImg');
    const lbTitle = document.getElementById('projLbTitle');
    const lbCat   = document.getElementById('projLbCat');
    const btnClose = document.getElementById('projLbClose');
    const btnPrev  = document.getElementById('projLbPrev');
    const btnNext  = document.getElementById('projLbNext');

    if (!lb) return;

    let items = Array.from(document.querySelectorAll('.proj-item'));
    let current = 0;

    function open(index) {
        items = Array.from(document.querySelectorAll('.proj-item'));
        if (!items.length) return;
        current = index;
        update();
        lb.classList.add('active');
        lb.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function close() {
        lb.classList.remove('active');
        lb.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    function update() {
        const item = items[current];
        lbImg.src   = item.querySelector('img').src;
        lbImg.alt   = item.querySelector('img').alt;
        lbTitle.textContent = item.dataset.title || '';
        lbCat.textContent   = item.dataset.cat   || '';
    }

    function prev() { if (items.length) { current = (current - 1 + items.length) % items.length; update(); } }
    function next() { if (items.length) { current = (current + 1) % items.length; update(); } }

    // Délégation : les items peuvent être remplacés par le CMS après le chargement.
    document.querySelector('.proj-grid')?.addEventListener('click', event => {
        const item = event.target.closest('.proj-item');
        if (!item || (!event.target.closest('.proj-zoom') && event.target.tagName !== 'IMG')) return;
        items = Array.from(document.querySelectorAll('.proj-item'));
        open(items.indexOf(item));
    });
    window.addEventListener('dyg:projects-updated', () => {
        items = Array.from(document.querySelectorAll('.proj-item'));
        if (lb.classList.contains('active') && items.length) open(Math.min(current, items.length - 1));
    });

    btnClose?.addEventListener('click', close);
    btnPrev?.addEventListener('click', prev);
    btnNext?.addEventListener('click', next);

    // Clic arrière-plan
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });

    // Clavier
    document.addEventListener('keydown', (e) => {
        if (!lb.classList.contains('active')) return;
        if (e.key === 'Escape')     close();
        if (e.key === 'ArrowLeft')  prev();
        if (e.key === 'ArrowRight') next();
    });

    // Swipe tactile
    let startX = 0;
    lb.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend',   e => {
        const diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    });
})();
