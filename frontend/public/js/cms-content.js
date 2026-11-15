(function () {
  'use strict';

  // ---- Helper sécurisé ----
  function esc(val) {
    return String(val || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function localData(key) {
    try { return JSON.parse(localStorage.getItem('dyg_' + key) || '[]'); } catch (_) { return []; }
  }

  // ---- 1. Témoignages ----
  function applyTestimonials() {
    var items = localData('temoignages').filter(function (t) {
      return !t.statut || t.statut === 'publié';
    });
    var track = document.getElementById('temoTrack');
    if (!track || !items.length) return;
    track.innerHTML = items.map(function (t) {
      var avatarSrc = esc(t.avatar || ('https://ui-avatars.com/api/?name=' + encodeURIComponent(t.nom || '') + '&background=1a2855&color=fff&size=80'));
      return '<div class="temo-slide">' +
        '<div class="temo-avatar">' +
        '<img src="' + avatarSrc + '" alt="' + esc(t.nom) + '" loading="lazy" onerror="this.style.display=\'none\'">' +
        '</div>' +
        '<div class="temo-body">' +
        '<p class="temo-text">' + esc(t.texte) + '</p>' +
        '<p class="temo-name">' + esc(t.nom) + '</p>' +
        '<p class="temo-role">' + esc(t.role) + '</p>' +
        '</div>' +
        '</div>';
    }).join('');
    window.dispatchEvent(new CustomEvent('dyg:testimonials-updated'));
  }

  // ---- 2. Articles / Actualités ----
  function applyArticles() {
    var items = localData('articles')
      .filter(function (a) { return a.statut === 'publié'; })
      .sort(function (a, b) { return new Date(b.date || 0) - new Date(a.date || 0); })
      .slice(0, 6);
    var section = document.getElementById('cms-news');
    var grid    = document.getElementById('cms-news-grid');
    if (!section || !grid || !items.length) return;
    section.hidden = false;
    grid.innerHTML = items.map(function (item) {
      return '<article class="cms-public-card">' +
        (item.img ? '<img src="' + esc(item.img) + '" alt="' + esc(item.titre) + '" loading="lazy">' : '') +
        '<div class="cms-public-card-body">' +
        '<small>' + esc(item.cat || 'Actualité') + ' · ' + esc(item.date ? new Date(item.date).toLocaleDateString('fr-FR') : '') + '</small>' +
        '<h3>' + esc(item.titre) + '</h3>' +
        '<p>' + esc(item.resume || item.contenu || '') + '</p>' +
        '</div>' +
        '</article>';
    }).join('');
  }

  // ---- 3. Partenaires ----
  function applyPartners() {
    var items = localData('partenaires').filter(function (p) { return p.statut !== 'inactif'; });
    var section = document.getElementById('cms-partners');
    var grid    = document.getElementById('cms-partners-grid');
    if (!section || !grid || !items.length) return;
    section.hidden = false;
    grid.innerHTML = items.map(function (item) {
      return '<article class="cms-public-card cms-partner-card">' +
        (item.logo
          ? '<img src="' + esc(item.logo) + '" alt="' + esc(item.nom) + '" loading="lazy">'
          : '<h3>' + esc(item.nom) + '</h3>') +
        '</article>';
    }).join('');
  }

  // ---- 4. Écouter les mises à jour admin (storage event) ----
  window.addEventListener('storage', function (e) {
    if (e.key === 'dyg_temoignages') applyTestimonials();
    if (e.key === 'dyg_articles')    applyArticles();
    if (e.key === 'dyg_partenaires') applyPartners();
  });

  // ---- Init au DOMContentLoaded ----
  document.addEventListener('DOMContentLoaded', function () {
    applyTestimonials();
    applyArticles();
    applyPartners();
  });

})();
