(function () {
  'use strict';

  var SUPABASE_URL = 'https://kudpduceglskljzzwlzb.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_asaw-10ckpg1khGq1sJytw_EJthT1df';

  function esc(val) {
    return String(val || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function fixUrl(url) {
    if (!url || typeof url !== 'string') return url;
    if (url.startsWith('data:') || url.startsWith('/') || url.includes('ui-avatars.com')) return url;
    if (url.includes('.supabase.co/storage/')) {
      return url.split('?')[0] + '?quality=100';
    }
    return url;
  }

  /**
   * Fait un GET REST vers Supabase.
   * @param {string} table  - Nom de la table
   * @param {string} params - Query string (ex: "statut=eq.publié&order=position.asc")
   * @returns {Promise<Array>}
   */
  async function supaFetch(table, params) {
    var url = SUPABASE_URL + '/rest/v1/' + table + '?select=*' + (params ? '&' + params : '');
    try {
      var res = await fetch(url, {
        headers: {
          'apikey': SUPABASE_KEY,
          'Authorization': 'Bearer ' + SUPABASE_KEY
        }
      });
      if (!res.ok) {
        console.warn('[DYG CMS] ' + table + ' HTTP ' + res.status);
        return [];
      }
      return await res.json();
    } catch (err) {
      console.warn('[DYG CMS] ' + table + ' :', err.message);
      return [];
    }
  }

  /**
   * Récupère les contenus depuis cms_content (services, realisations, etc.)
   */
  async function fetchCmsContent(kind) {
    return supaFetch('cms_content', 'kind=eq.' + encodeURIComponent(kind) + '&published=eq.true&order=position.asc');
  }

  function applyTestimonials(items) {
    items = (items || []).filter(function (t) {
      var statut = String(t.statut || '').toLowerCase();
      return ['masqué', 'brouillon', 'inactif'].indexOf(statut) === -1;
    });
    var track = document.getElementById('temoTrack');
    if (!track || !items.length) return;
    track.innerHTML = items.map(function (t) {
      var rawAvatar = t.avatar_url || t.avatar || ('https://ui-avatars.com/api/?name=' + encodeURIComponent(t.nom || '') + '&background=1a2855&color=fff&size=80');
      var avatarSrc = esc(fixUrl(rawAvatar));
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

  function applyArticles(items) {
    items = (items || [])
      .filter(function (a) { return a.statut === 'publié' || a.published === true; })
      .sort(function (a, b) { return new Date(b.date || b.created_at || 0) - new Date(a.date || a.created_at || 0); })
      .slice(0, 6);
    var section = document.getElementById('cms-news');
    var grid    = document.getElementById('cms-news-grid');
    if (!section || !grid || !items.length) return;
    section.hidden = false;
    grid.innerHTML = items.map(function (item) {
      var img = item.img || item.img_url;
      return '<article class="cms-public-card">' +
        (img ? '<img src="' + esc(fixUrl(img)) + '" alt="' + esc(item.titre) + '" loading="lazy">' : '') +
        '<div class="cms-public-card-body">' +
        '<small>' + esc(item.cat || 'Actualité') + ' · ' + esc(item.date ? new Date(item.date).toLocaleDateString('fr-FR') : '') + '</small>' +
        '<h3>' + esc(item.titre) + '</h3>' +
        '<p>' + esc(item.resume || item.contenu || '') + '</p>' +
        '</div>' +
        '</article>';
    }).join('');
  }

  function applyPartners(items) {
    items = (items || []).filter(function (p) {
      return p.statut !== 'inactif' && p.published !== false;
    });
    var section = document.getElementById('cms-partners');
    var grid    = document.getElementById('cms-partners-grid');
    if (!section || !grid || !items.length) return;
    section.hidden = false;
    grid.innerHTML = items.map(function (item) {
      var logo = item.logo || item.logo_url;
      return '<article class="cms-public-card cms-partner-card">' +
        (logo
          ? '<img src="' + esc(fixUrl(logo)) + '" alt="' + esc(item.nom) + '" loading="lazy">'
          : '<h3>' + esc(item.nom) + '</h3>') +
        '</article>';
    }).join('');
  }

  function applyServices(rawItems) {
    // rawItems vient de cms_content — le contenu est dans payload
    var items = (rawItems || []).map(function(r) {
      return r.payload || r;
    }).filter(function (s) {
      var statut = String(s.statut || '').toLowerCase();
      return ['inactif', 'brouillon', 'masqué'].indexOf(statut) === -1;
    });
    var grid = document.getElementById('cms-services-grid') || document.querySelector('.services-grid-new');
    if (!grid || !items.length) return;
    grid.innerHTML = items.map(function (s) {
      return '<div class="service-card-new">' +
        '<div class="service-icon-circle"><i class="fas ' + esc(s.icone || 'fa-hard-hat') + '"></i></div>' +
        '<div class="service-body"><h3>' + esc(s.nom) + '</h3><p>' + esc(s.desc || '') + '</p></div>' +
        '</div>';
    }).join('');
  }

  function applyRealisations(rawItems) {
    // rawItems vient de cms_content — le contenu est dans payload
    var items = (rawItems || []).map(function(r) {
      return r.payload || r;
    }).filter(function (r) {
      var statut = String(r.statut || '').toLowerCase();
      return ['brouillon', 'masqué', 'inactif'].indexOf(statut) === -1;
    });
    var grid = document.querySelector('.proj-grid');
    if (!grid || !items.length) return;
    grid.innerHTML = items.map(function (r, i) {
      var tall = i === 2 ? ' proj-item-tall' : '';
      var img = r.img || r.img_url || '';
      return '<div class="proj-item' + tall + '" data-title="' + esc(r.titre) + '" data-cat="' + esc(r.cat || '') + '">' +
        (img ? '<img src="' + esc(fixUrl(img)) + '" alt="' + esc(r.titre) + ' - DYG-BTP">' : '') +
        '<div class="proj-item-overlay">' +
        '<div class="proj-item-actions">' +
        '<button class="proj-zoom" aria-label="Agrandir"><i class="fas fa-expand"></i></button>' +
        '<button class="proj-link" aria-label="Voir détail"><i class="fas fa-link"></i></button>' +
        '</div>' +
        '<div class="proj-item-label">' + esc((r.titre || '').toUpperCase()) + '</div>' +
        '</div></div>';
    }).join('');
    window.dispatchEvent(new CustomEvent('dyg:projects-updated'));
  }

  async function applyMembres() {
    var equipeMap = {
      'equipe-administration': 'administration',
      'equipe-travaux': 'travaux',
      'equipe-qhse': 'qhse'
    };
    var path = window.location.pathname.replace(/\\/g, '/').split('/').pop() || '';
    path = path.replace(/\.html$/, '');
    var equipe = equipeMap[path];
    if (!equipe) return;

    var membres = await supaFetch(
      'membres_equipe',
      'equipe=eq.' + encodeURIComponent(equipe) + '&statut=eq.publi%C3%A9&order=position.asc'
    );

    if (!membres.length) return;

    var grid = document.querySelector('.eq-membres-grid');
    if (!grid) return;

    grid.innerHTML = membres.map(function (m) {
      var photo = m.photo_url || m.photo;
      var photoHtml = photo
        ? '<img src="' + esc(fixUrl(photo)) + '" alt="' + esc(m.nom) + '" style="object-position:center top" onerror="this.style.display=\'none\'">'
        : '';
      return '<div class="eq-membre-card">' +
        '<div class="eq-membre-photo">' + photoHtml + '</div>' +
        '<div class="eq-membre-info">' +
        '<h3 class="eq-membre-nom">' + esc(m.nom) + '</h3>' +
        (m.poste ? '<p class="eq-membre-poste">' + esc(m.poste) + '</p>' : '') +
        (m.email ? '<p class="eq-membre-email"><i class="fas fa-envelope"></i> ' + esc(m.email) + '</p>' : '') +
        ((m.description || m.desc) ? '<p class="eq-membre-desc">' + esc(m.description || m.desc) + '</p>' : '') +
        '</div></div>';
    }).join('');
    window.dispatchEvent(new CustomEvent('dyg:equipe-updated'));
  }

  function applyOffres(items) {
    var grid = document.getElementById('offres-grid');
    if (!grid) return;
    items = (items || []).filter(function (o) {
      var statut = String(o.statut || '').toLowerCase();
      return ['clôturé', 'inactif', 'brouillon'].indexOf(statut) === -1;
    });
    if (!items.length) return;
    var spont = grid.querySelector('.offre-spontanee');
    var typeClass = { CDI: 'cdi', CDD: 'cdd', emploi: 'cdi', stage: 'cdd' };
    var html = items.map(function (o) {
      var type = o.contrat || o.type || 'emploi';
      var badgeClass = typeClass[type] || 'cdi';
      var dept = o.dept || '';
      var lieu = o.lieu || 'Lomé, Togo';
      var ref = o.ref || '';
      var poste = o.titre || o.poste || '';
      return '<div class="offre-card" data-poste="' + esc(poste) + '" data-dept="' + esc(dept) + '" data-type="' + esc(type) + '" data-lieu="' + esc(lieu) + '" data-ref="' + esc(ref) + '" onclick="selectOffre(this)">' +
        '<div class="offre-top"><div class="offre-icon"><i class="fas fa-briefcase"></i></div>' +
        '<div class="offre-badges"><span class="offre-badge ' + badgeClass + '">' + esc(type) + '</span></div></div>' +
        '<h3 class="offre-title">' + esc(poste) + '</h3>' +
        (dept ? '<p class="offre-dept"><i class="fas fa-tools"></i> ' + esc(dept) + '</p>' : '') +
        '<p class="offre-lieu"><i class="fas fa-map-marker-alt"></i> ' + esc(lieu) + '</p>' +
        '<p class="offre-desc">' + esc(o.desc || o.description || '') + '</p>' +
        '<div class="offre-footer"><span class="offre-ref">' + (ref ? 'Réf: ' + esc(ref) : '') + '</span>' +
        '<span class="offre-select-btn">Postuler <i class="fas fa-arrow-right"></i></span></div></div>';
    }).join('');
    grid.innerHTML = html + (spont ? spont.outerHTML : '');
  }

  async function init() {
    // Tables dédiées : fetch REST direct
    var temoignages   = await supaFetch('temoignages',  'statut=eq.publi%C3%A9&order=position.asc');
    var articles      = await supaFetch('articles',     'statut=eq.publi%C3%A9&order=position.asc');
    var partenaires   = await supaFetch('partenaires',  'statut=eq.actif&order=position.asc');
    var offres        = await supaFetch('offres',        'order=created_at.desc');

    // Contenus cms_content (services, realisations)
    var servicesRaw      = await fetchCmsContent('services');
    var realisationsRaw  = await fetchCmsContent('realisations');

    applyTestimonials(temoignages);
    applyArticles(articles);
    applyPartners(partenaires);
    applyServices(servicesRaw);
    applyRealisations(realisationsRaw);
    applyOffres(offres);
    await applyMembres();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
