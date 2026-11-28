/**
 * DYG-BTP — Mouvement : barre de lecture, entrées gauche / droite / bas, retour haut.
 */
(function () {
  'use strict';

  var style = document.createElement('style');
  style.textContent = [
    '#dyg-progress{position:fixed;top:0;left:0;height:3px;width:0;z-index:2000;background:linear-gradient(90deg,#1a2855,#d4a017);pointer-events:none;transform-origin:left center}',
    '.dyg-wait{opacity:0}',
    '.dyg-in{animation-duration:.82s;animation-timing-function:cubic-bezier(.16,1,.3,1);animation-fill-mode:both}',
    '.dyg-in.from-left{animation-name:dygFromLeft}',
    '.dyg-in.from-right{animation-name:dygFromRight}',
    '.dyg-in.from-up{animation-name:dygFromUp}',
    '.dyg-in.from-scale{animation-name:dygFromScale}',
    '@keyframes dygFromLeft{from{opacity:0;transform:translateX(-56px)}to{opacity:1;transform:none}}',
    '@keyframes dygFromRight{from{opacity:0;transform:translateX(56px)}to{opacity:1;transform:none}}',
    '@keyframes dygFromUp{from{opacity:0;transform:translateY(36px)}to{opacity:1;transform:none}}',
    '@keyframes dygFromScale{from{opacity:0;transform:translateY(18px) scale(.96)}to{opacity:1;transform:none}}',
    '.dyg-bar{transform:scaleX(0);transform-origin:left center;transition:transform .75s cubic-bezier(.16,1,.3,1)}',
    '.dyg-bar.is-on{transform:scaleX(1)}',
    '.dyg-photo{transform:scale(1.06);transition:transform 1.15s cubic-bezier(.16,1,.3,1)}',
    '.dyg-photo.is-shown{transform:none}',
    '.to-top{opacity:0;visibility:hidden;pointer-events:none;transform:translateY(8px);transition:opacity .25s ease,transform .25s ease,visibility .25s}',
    '.to-top.is-on{opacity:1;visibility:visible;pointer-events:auto;transform:none}',
    'body.is-en .cluster-card-road::after{content:"Roads & utilities"}',
    'body.is-en .cluster-card-pont::after{content:"Civil engineering"}',
    'body.is-en .cluster-card-building::after{content:"Buildings"}',
    '@media (prefers-reduced-motion:reduce){',
    '.dyg-wait,.dyg-in{animation:none!important;opacity:1!important;transform:none!important}',
    '.dyg-bar,.dyg-photo{animation:none!important;transform:none!important;transition:none!important}',
    '}'
  ].join('');
  document.head.appendChild(style);

  var SELECTOR = [
    '.hero-content', '.cluster-col-left', '.cluster-col-right',
    '.bento-card', '.about-edal-left', '.about-edal-right', '.quote-statement-card',
    '.dv2-header', '.dv2-card', '.services-header', '.service-card-new',
    '.temoignages-header', '.ap-equipes-section .ap-equipe-card',
    '.proj-header', '.proj-item', '.exp-card', '.faq2-aside', '.faq2-item',
    '.cv2-header', '.cv2-info', '.cv2-form-wrap', '.car2-copy', '.car2-panel',
    '.ap-valeur-card', '.offre-card', '.eq-membre-card', '.eq-hero', '.legal-card', '.legal-col',
    '.car-hero-content', '.car-hero-img', '.car-section-head', '.car-offre', '.offre-item'
  ].join(',');

  var DIR = {
    '.hero-content': 'left',
    '.cluster-col-left': 'left',
    '.cluster-col-right': 'right',
    '.about-edal-left': 'left',
    '.about-edal-right': 'right',
    '.faq2-aside': 'left',
    '.faq2-item': 'right',
    '.cv2-info': 'left',
    '.cv2-form-wrap': 'right',
    '.quote-statement-card': 'scale',
    '.dv2-header': 'up',
    '.services-header': 'up',
    '.cv2-header': 'up',
    '.temoignages-header': 'up',
    '.proj-header': 'up',
    '.car-hero-content': 'left',
    '.car-hero-img': 'right',
    '.car-section-head': 'up',
    '.eq-hero': 'up'
  };

  function direction(el) {
    var keys = Object.keys(DIR);
    for (var i = 0; i < keys.length; i++) {
      if (el.matches(keys[i])) return DIR[keys[i]];
    }
    var parent = el.parentElement;
    if (!parent) return 'up';
    var pr = parent.getBoundingClientRect();
    var er = el.getBoundingClientRect();
    if (!pr.width || !er.width) return 'up';
    var cx = er.left + er.width / 2;
    var mid = pr.left + pr.width / 2;
    if (Math.abs(cx - mid) < pr.width * 0.08) return 'scale';
    return cx < mid ? 'left' : 'right';
  }

  function release(el) {
    el.classList.remove('dyg-wait', 'dyg-in', 'from-left', 'from-right', 'from-up', 'from-scale');
    el.style.animationDelay = '';
    el.style.opacity = '';
    el.style.transform = '';
    el.style.transition = '';
  }

  function play(el, index) {
    if (el.dataset.dygPlayed === '1') return;
    el.dataset.dygPlayed = '1';
    var dir = direction(el);
    el.style.opacity = '';
    el.style.transform = '';
    el.style.transition = '';
    el.style.animationDelay = Math.min(index, 7) * 80 + 'ms';
    el.classList.remove('dyg-wait');
    el.classList.add('dyg-in', 'from-' + dir);
    el.addEventListener('animationend', function (event) {
      if (event.target !== el) return;
      release(el);
    });

    var img = el.querySelector('img');
    if (img && !img.closest('.temo-avatar')) img.classList.add('dyg-photo', 'is-shown');
    el.querySelectorAll('.services-title-bar, .about-edal-bar').forEach(function (bar) {
      bar.classList.add('dyg-bar', 'is-on');
    });
  }

  function boot() {
    var bar = document.createElement('div');
    bar.id = 'dyg-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var seen = new WeakSet();

    function arm(root) {
      var nodes = (root || document).querySelectorAll(SELECTOR);
      nodes.forEach(function (el) {
        if (seen.has(el) || el.dataset.dygPlayed === '1') return;
        seen.add(el);
        if (reduce) return;
        el.classList.add('dyg-wait');
        if ('IntersectionObserver' in window) io.observe(el);
        else play(el, 0);
      });
      if (!reduce) {
        (root || document).querySelectorAll('.services-title-bar, .about-edal-bar').forEach(function (line) {
          if (!line.classList.contains('dyg-bar')) line.classList.add('dyg-bar');
        });
      }
    }

    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = el.parentElement ? Array.prototype.filter.call(el.parentElement.children, function (n) {
          return n.matches && n.matches(SELECTOR);
        }) : [];
        var index = Math.max(0, siblings.indexOf(el));
        play(el, index);
        io.unobserve(el);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' }) : null;

    arm(document);

    window.setTimeout(function () {
      document.querySelectorAll('.dyg-wait').forEach(function (el) { play(el, 0); });
    }, 2800);

    ['dyg:testimonials-updated', 'dyg:projects-updated', 'dyg:equipe-updated'].forEach(function (name) {
      window.addEventListener(name, function () { arm(document); });
    });

    var top = document.querySelector('.to-top');
    function onScroll() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      bar.style.width = (p * 100) + '%';
      if (top) top.classList.toggle('is-on', window.scrollY > 500);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    document.querySelectorAll('.hero-buttons a, .btn-primary, .cv2-submit, .car2-cta').forEach(function (btn) {
      btn.addEventListener('pointerdown', function () {
        if (reduce) return;
        btn.style.transform = 'scale(0.98)';
      });
      btn.addEventListener('pointerup', function () { btn.style.transform = ''; });
      btn.addEventListener('pointerleave', function () { btn.style.transform = ''; });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
