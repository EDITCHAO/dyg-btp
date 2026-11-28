(function () {
  'use strict';

  function esc(val) {
    return String(val || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function fixUrl(url) {
    if (!url || typeof url !== 'string') return url;
    if (url.startsWith('data:') || url.startsWith('/')) return url;
    if (url.includes('ui-avatars.com')) return sharpAvatar(url, '');
    if (url.includes('.supabase.co/storage/')) {
      return url.split('?')[0];
    }
    return url;
  }

  function sharpAvatar(url, name) {
    var fallback = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(name || 'Client') + '&background=1a2855&color=fff&size=512&bold=true';
    if (!url) return fallback;
    if (url.indexOf('ui-avatars.com') === -1) return fixUrl(url);
    var next = url.replace(/([?&])size=\d+/i, '$1size=512');
    if (!/[?&]size=/.test(next)) next += (next.indexOf('?') === -1 ? '?' : '&') + 'size=512';
    if (!/[?&]bold=/.test(next)) next += '&bold=true';
    return next;
  }

  function localData(key) {
    try { return JSON.parse(localStorage.getItem('dyg_' + key) || '[]'); } catch (_) { return []; }
  }

  function isPublished(item, hidden) {
    if (!item) return false;
    if (item.published === false) return false;
    var statut = String(item.statut || '').toLowerCase();
    return hidden.indexOf(statut) === -1;
  }

  async function fetchKind(kind) {
    if (window.DYG_DB && window.DYG_DB.isReady()) {
      try {
        var items = await window.DYG_DB.getContent(kind, true);
        if (items && items.length) {
          localStorage.setItem('dyg_' + kind, JSON.stringify(items));
          return items;
        }
      } catch (err) {
        console.warn('[DYG CMS] ' + kind + ' :', err.message);
      }
    }
    return localData(kind);
  }

  function applyTestimonials(items) {
    items = (items || localData('temoignages')).filter(function (t) {
      return isPublished(t, ['masqué', 'brouillon', 'inactif']);
    });
    var track = document.getElementById('temoTrack');
    if (!track || !items.length) return;
    track.innerHTML = items.map(function (t, index) {
      var rawAvatar = t.avatar || t.avatar_url || '';
      var avatarSrc = esc(sharpAvatar(rawAvatar, t.nom || ''));
      return '<div class="temo-slide' + (index === 0 ? ' is-active' : '') + '">' +
        '<div class="temo-avatar">' +
        '<img src="' + avatarSrc + '" alt="' + esc(t.nom) + '" width="156" height="156" decoding="async" fetchpriority="' + (index === 0 ? 'high' : 'low') + '" loading="' + (index === 0 ? 'eager' : 'lazy') + '" onerror="this.style.display=\'none\'">' +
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
    items = (items || localData('articles'))
      .filter(function (a) { return a.statut === 'publié' || a.published === true; })
      .sort(function (a, b) { return new Date(b.date || 0) - new Date(a.date || 0); })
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
    items = (items || localData('partenaires')).filter(function (p) {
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

  function iconClass(value) {
    var icon = String(value || 'fa-hard-hat').trim();
    icon = icon.replace(/^fas\s+/, '').replace(/^fa\s+/, '');
    if (icon.indexOf('fa-') !== 0) icon = 'fa-' + icon.replace(/^fa/, '');
    return icon;
  }

  var SERVICE_COPY = {
    'Construction de Bâtiments': 'Nous réalisons des infrastructures modernes et durables, adaptées aux besoins des entreprises, des collectivités et des particuliers. Nos constructions allient esthétique, solidité et conformité aux exigences techniques et environnementales.',
    'Travaux Publics': 'Nous participons activement au développement des infrastructures publiques en construisant des routes, des ponts, des réseaux d\'assainissement et d\'autres ouvrages essentiels pour l\'essor des territoires.',
    'Conception Architecturale': 'Notre équipe d\'experts conçoit des plans et des solutions architecturales sur mesure, intégrant à la fois fonctionnalité, design et innovation pour répondre aux attentes spécifiques de chaque client.',
    'Études et Réalisation': 'Nous assurons une prise en charge complète des projets, de la phase d\'étude jusqu\'à leur mise en œuvre effective. Nos ingénieurs veillent à optimiser chaque étape pour garantir des résultats performants et durables.',
    'Location d\'Engins': 'Nous mettons à disposition des entreprises et professionnels du BTP un parc d\'engins modernes et performants — pelles, bulldozers, compacteurs, camions — pour assurer la réussite de leurs chantiers.',
    'Topographie': 'Relevés topographiques de précision, implantations de chantiers, calculs de volumes et nivellements pour tous types de projets d\'infrastructure et d\'aménagement du territoire.',
    'Travaux d\'Assainissement': 'Conception et réalisation de réseaux d\'assainissement, collecteurs d\'eaux pluviales et usées, fosses septiques et systèmes de drainage pour l\'amélioration du cadre de vie des populations.',
    'Hydraulique': 'Études et réalisation d\'ouvrages hydrauliques — aménagements de cours d\'eau, ouvrages de retenue, protection contre les inondations et gestion durable des ressources en eau.'
  };

  function applyServices(items) {
    items = (items || localData('services')).filter(function (s) {
      return isPublished(s, ['inactif', 'brouillon', 'masqué']);
    }).map(function (s) {
      if (SERVICE_COPY[s.nom] && String(s.desc || '').length < 90) s = Object.assign({}, s, { desc: SERVICE_COPY[s.nom] });
      return s;
    });
    var grid = document.getElementById('cms-services-grid') || document.querySelector('.services-grid-new');
    if (!grid || !items.length) return;
    grid.innerHTML = items.map(function (s) {
      return '<div class="service-card-new">' +
        '<div class="service-icon-circle"><i class="fas ' + esc(iconClass(s.icone)) + '"></i></div>' +
        '<div class="service-body"><h3>' + esc(s.nom) + '</h3><p>' + esc(s.desc || '') + '</p></div>' +
        '</div>';
    }).join('');
  }

  function isVideoItem(item) {
    var video = String(item.video || '').trim();
    var img = String(item.img || item.img_url || '');
    return !!(video || /\.(mp4|webm)(\?|$)/i.test(img) || /youtu\.?be|vimeo\.com/i.test(img));
  }

  function videoEmbed(url, title) {
    var value = String(url || '').trim();
    var yt = value.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/);
    if (yt) return '<iframe src="https://www.youtube.com/embed/' + yt[1] + '" title="' + esc(title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
    var vimeo = value.match(/vimeo\.com\/(\d+)/);
    if (vimeo) return '<iframe src="https://player.vimeo.com/video/' + vimeo[1] + '" title="' + esc(title) + '" allowfullscreen loading="lazy"></iframe>';
    if (/\.(mp4|webm)(\?|$)/i.test(value)) return '<video controls preload="metadata" src="' + esc(value) + '"></video>';
    return '<a class="galerie-video-link" href="' + esc(value) + '" target="_blank" rel="noopener">Voir la vidéo</a>';
  }

  function applyRealisations(items) {
    items = (items || localData('realisations')).filter(function (r) {
      return isPublished(r, ['brouillon', 'masqué', 'inactif']);
    });
    var photos = items.filter(function (r) { return !isVideoItem(r); });
    var videos = items.filter(isVideoItem);
    var grid = document.querySelector('.proj-grid');
    if (grid && photos.length) {
      grid.innerHTML = photos.map(function (r, i) {
        var tall = i === 2 ? ' proj-item-tall' : '';
        var img = r.img || r.img_url || '';
        return '<div class="proj-item' + tall + '" data-title="' + esc(r.titre) + '" data-cat="' + esc(r.cat || '') + '">' +
          (img ? '<img src="' + esc(fixUrl(img)) + '" alt="' + esc(r.titre) + ' - DYG-BTP">' : '') +
          '<div class="proj-item-overlay">' +
          '<div class="proj-item-actions">' +
          '<button class="proj-zoom" aria-label="Agrandir"><i class="fas fa-expand"></i></button>' +
          '<a class="proj-link" href="realisations.html" aria-label="Voir plus"><i class="fas fa-link"></i></a>' +
          '</div>' +
          '<div class="proj-item-label">' + esc((r.titre || '').toUpperCase()) + '</div>' +
          '</div></div>';
      }).join('');
      window.dispatchEvent(new CustomEvent('dyg:projects-updated'));
    }
    var photoGrid = document.getElementById('galerie-photos');
    var videoGrid = document.getElementById('galerie-videos');
    if (photoGrid) {
      photoGrid.innerHTML = photos.length ? photos.map(function (r) {
        var img = r.img || r.img_url || '';
        return '<figure class="galerie-card">' +
          (img ? '<img src="' + esc(fixUrl(img)) + '" alt="' + esc(r.titre) + '">' : '') +
          '<figcaption><span>' + esc(r.cat || 'Projet') + '</span><h3>' + esc(r.titre) + '</h3>' +
          (r.desc ? '<p>' + esc(r.desc) + '</p>' : '') + '</figcaption></figure>';
      }).join('') : '<p class="galerie-vide">Aucune photo publiée pour le moment.</p>';
    }
    if (videoGrid) {
      videoGrid.innerHTML = videos.length ? videos.map(function (r) {
        var url = r.video || r.img || r.img_url || '';
        return '<article class="galerie-video"><div class="galerie-frame">' + videoEmbed(url, r.titre) + '</div>' +
          '<div><span>' + esc(r.cat || 'Vidéo') + '</span><h3>' + esc(r.titre) + '</h3>' +
          (r.desc ? '<p>' + esc(r.desc) + '</p>' : '') + '</div></article>';
      }).join('') : '<p class="galerie-vide">Aucune vidéo publiée pour le moment. Ajoutez une adresse YouTube, Vimeo ou un fichier depuis l’administration.</p>';
    }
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

    var grid = document.querySelector('.eq-membres-grid');
    if (!grid) return;

    function paint(list) {
      var people = (list || []).filter(function (m) {
        if (!m || !m.nom || (m.statut && m.statut !== 'publié')) return false;
        var key = String(m.nom).trim().toLowerCase();
        return !{
          'directeur général': 1,
          'responsable administrative': 1,
          'chef de projet': 1,
          'chef approvisionnement': 1,
          'directeur des travaux': 1,
          'chef de chantier': 1,
          'ingénieur structure': 1,
          'ingénieur voirie & réseaux': 1,
          'responsable hsse / qhse': 1,
          'chargé hse terrain': 1,
          'inspecteur sécurité': 1,
          'responsable environnement': 1,
          'responsable qualité': 1
        }[key];
      });
      if (!people.length) return false;
      grid.innerHTML = people.map(function (m) {
        var photo = m.photo || m.photo_url;
        var letters = String(m.nom || '').trim().split(/\s+/).slice(0, 2).map(function (w) { return w.charAt(0); }).join('').toUpperCase();
        var photoHtml = photo
          ? '<img src="' + esc(fixUrl(photo)) + '" alt="' + esc(m.nom) + '" width="640" height="800" decoding="async" fetchpriority="high" loading="eager" onerror="this.style.display=\'none\'">'
          : '<span class="eq-membre-initials">' + esc(letters) + '</span>';
        return '<div class="eq-membre-card">' +
          '<div class="eq-membre-photo">' + photoHtml + '</div>' +
          '<div class="eq-membre-info">' +
          '<h3 class="eq-membre-nom">' + esc(m.nom) + '</h3>' +
          (m.poste ? '<p class="eq-membre-poste">' + esc(m.poste) + '</p>' : '') +
          (m.email ? '<p class="eq-membre-email"><i class="fas fa-envelope"></i> ' + esc(m.email) + '</p>' : '') +
          ((m.desc || m.description) ? '<p class="eq-membre-desc">' + esc(m.desc || m.description) + '</p>' : '') +
          '</div></div>';
      }).join('');
      grid.removeAttribute('aria-busy');
      window.dispatchEvent(new CustomEvent('dyg:equipe-updated'));
      return true;
    }

    var cached = [];
    try { cached = JSON.parse(localStorage.getItem('dyg_membres_' + equipe) || '[]'); } catch (_) { cached = []; }
    paint(cached);

    var membres = [];
    var client = window.DYG_SUPABASE_CLIENT;
    if (client) {
      try {
        var res = await client.from('membres_equipe').select('*').eq('equipe', equipe).order('position');
        if (!res.error && res.data) {
          membres = res.data.map(function (r) {
            return {
              nom: r.nom,
              poste: r.poste,
              email: r.email,
              photo: r.photo_url,
              desc: r.description || '',
              statut: r.statut
            };
          });
        }
      } catch (_) { membres = []; }
    }

    if (membres.length) {
      try { localStorage.setItem('dyg_membres_' + equipe, JSON.stringify(membres)); } catch (_) {}
      paint(membres);
      return;
    }
    if (paint(cached)) return;

    var published = [];
    try {
      var file = await fetch('data/equipe.json?v=1', { cache: 'force-cache' });
      if (file.ok) {
        var roster = await file.json();
        published = roster[equipe] || [];
      }
    } catch (_) { published = []; }
    if (!paint(published)) {
      grid.innerHTML = '<p class="eq-membres-vide">Aucun membre publié pour le moment.</p>';
      grid.removeAttribute('aria-busy');
    }
  }

  function applyGlobalSeo(items) {
    var seo = (items && items[0]) || null;
    if (!seo) return;
    var path = window.location.pathname.replace(/\\/g, '/');
    var isHome = /\/$|index\.html$/.test(path);
    if (isHome && seo.titre) document.title = seo.titre;
    if (isHome && seo.description) {
      var meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', seo.description);
    }
    document.querySelectorAll('[data-cms="telephone"]').forEach(function (el) {
      if (!seo.telephone) return;
      el.textContent = seo.telephone;
      if (el.tagName === 'A') el.href = 'tel:' + String(seo.telephone).replace(/\s/g, '');
    });
    document.querySelectorAll('[data-cms="email"]').forEach(function (el) {
      if (!seo.email) return;
      el.textContent = seo.email;
      if (el.tagName === 'A') el.href = 'mailto:' + seo.email;
    });
    document.querySelectorAll('[data-cms="adresse"]').forEach(function (el) {
      if (seo.adresse) el.textContent = seo.adresse;
    });
  }

  function applyPageSeo(pages) {
    if (!pages || !pages.length) return;
    var path = (window.location.pathname.replace(/\\/g, '/').split('/').pop() || 'index.html');
    if (!path || path === '') path = 'index.html';
    var page = pages.find(function (p) {
      var url = String(p.url || '').replace(/^\//, '');
      return url === path;
    });
    if (!page || !isPublished(page, ['brouillon', 'masqué', 'inactif'])) return;
    var autoTitle = (page.nom || '') + ' | DYG-BTP';
    if (page.titre && page.titre !== autoTitle) document.title = page.titre;
    if (page.description) {
      var meta = document.querySelector('meta[name="description"]');
      if (meta && page.description !== 'Page institutionnelle DYG-BTP') meta.setAttribute('content', page.description);
    }
  }

  var FEATURED_OFFRES = [
    { titre: 'Chef de Chantier', type: 'emploi', statut: 'actif', lieu: 'Lomé, Togo', dept: 'Travaux', contrat: 'CDI', ref: 'DYG-2026-01', desc: 'Supervision et coordination des travaux de construction et d’infrastructure.' },
    { titre: 'Ingénieur Topographe', type: 'emploi', statut: 'actif', lieu: 'Lomé, Togo', dept: 'Topographie', contrat: 'CDI', ref: 'DYG-2026-02', desc: 'Relevés topographiques, implantations de chantiers et calculs de volumes.' },
    { titre: 'Technicien en Génie Civil', type: 'emploi', statut: 'actif', lieu: 'Lomé, Togo', dept: 'Études', contrat: 'CDD', ref: 'DYG-2026-03', desc: 'Assistance aux études techniques, plans d’exécution et suivi de chantier.' }
  ];

  function renderHomeOffre(items) {
    var box = document.getElementById('home-offre');
    if (!box) return;
    var o = (items && items[0]) || FEATURED_OFFRES[0];
    var poste = o.titre || o.poste || 'Offre';
    var contrat = o.contrat || (o.type === 'stage' ? 'Stage' : 'Emploi');
    var dept = o.dept || '';
    var lieu = o.lieu || 'Lomé, Togo';
    var desc = o.desc || o.description || '';
    box.setAttribute('href', 'carriere.html#offres');
    box.innerHTML =
      '<p class="home-offre-kicker">Offre en cours</p>' +
      '<h3>' + esc(poste) + '</h3>' +
      '<p class="home-offre-meta">' + esc([contrat, dept, lieu].filter(Boolean).join(' · ')) + '</p>' +
      (desc ? '<p class="home-offre-desc">' + esc(desc) + '</p>' : '');
  }

  function applyOffres(items) {
    var now = Date.now();
    items = (items || localData('offres')).filter(function (o) {
      if (!isPublished(o, ['clôturé', 'inactif', 'brouillon'])) return false;
      if (!o.deadline) return true;
      var end = new Date(o.deadline).getTime();
      return !end || end >= now - 86400000;
    });
    if (!items.length) items = FEATURED_OFFRES.slice();
    renderHomeOffre(items);
    var grid = document.getElementById('offres-grid');
    if (!grid) return;
    var spont = grid.querySelector('.offre-spontanee');
    var spontHtml = spont ? spont.outerHTML : '';
    var typeClass = { CDI: 'cdi', CDD: 'cdd', emploi: 'cdi', stage: 'cdd', 'appel-offres': 'cdd' };
    var typeLabel = { emploi: 'Emploi', stage: 'Stage', 'appel-offres': "Appel d'offres", CDI: 'CDI', CDD: 'CDD' };
    var html = items.map(function (o) {
      var type = o.contrat || o.type || 'emploi';
      var badgeClass = typeClass[type] || 'cdi';
      var badge = typeLabel[type] || type;
      var dept = o.dept || '';
      var lieu = o.lieu || 'Lomé, Togo';
      var ref = o.ref || '';
      var poste = o.titre || o.poste || '';
      var img = o.img ? fixUrl(o.img) : '';
      var visual = img
        ? '<div class="offre-photo"><img src="' + esc(img) + '" alt=""></div><div class="offre-badges offre-badges-photo"><span class="offre-badge ' + badgeClass + '">' + esc(badge) + '</span></div>'
        : '<div class="offre-top"><div class="offre-icon"><i class="fas fa-briefcase"></i></div><div class="offre-badges"><span class="offre-badge ' + badgeClass + '">' + esc(badge) + '</span></div></div>';
      return '<div class="offre-card" data-poste="' + esc(poste) + '" data-dept="' + esc(dept) + '" data-type="' + esc(badge) + '" data-lieu="' + esc(lieu) + '" data-ref="' + esc(ref) + '" onclick="selectOffre(this)">' +
        visual +
        '<h3 class="offre-title">' + esc(poste) + '</h3>' +
        (dept ? '<p class="offre-dept"><i class="fas fa-tools"></i> ' + esc(dept) + '</p>' : '') +
        '<p class="offre-lieu"><i class="fas fa-map-marker-alt"></i> ' + esc(lieu) + '</p>' +
        '<p class="offre-desc">' + esc(o.desc || o.description || '') + '</p>' +
        '<div class="offre-footer"><span class="offre-ref">' + (ref ? 'Réf: ' + esc(ref) : '') + '</span>' +
        '<span class="offre-select-btn">Postuler <i class="fas fa-arrow-right"></i></span></div></div>';
    }).join('');
    var empty = '<p class="offres-vide">Aucune offre publiée pour le moment. Vous pouvez envoyer une candidature spontanée.</p>';
    grid.innerHTML = (html || empty) + spontHtml;

    var select = document.getElementById('cf-poste');
    if (select) {
      var chosen = select.value;
      var options = '<option value="">Sélectionner un poste ou une offre ci-dessus</option>';
      items.forEach(function (o) {
        var poste = o.titre || o.poste || '';
        var ref = o.ref ? ' (' + o.ref + ')' : '';
        options += '<option value="' + esc(poste) + '">' + esc(poste + ref) + '</option>';
      });
      options += '<option value="Candidature Spontanée">Candidature Spontanée</option><option value="Autre">Autre poste</option>';
      select.innerHTML = options;
      if (chosen) select.value = chosen;
    }
    window.dispatchEvent(new CustomEvent('dyg:offres-updated'));
  }

  window.addEventListener('storage', function (e) {
    if (e.key === 'dyg_temoignages') applyTestimonials();
    if (e.key === 'dyg_articles') applyArticles();
    if (e.key === 'dyg_partenaires') applyPartners();
    if (e.key === 'dyg_services') applyServices();
    if (e.key === 'dyg_realisations') applyRealisations();
    if (e.key === 'dyg_offres') applyOffres();
    if (e.key && e.key.indexOf('dyg_membres_') === 0) applyMembres();
  });

  async function init() {
    var temoignages = await fetchKind('temoignages');
    var articles = await fetchKind('articles');
    var partenaires = await fetchKind('partenaires');
    var services = await fetchKind('services');
    var realisations = await fetchKind('realisations');
    var offres = await fetchKind('offres');
    var pages = await fetchKind('pages');
    var seo = await fetchKind('seo');
    applyTestimonials(temoignages);
    applyArticles(articles);
    applyPartners(partenaires);
    applyServices(services);
    applyRealisations(realisations);
    applyOffres(offres);
    applyPageSeo(pages);
    applyGlobalSeo(seo);
    await applyMembres();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
