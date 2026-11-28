/**
 * DYG-BTP — Back-Office Admin
 * Tous les boutons connectés au site + Supabase
 */
/* 'use strict' retiré — incompatible avec la réassignation de variables globales */

// Cache mémoire des enregistrements affichés (alimenté par getData)
window._cache = window._cache || {};
window._currentPage = window._currentPage || 'dashboard';

// ============================================================
// DONNÉES SITE — contenu réel synchronisé
// ============================================================

const SITE_DATA = {
    pages: [
        { nom: 'Accueil',               url: '/index.html',                 statut: 'publié' },
        { nom: 'À propos',              url: '/apropos.html',               statut: 'publié' },
        { nom: 'Carrière',              url: '/carriere.html',              statut: 'publié' },
        { nom: 'Équipe Administration', url: '/equipe-administration.html', statut: 'publié' },
        { nom: 'Équipe Travaux',        url: '/equipe-travaux.html',        statut: 'publié' },
        { nom: 'Équipe QHSE',           url: '/equipe-qhse.html',           statut: 'publié' },
    ],
    services: [
        { nom: 'Construction de Bâtiments', icone: 'fa-building', desc: 'Nous réalisons des infrastructures modernes et durables, adaptées aux besoins des entreprises, des collectivités et des particuliers. Nos constructions allient esthétique, solidité et conformité aux exigences techniques et environnementales.' },
        { nom: 'Travaux Publics', icone: 'fa-road', desc: 'Nous participons activement au développement des infrastructures publiques en construisant des routes, des ponts, des réseaux d\'assainissement et d\'autres ouvrages essentiels pour l\'essor des territoires.' },
        { nom: 'Conception Architecturale', icone: 'fa-drafting-compass', desc: 'Notre équipe d\'experts conçoit des plans et des solutions architecturales sur mesure, intégrant à la fois fonctionnalité, design et innovation pour répondre aux attentes spécifiques de chaque client.' },
        { nom: 'Études et Réalisation', icone: 'fa-ruler-combined', desc: 'Nous assurons une prise en charge complète des projets, de la phase d\'étude jusqu\'à leur mise en œuvre effective. Nos ingénieurs veillent à optimiser chaque étape pour garantir des résultats performants et durables.' },
        { nom: 'Location d\'Engins', icone: 'fa-truck-moving', desc: 'Nous mettons à disposition des entreprises et professionnels du BTP un parc d\'engins modernes et performants — pelles, bulldozers, compacteurs, camions — pour assurer la réussite de leurs chantiers.' },
        { nom: 'Topographie', icone: 'fa-map-marked-alt', desc: 'Relevés topographiques de précision, implantations de chantiers, calculs de volumes et nivellements pour tous types de projets d\'infrastructure et d\'aménagement du territoire.' },
        { nom: 'Travaux d\'Assainissement', icone: 'fa-water', desc: 'Conception et réalisation de réseaux d\'assainissement, collecteurs d\'eaux pluviales et usées, fosses septiques et systèmes de drainage pour l\'amélioration du cadre de vie des populations.' },
        { nom: 'Hydraulique', icone: 'fa-tint', desc: 'Études et réalisation d\'ouvrages hydrauliques — aménagements de cours d\'eau, ouvrages de retenue, protection contre les inondations et gestion durable des ressources en eau.' },
    ],
    realisations: [
        { titre: 'Pont Autoroutier',        cat: 'Infrastructure', img: '/images/projet-pont.jfif', statut: 'publié' },
        { titre: 'Immeuble Commercial',     cat: 'Bâtiment',       img: '/images/projet-immeuble.jfif', statut: 'publié' },
        { titre: 'Résidence Hôtelière',     cat: 'Bâtiment',       img: '/images/hero-batiment.jfif', statut: 'publié' },
        { titre: 'Autoroute Urbaine',       cat: 'Route',          img: '/images/projet-autoroute.jfif', statut: 'publié' },
        { titre: 'Infrastructure Routière', cat: 'Route',          img: '/images/hero-route.jfif', statut: 'publié' },
        { titre: 'Ouvrage d\'Art',          cat: 'Infrastructure', img: '/images/hero-construction-pont.jfif', statut: 'publié' },
    ],
    temoignages: [
        { nom: 'Kofi Mensah',    role: 'Promoteur immobilier, Lomé',        note: 5, texte: 'DYG-BTP a réalisé notre immeuble commercial dans les délais et avec une qualité remarquable.',            statut: 'publié' },
        { nom: 'Afi Dossou',     role: 'Responsable Travaux, Mairie d\'Agoe', note: 5, texte: 'Un partenaire de confiance pour la réhabilitation d\'une route communale.',                              statut: 'publié' },
        { nom: 'Yao Koffi',      role: 'Directeur Technique, BTP Invest',   note: 5, texte: 'La prestation de DYG-BTP en topographie a été irréprochable. Précision, réactivité et sens du détail.', statut: 'publié' },
        { nom: 'Aïcha Ouédraogo', role: 'Chef de projet, ONG Eau & Vie',    note: 5, texte: 'Notre réseau d\'assainissement a été conçu avec un soin exceptionnel.',                                   statut: 'publié' },
    ],
    equipes: [
        { nom: 'Administration', desc: 'Gestion et suivi administratif des projets.', img: '/images/equipe-administration.jfif', page: '/equipe-administration.html' },
        { nom: 'Travaux',        desc: 'Expertise technique et rigueur opérationnelle.', img: '/images/equipe-travaux.jpeg',         page: '/equipe-travaux.html' },
        { nom: 'QHSE',           desc: 'Hygiène, Santé, Sécurité et Environnement.',   img: '/images/equipe-qhse.jpg',              page: '/equipe-qhse.html' },
    ],
    medias: [
        '/images/projet-pont.jfif',
        '/images/projet-immeuble.jfif',
        '/images/projet-autoroute.jfif',
        '/images/domaine-batiments.jfif',
        '/images/domaine-routes.jfif',
        '/images/domaine-topographie.jfif',
        '/images/hero-route.jfif',
        '/images/hero-batiment.jfif',
        '/images/hero-construction-pont.jfif',
        '/images/about-equipe.jpeg',
        '/images/about-chantier.jpeg',
        '/images/equipe-administration.jfif',
        '/images/equipe-travaux.jpeg',
        '/images/equipe-qhse.jpg',
    ]
};

// Témoignages par défaut — données de la page d'accueil (déclaré ici pour être disponible partout)
const TEMOIGNAGES_DEFAULT = [
    {
        nom: 'Kofi Mensah',
        role: 'Promoteur immobilier, Lomé',
        texte: '« DYG-BTP a réalisé notre immeuble commercial dans les délais et avec une qualité remarquable. Leur rigueur technique et leur professionnalisme nous ont pleinement satisfaits. Je les recommande sans hésitation pour tout projet de construction. »',
        note: 5, statut: 'publié', une: true,
        avatar: 'https://ui-avatars.com/api/?name=Kofi+Mensah&background=1a2855&color=fff&size=512&bold=true',
        date: '2024-01-10T08:00:00.000Z'
    },
    {
        nom: 'Afi Dossou',
        role: 'Responsable Travaux, Mairie d\'Agoe',
        texte: '« Nous avons fait appel à DYG-BTP pour la réhabilitation d\'une route communale. Leur équipe a su s\'adapter aux contraintes du terrain tout en livrant un ouvrage solide et bien fini. Un partenaire de confiance pour les collectivités. »',
        note: 5, statut: 'publié', une: true,
        avatar: 'https://ui-avatars.com/api/?name=Afi+Dossou&background=2c5f7f&color=fff&size=512&bold=true',
        date: '2024-02-14T08:00:00.000Z'
    },
    {
        nom: 'Yao Koffi',
        role: 'Directeur Technique, BTP Invest',
        texte: '« La prestation de DYG-BTP en topographie pour notre projet d\'aménagement a été irréprochable. Précision, réactivité et sens du détail — leur équipe maîtrise parfaitement son métier. Nous travaillons avec eux depuis trois ans. »',
        note: 5, statut: 'publié', une: true,
        avatar: 'https://ui-avatars.com/api/?name=Yao+Koffi&background=1a2855&color=fff&size=512&bold=true',
        date: '2024-03-05T08:00:00.000Z'
    },
    {
        nom: 'Aïcha Ouédraogo',
        role: 'Chef de projet, ONG Eau & Vie',
        texte: '« Grâce à DYG-BTP, notre réseau d\'assainissement a été conçu et réalisé avec un soin exceptionnel. Leur rigueur, leur transparence et leur respect des engagements font de cette entreprise un partenaire de confiance. »',
        note: 5, statut: 'publié', une: true,
        avatar: 'https://ui-avatars.com/api/?name=Aicha+Ouedraogo&background=2c5f7f&color=fff&size=512&bold=true',
        date: '2024-04-20T08:00:00.000Z'
    }
];

// ============================================================
// NAVIGATION
// ============================================================

function go(page) {
    if (!canOpen(page)) {
        showNotice('Votre rôle ne permet pas d’ouvrir cette section.', true);
        return;
    }
    document.querySelectorAll('.pg').forEach(p => p.classList.remove('on'));
    document.querySelectorAll('.ni').forEach(n => n.classList.remove('on'));
    if (window.innerWidth <= 768) document.querySelector('.sb')?.classList.remove('open');

    const target = document.getElementById('pg-' + page);
    if (target) target.classList.add('on');

    const btn = document.querySelector(`[onclick="go('${page}')"]`);
    if (btn) btn.classList.add('on');

    // Mémoriser la page courante (pour le rafraîchissement / la sync)
    window._currentPage = page;

    // Rendre la page selon son type
    renderPage(page);
    logAction('Navigation : ' + page);
}

function renderPage(page) {
    switch(page) {
        case 'dashboard':         renderDashboard();        break;
        case 'pages':             renderPages();            break;
        case 'devis':             renderDevis();             break;
        case 'realisations':      renderRealisations();     break;
        case 'services':          renderServices();         break;
        case 'temoignages':       renderTemoignages();      break;
        case 'equipes':           renderEquipes();          break;
        case 'mediatheque':       renderMediatheque();      break;
        case 'messages':          renderMessages();         break;
        case 'candidatures':      renderCandidatures();     break;
        case 'journal':           renderJournal();          break;
        case 'seo':               renderSEO();              break;
        case 'articles':          renderArticles();         break;
        case 'partenaires':       renderPartenaires();      break;
        case 'offres':            renderOffres();           break;
        case 'demandes-service':  renderDemandesService();  break;
        case 'comptes':           renderComptes();          break;
    }
}

const CMS_FIELDS = {
    realisations: [
        ['titre', 'Titre du projet', 'text', true], ['cat', 'Catégorie', 'text', true],
        ['img', 'Image (URL ou chemin)', 'text'], ['video', 'Vidéo (YouTube, Vimeo ou fichier)', 'text'], ['desc', 'Description', 'textarea'],
        ['statut', 'Statut', 'select:publié,brouillon']
    ],
    services: [
        ['nom', 'Nom du service', 'text', true], ['icone', 'Icône Font Awesome', 'text'],
        ['desc', 'Description', 'textarea', true], ['statut', 'Statut', 'select:actif,inactif']
    ],
    equipes: [
        ['nom', 'Nom de l’équipe', 'text', true], ['desc', 'Description', 'textarea'],
        ['img', 'Image (URL ou chemin)', 'text'], ['page', 'Lien de la page', 'text'],
        ['statut', 'Statut', 'select:publié,brouillon']
    ],
    pages: [
        ['nom', 'Nom de la page', 'text', true], ['url', 'URL relative', 'text', true],
        ['titre', 'Titre SEO', 'text'], ['description', 'Description SEO', 'textarea'],
        ['statut', 'Statut', 'select:publié,brouillon']
    ],
    medias: [['src', 'URL, chemin ou image ajoutée', 'text', true], ['alt', 'Texte alternatif', 'text']]
};

const CMS_DEFAULTS = {
    realisations: SITE_DATA.realisations,
    services: SITE_DATA.services.map(s => ({ ...s, statut: 'actif' })),
    equipes: SITE_DATA.equipes.map(e => ({ ...e, statut: 'publié' })),
    pages: SITE_DATA.pages.map(p => ({ ...p, titre: p.nom + ' | DYG-BTP', statut: 'publié' })),
    medias: SITE_DATA.medias.map(src => ({ src, alt: src.split('/').pop() })),
    temoignages: TEMOIGNAGES_DEFAULT,
    offres: [
        { titre: 'Chef de Chantier', type: 'emploi', statut: 'actif', lieu: 'Lomé, Togo', dept: 'Travaux', contrat: 'CDI', ref: 'DYG-2026-01', desc: 'Supervision et coordination des travaux de construction et d’infrastructure.' },
        { titre: 'Ingénieur Topographe', type: 'emploi', statut: 'actif', lieu: 'Lomé, Togo', dept: 'Topographie', contrat: 'CDI', ref: 'DYG-2026-02', desc: 'Relevés topographiques, implantations de chantiers et calculs de volumes.' },
        { titre: 'Technicien en Génie Civil', type: 'emploi', statut: 'actif', lieu: 'Lomé, Togo', dept: 'Études', contrat: 'CDD', ref: 'DYG-2026-03', desc: 'Assistance aux études techniques, plans d’exécution et suivi de chantier.' }
    ]
};

function localCMS(kind) {
    try {
        const raw = JSON.parse(localStorage.getItem('dyg_' + kind) || '[]');
        if (kind === 'seo' && raw && !Array.isArray(raw)) return [raw];
        return Array.isArray(raw) ? raw : [];
    } catch (_) { return []; }
}

async function persistCMS(kind, items) {
    localStorage.setItem('dyg_' + kind, JSON.stringify(items));
    const legacyKeys = { realisations: 'dyg_realisations', services: 'dyg_services', equipes: 'dyg_equipes', medias: 'dyg_medias', pages: 'dyg_pages' };
    if (legacyKeys[kind]) localStorage.setItem(legacyKeys[kind], JSON.stringify(items));
    const pending = JSON.parse(localStorage.getItem('dyg_pending_cms') || '{}');
    pending[kind] = items;
    localStorage.setItem('dyg_pending_cms', JSON.stringify(pending));
    if (window.DYG_DB?.isAuthenticated()) {
        try {
            await window.DYG_DB.replaceContent(kind, items);
            const queued = JSON.parse(localStorage.getItem('dyg_pending_cms') || '{}');
            delete queued[kind];
            localStorage.setItem('dyg_pending_cms', JSON.stringify(queued));
            showNotice('Modifications synchronisées avec Supabase.');
        } catch (error) {
            console.error('[Admin] Échec de synchronisation CMS :', error);
            showNotice('Enregistré localement, mais la synchronisation Supabase a échoué.', true);
        }
    } else {
        showNotice('Enregistré dans ce navigateur. Connectez-vous à Supabase pour publier sur le site.');
    }
}

async function flushPendingCMS() {
    if (!window.DYG_DB?.isAuthenticated()) return;
    const pending = JSON.parse(localStorage.getItem('dyg_pending_cms') || '{}');
    for (const [kind, items] of Object.entries(pending)) {
        try { await window.DYG_DB.replaceContent(kind, items); delete pending[kind]; }
        catch (error) { console.warn('[Admin] Synchronisation différée (' + kind + ') :', error.message); }
    }
    localStorage.setItem('dyg_pending_cms', JSON.stringify(pending));
}

async function hydrateCMS() {
    const localPages = localCMS('pages');
    if (localPages.length && localPages.every(p => !p.url || p.url === '/')) {
        localStorage.setItem('dyg_pages', JSON.stringify(CMS_DEFAULTS.pages));
        const pendingFix = JSON.parse(localStorage.getItem('dyg_pending_cms') || '{}');
        if (pendingFix.pages) {
            pendingFix.pages = CMS_DEFAULTS.pages;
            localStorage.setItem('dyg_pending_cms', JSON.stringify(pendingFix));
        }
    }
    const kinds = ['realisations', 'services', 'equipes', 'pages', 'medias', 'temoignages', 'articles', 'partenaires', 'offres', 'seo'];
    const pending = JSON.parse(localStorage.getItem('dyg_pending_cms') || '{}');
    for (const kind of kinds) {
        if (Object.prototype.hasOwnProperty.call(pending, kind)) {
            localStorage.setItem('dyg_' + kind, JSON.stringify(pending[kind]));
            continue;
        }
        let items = null;
        if (window.DYG_DB?.isReady()) {
            try { items = await window.DYG_DB.getContent(kind); }
            catch (error) { console.warn('[Admin] Contenu CMS indisponible (' + kind + ') :', error.message); }
        }
        const local = localCMS(kind);
        if (kind === 'pages' && items?.length && items.every(p => !p.url || p.url === '/')) {
            items = CMS_DEFAULTS.pages;
            if (window.DYG_DB?.isAuthenticated()) {
                try { await window.DYG_DB.replaceContent('pages', items); }
                catch (error) { console.warn('[Admin] Correction des URLs de pages :', error.message); }
            }
        }
        if (kind === 'equipes' && items?.length) {
            items = items.map((e, i) => ({ ...e, page: e.page && e.page !== '/' ? e.page : (CMS_DEFAULTS.equipes[i]?.page || e.page) }));
        }
        if (kind === 'services' && items?.length) {
            const full = Object.fromEntries((CMS_DEFAULTS.services || []).map(s => [s.nom, s.desc]));
            items = items.map(s => (full[s.nom] && String(s.desc || '').length < 90 ? { ...s, desc: full[s.nom] } : s));
        }
        if (items?.length) {
            localStorage.setItem('dyg_' + kind, JSON.stringify(items));
        } else {
            const seed = local.length ? local : CMS_DEFAULTS[kind];
            if (seed?.length && !local.length) localStorage.setItem('dyg_' + kind, JSON.stringify(seed));
            if (seed?.length && window.DYG_DB?.isAuthenticated()) {
                try { await window.DYG_DB.replaceContent(kind, seed); }
                catch (error) { console.warn('[Admin] Initialisation CMS ' + kind + ' :', error.message); }
            }
        }
    }
    const seo = localCMS('seo')[0];
    if (seo) localStorage.setItem('dyg_seo', JSON.stringify(seo));
}

function showNotice(message, isError = false) {
    let notice = document.getElementById('admin-notice');
    if (!notice) {
        notice = document.createElement('div');
        notice.id = 'admin-notice';
        notice.setAttribute('role', 'status');
        document.body.appendChild(notice);
    }
    notice.textContent = message;
    notice.className = isError ? 'error' : 'visible';
    clearTimeout(window._noticeTimer);
    window._noticeTimer = setTimeout(() => { notice.className = ''; }, 3600);
}

function openEntityModal(kind, index) {
    const fields = CMS_FIELDS[kind];
    if (!fields) return;
    const editing = Number.isInteger(index);
    const item = editing ? localCMS(kind)[index] || {} : {};
    document.getElementById('entity-kind').value = kind;
    document.getElementById('entity-index').value = editing ? index : -1;
    document.getElementById('entity-title').textContent = (editing ? 'Modifier : ' : 'Ajouter : ') + (kind === 'realisations' ? 'un projet' : kind === 'equipes' ? 'une équipe' : kind === 'pages' ? 'une page' : kind === 'medias' ? 'un média' : 'un service');
    document.getElementById('entity-fields').innerHTML = fields.map(([name, label, type, required]) => {
        const value = item[name] ?? (name === 'statut' ? (kind === 'services' ? 'actif' : 'publié') : '');
        const control = type.startsWith('select:')
            ? `<select id="entity-${name}" ${required ? 'required' : ''}>${type.slice(7).split(',').map(option => `<option value="${option}" ${value === option ? 'selected' : ''}>${option}</option>`).join('')}</select>`
            : type === 'textarea'
                ? `<textarea id="entity-${name}" rows="3" ${required ? 'required' : ''}>${esc(value)}</textarea>`
                : `<input id="entity-${name}" type="text" value="${esc(value)}" ${required ? 'required' : ''}>`;
        return `<div class="fg"><label for="entity-${name}">${esc(label)}${required ? ' *' : ''}</label>${control}</div>`;
    }).join('');
    document.getElementById('modal-entity').classList.add('on');
}

async function saveEntityModal() {
    const kind = document.getElementById('entity-kind').value;
    const index = Number(document.getElementById('entity-index').value);
    const item = {};
    const missing = CMS_FIELDS[kind].find(([name, , , required]) => required && !document.getElementById('entity-' + name).value.trim());
    if (missing) { showNotice(`Le champ « ${missing[1]} » est obligatoire.`, true); return; }
    CMS_FIELDS[kind].forEach(([name]) => { item[name] = document.getElementById('entity-' + name).value.trim(); });
    item.published = !['brouillon', 'masqué', 'inactif', 'clôturé'].includes(item.statut);
    const rows = localCMS(kind);
    if (index >= 0 && rows[index]) rows[index] = { ...rows[index], ...item };
    else rows.unshift(item);
    await persistCMS(kind, rows);
    closeModal();
    renderPage(window._currentPage);
}

async function deleteEntity(kind, index) {
    const rows = localCMS(kind);
    const item = rows[index];
    if (!item || !confirm(`Supprimer « ${item.titre || item.nom || item.src} » ?`)) return;
    rows.splice(index, 1);
    await persistCMS(kind, rows);
    renderPage(window._currentPage);
}

function toggleSidebar() {
    const sidebar = document.querySelector('.sb');
    if (!sidebar) return;
    const opening = !sidebar.classList.contains('open');
    sidebar.classList.toggle('open', opening);
    if (opening && window.innerWidth <= 768) sidebar.scrollTop = 0;
}

function setSessionIndicator(isAdmin) {
    const name = document.getElementById('session-name');
    const status = document.getElementById('session-status');
    if (name) name.textContent = isAdmin ? 'Administrateur' : 'Mode local';
    if (status) {
        status.innerHTML = `<span class="dot" style="background:${isAdmin ? '#22c55e' : '#f59e0b'}"></span> ${isAdmin ? 'Connecté à Supabase' : 'Non synchronisé'}`;
    }
}

// ============================================================
// DASHBOARD
// ============================================================

async function renderDashboard() {
    const devis = await getData('devis');
    const msgs  = await getData('messages');
    const cands = await getData('candidatures');
    const ds    = await getData('demandes_service');

    const devisAttente = devis.filter(d => d.statut === 'nouveau' || !d.statut).length;
    const msgNonLus    = msgs.filter(m => !m.lu).length;
    const candNouv     = cands.filter(c => c.statut === 'nouveau' || !c.statut).length;
    const dsNouv       = ds.filter(d => d.statut === 'nouveau' || !d.statut).length;

    setTxt('kn-d',  devisAttente);
    setTxt('kn-m',  msgNonLus);
    setTxt('kn-ds', dsNouv);
    setTxt('kn-c',  candNouv);

    setBadge('bdg-d',  devisAttente);
    setBadge('bdg-m',  msgNonLus);
    setBadge('bdg-c',  candNouv);
    setBadge('bdg-ds', dsNouv);

    // Articles
    const arts = localCMS('articles');
    const artPub = arts.filter(a => a.statut === 'publié').length;
    setTxt('kn-art', artPub);
    setBadge('bdg-art', artPub);

    // Partenaires
    const parts = localCMS('partenaires');
    setTxt('kn-part', parts.filter(p => p.statut === 'actif').length);

    // Témoignages — note moyenne
    const temos = localCMS('temoignages');
    const noteMoy = temos.length
        ? (temos.reduce((s, t) => s + (Number(t.note) || 0), 0) / temos.length).toFixed(1)
        : null;
    setTxt('kn-note', noteMoy ? noteMoy + ' / 5' : '—');

    // Réalisations
    setTxt('kn-real', localCMS('realisations').filter(r => r.statut !== 'brouillon').length);
    setBadge('bdg-services', localCMS('services').length);

    renderTableDevis('tb-d', devis.slice(0, 5));
    renderTableMessages('tb-m', msgs.slice(0, 5));

    const jd = document.getElementById('jd');
    if (jd) jd.textContent = new Date().toLocaleString('fr-FR');
}

function refresh() { renderDashboard(); }

// ============================================================
// PAGES STATIQUES
// ============================================================

function renderPages() {
    const grid = document.getElementById('pages-grid');
    if (!grid) return;
    const pages = localCMS('pages');
    setTxt('pages-summary', `${pages.length} page(s) gérée(s)`);
    grid.innerHTML = pages.map((p, i) => `
        <article class="page-card">
            <div class="page-card-top">
                <span class="page-card-icon"><i class="fas fa-file-alt"></i></span>
                <span class="st ${p.statut === 'brouillon' ? 'og' : 'gn'}">${esc(p.statut || 'publié')}</span>
            </div>
            <h2>${esc(p.nom || 'Page sans titre')}</h2>
            <code>${esc(p.url || '')}</code>
            <p>${esc(p.description || p.titre || 'Page institutionnelle DYG-BTP')}</p>
            <div class="page-card-actions">
                <a href="${esc(p.url || '#')}" target="_blank" rel="noopener" class="btn-ed"><i class="fas fa-eye"></i> Voir</a>
                <button class="btn-ed" onclick="openEntityModal('pages',${i})"><i class="fas fa-pen"></i> Modifier les infos</button>
            </div>
        </article>
    `).join('') || '<div class="es"><i class="fas fa-file-alt"></i><p>Aucune page configurée</p></div>';
}

// ============================================================
// RÉALISATIONS
// ============================================================

function renderRealisations() {
    const grid = document.getElementById('real-grid');
    if (!grid) return;
    const query = (document.getElementById('flt-real')?.value || '').toLowerCase();
    const rows = localCMS('realisations')
        .map((item, index) => ({ item, index }))
        .filter(({ item }) => `${item.titre} ${item.cat} ${item.desc}`.toLowerCase().includes(query));
    grid.innerHTML = rows.length ? rows.map(({ item: r, index: i }) => {
        const published = r.statut !== 'brouillon';
        return `<article class="content-card">
            <div class="content-card-media">${r.img ? `<img src="${esc(r.img)}" alt="${esc(r.titre)}" onerror="this.style.display='none'">` : '<i class="fas fa-hard-hat" style="font-size:2rem;color:#f0640a;position:absolute;inset:0;display:grid;place-items:center"></i>'}</div>
            <div class="content-card-body"><div class="card-meta"><span class="tg-ct">${esc(r.cat || 'Projet')}</span><span class="st ${published ? 'gn' : 'og'}">${published ? 'Publié' : 'Brouillon'}</span></div><h3>${esc(r.titre)}</h3><p>${esc(r.desc || '')}</p>
            <div class="content-card-actions"><button class="btn-ed" onclick="toggleEntityStatus('realisations',${i})"><i class="fas fa-eye${published ? '-slash' : ''}"></i> ${published ? 'Masquer' : 'Publier'}</button><button class="btn-ed" onclick="openEntityModal('realisations',${i})"><i class="fas fa-edit"></i> Modifier</button><button class="btn-dl" onclick="deleteEntity('realisations',${i})" aria-label="Supprimer"><i class="fas fa-trash"></i></button></div></div>
        </article>`;
    }).join('') : '<div class="es" style="grid-column:1/-1"><i class="fas fa-images"></i><p>Aucun projet trouvé</p></div>';
}

// ============================================================
// SERVICES
// ============================================================

function renderServices() {
    const grid = document.getElementById('services-grid');
    if (!grid) return;
    const query = (document.getElementById('flt-services')?.value || '').toLowerCase();
    const services = localCMS('services');
    const filtered = services.filter(s => `${s.nom} ${s.desc}`.toLowerCase().includes(query));
    const active = services.filter(s => s.statut !== 'inactif').length;
    setTxt('services-summary', `${services.length} services · ${active} actif(s) · ${services.length - active} inactif(s)`);
    setBadge('bdg-services', services.length);
    grid.innerHTML = filtered.map(s => {
        const i = services.indexOf(s);
        const isActive = s.statut !== 'inactif';
        return `<article class="service-admin-card">
            <div class="service-admin-visual"><span class="service-admin-icon"><i class="fas ${esc(s.icone || 'fa-hard-hat')}"></i></span><span class="st ${isActive ? 'gn' : 'gy'}">${isActive ? 'Publié' : 'Masqué'}</span></div>
            <div class="service-admin-body"><h2>${esc(s.nom)}</h2><p>${esc(s.desc || 'Aucune description renseignée.')}</p>
                <div class="service-admin-actions">
                    <button class="btn-ed" onclick="toggleServiceStatus(${i})"><i class="fas fa-eye${isActive ? '-slash' : ''}"></i> ${isActive ? 'Masquer' : 'Publier'}</button>
                    <button class="btn-ed" onclick="openEntityModal('services',${i})"><i class="fas fa-pen"></i> Modifier</button>
                    <button class="btn-dl" onclick="deleteEntity('services',${i})" aria-label="Supprimer"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        </article>`;
    }).join('') || '<div class="es"><i class="fas fa-cog"></i><p>Aucun service trouvé.</p></div>';
}

async function toggleEntityStatus(kind, index) {
    const rows = localCMS(kind);
    if (!rows[index]) return;
    rows[index].statut = rows[index].statut === 'brouillon' ? 'publié' : 'brouillon';
    rows[index].published = rows[index].statut === 'publié';
    await persistCMS(kind, rows);
    renderPage(window._currentPage);
    logAction(`${kind} "${rows[index].titre || rows[index].nom}" → ${rows[index].statut}`);
}

async function toggleServiceStatus(index) {
    const rows = localCMS('services');
    if (!rows[index]) return;
    rows[index].statut = rows[index].statut === 'inactif' ? 'actif' : 'inactif';
    rows[index].published = rows[index].statut === 'actif';
    await persistCMS('services', rows);
    renderServices();
    logAction(`Service "${rows[index].nom}" → ${rows[index].statut}`);
}

// ============================================================
// TÉMOIGNAGES
// ============================================================

function renderTemoignages_OLD_REPLACED() {
    // Remplacée par la version cards plus bas dans ce fichier
}

// ============================================================
// ÉQUIPES
// ============================================================

// ============================================================
// ÉQUIPES — VUE LISTE + VUE DÉTAIL + CRUD MEMBRES
// ============================================================

// --- Données localStorage ---
const EQUIPE_META = {
    administration: { label:'Administration', sub:'Direction, gestion de projets, administration & RH', page:'/equipe-administration', icon:'fas fa-users-cog' },
    travaux:        { label:'Travaux',         sub:'Conduite de travaux, ingénierie structure, voirie',   page:'/equipe-travaux',        icon:'fas fa-hard-hat' },
    qhse:           { label:'QHSE',            sub:'Qualité, Hygiène, Sécurité, Environnement',           page:'/equipe-qhse',           icon:'fas fa-shield-alt' }
};

let _equipeActive = null; // équipe actuellement ouverte

// --- Données localStorage ---
function getMembres(equipe) {
    const stored = localStorage.getItem('dyg_membres_' + equipe);
    if (!stored) return [];
    try { return JSON.parse(stored); } catch (_) { return []; }
}
function saveMembres(equipe, arr) {
    localStorage.setItem('dyg_membres_' + equipe, JSON.stringify(arr));
    window.dispatchEvent(new StorageEvent('storage', { key: 'dyg_membres_' + equipe }));
}

// --- Rendu vue liste (3 cards) ---
function renderEquipes() {
    ['administration','travaux','qhse'].forEach(eq => {
        const membres = getMembres(eq);
        const pub = membres.filter(m => !m.statut || m.statut === 'publié').length;
        const label = `${membres.length} membre${membres.length > 1 ? 's' : ''}`;
        const badgeEl   = document.getElementById('badge-equipe-' + eq);
        const countEl   = document.getElementById('count-' + eq);
        if (badgeEl) badgeEl.textContent = label;
        if (countEl) countEl.textContent = `${pub} publié${pub > 1 ? 's' : ''}`;
    });
}

// --- Ouvrir une équipe ---
function ouvrirEquipe(equipe) {
    _equipeActive = equipe;
    const meta = EQUIPE_META[equipe] || {};
    document.getElementById('equipes-vue-liste').style.display = 'none';
    document.getElementById('equipes-vue-detail').style.display = 'block';
    document.getElementById('detail-equipe-titre').innerHTML = `<i class="${meta.icon || 'fas fa-users'}"></i> Équipe ${meta.label || equipe}`;
    document.getElementById('detail-equipe-sub').textContent = meta.sub || '';
    const lienPage = document.getElementById('detail-voir-page');
    if (lienPage) lienPage.href = meta.page || '#';
    const btnAjouter = document.getElementById('detail-ajouter-btn');
    if (btnAjouter) btnAjouter.setAttribute('onclick', `openMembreModal('${equipe}')`);
    renderDetailMembres(equipe);
}

// --- Retour vue liste ---
function retourEquipes() {
    _equipeActive = null;
    document.getElementById('equipes-vue-detail').style.display = 'none';
    document.getElementById('equipes-vue-liste').style.display = 'block';
    renderEquipes();
}

// --- Rendu grille membres (vue détail) ---
function renderDetailMembres(equipe) {
    const grid = document.getElementById('detail-membres-grid');
    if (!grid) return;
    const membres = getMembres(equipe);
    const pubCount  = membres.filter(m => !m.statut || m.statut === 'publié').length;
    const maskCount = membres.filter(m => m.statut === 'masqué').length;
    setTxt('stat-total', membres.length);
    setTxt('stat-pub',   pubCount);
    setTxt('stat-mask',  maskCount);

    const cards = membres.map((m, i) => {
        const pub    = !m.statut || m.statut === 'publié';
        const initls = (m.nom||'?').split(' ').map(w=>w[0]).join('').substring(0,2).toUpperCase();

        // Description tronquée à 90 caractères + bouton "Voir plus"
        const desc     = m.desc || '';
        const maxChars = 90;
        const descHtml = desc.length > maxChars
            ? `<div class="mb-card-desc">
                 <span class="mb-desc-short">${esc(desc.substring(0, maxChars))}…</span>
                 <span class="mb-desc-full" style="display:none">${esc(desc)}</span>
                 <button class="mb-desc-toggle" onclick="toggleDesc(this)" style="background:none;border:none;color:#2c5f7f;font-size:.74rem;font-weight:600;cursor:pointer;padding:0;margin-top:.25rem;display:block">
                   <i class="fas fa-chevron-down"></i> Voir plus
                 </button>
               </div>`
            : (desc ? `<div class="mb-card-desc">${esc(desc)}</div>` : '');

        return `
        <div class="mb-card${pub?'':' mb-masked'}">
            <!-- Photo cadrée et centrée -->
            <div class="mb-card-photo">
                ${m.photo
                    ? `<img src="${esc(_fixUrl(m.photo))}" alt="${esc(m.nom)}"
                          style="width:100%;height:100%;object-fit:cover;object-position:center top;display:block"
                          onerror="this.style.display='none';document.getElementById('mb-init-${i}-${equipe}').style.display='flex'">`
                    : ''}
                <div id="mb-init-${i}-${equipe}" class="mb-initials" style="display:${m.photo?'none':'flex'}">${initls}</div>
                ${!pub ? '<span class="mb-badge-masked">Masqué</span>' : ''}
            </div>
            <!-- Infos -->
            <div class="mb-card-body">
                <div class="mb-card-nom">${esc(m.nom)}</div>
                <div class="mb-card-poste">${esc(m.poste||'—')}</div>
                ${m.dept  ? `<div class="mb-card-dept">${esc(m.dept)}</div>` : ''}
                ${m.email ? `<div class="mb-card-email"><i class="fas fa-envelope" style="margin-right:.3rem;font-size:.7rem"></i>${esc(m.email)}</div>` : ''}
                ${descHtml}
            </div>
            <!-- Actions -->
            <div class="mb-card-actions">
                <button class="btn-ed" onclick="openMembreModal('${equipe}',${i})" style="flex:1;justify-content:center;font-size:.78rem"><i class="fas fa-edit"></i> Modifier</button>
                <button class="btn-ed" onclick="toggleMembreStatut('${equipe}',${i})" style="flex:1;justify-content:center;font-size:.78rem;background:${pub?'#dcfce7':'#fff3cd'};color:${pub?'#166534':'#92400e'}">
                    <i class="fas fa-${pub?'eye-slash':'eye'}"></i> ${pub?'Masquer':'Publier'}
                </button>
                <button class="btn-dl" onclick="deleteMembre('${equipe}',${i})" style="padding:.35rem .65rem" title="Supprimer"><i class="fas fa-trash"></i></button>
            </div>
        </div>`;
    }).join('');

    grid.innerHTML = cards + `
        <div class="mb-card-add" onclick="openMembreModal('${equipe}')">
            <i class="fas fa-user-plus"></i>
            <span>Ajouter un membre</span>
        </div>`;
}

// Toggle description courte/longue
function toggleDesc(btn) {
    const card  = btn.closest('.mb-card-desc');
    const short = card.querySelector('.mb-desc-short');
    const full  = card.querySelector('.mb-desc-full');
    const isOpen = full.style.display !== 'none';
    full.style.display  = isOpen ? 'none' : 'block';
    short.style.display = isOpen ? 'inline' : 'none';
    btn.innerHTML = isOpen
        ? '<i class="fas fa-chevron-down"></i> Voir plus'
        : '<i class="fas fa-chevron-up"></i> Voir moins';
}

// --- Modal ajouter/modifier membre ---
function openMembreModal(equipe, idx) {
    if (!equipe && _equipeActive) equipe = _equipeActive;
    document.getElementById('membre-equipe').value    = equipe;
    document.getElementById('membre-edit-idx').value  = idx !== undefined ? idx : -1;
    const meta = EQUIPE_META[equipe] || {};
    document.getElementById('membre-modal-ttl').innerHTML = idx !== undefined
        ? `<i class="fas fa-edit" style="color:#1a2855"></i> Modifier le membre — ${meta.label||equipe}`
        : `<i class="fas fa-user-plus" style="color:#1a2855"></i> Ajouter un membre — ${meta.label||equipe}`;

    // Réinitialiser aperçu photo
    const preview  = document.getElementById('membre-photo-preview');
    const initials = document.getElementById('membre-photo-initials');
    const photoUrlEl = document.getElementById('membre-photo');
    const photoB64El = document.getElementById('membre-photo-b64');
    const fileInput  = document.getElementById('membre-photo-file');
    if (preview)  { preview.src = ''; preview.style.display = 'none'; }
    if (initials) { initials.textContent = '?'; initials.style.display = 'flex'; }
    if (photoUrlEl) photoUrlEl.value = '';
    if (photoB64El) photoB64El.value = '';
    if (fileInput)  fileInput.value = '';

    if (idx !== undefined) {
        const m = getMembres(equipe)[idx];
        if (m) {
            document.getElementById('membre-nom').value    = m.nom    || '';
            document.getElementById('membre-poste').value  = m.poste  || '';
            document.getElementById('membre-dept').value   = m.dept   || '';
            document.getElementById('membre-email').value  = m.email  || '';
            document.getElementById('membre-desc').value   = m.desc   || '';
            document.getElementById('membre-statut').value = m.statut || 'publié';
            if (photoUrlEl) photoUrlEl.value = '';
            // Afficher la photo existante
            if (m.photo && preview) {
                preview.src = m.photo;
                preview.style.display = 'block';
                if (initials) initials.style.display = 'none';
                // Si c'est une URL (pas base64), la mettre dans le champ URL
                if (m.photo.startsWith('http') || m.photo.startsWith('/')) {
                    if (photoUrlEl) photoUrlEl.value = m.photo;
                } else {
                    // C'est du base64 → le mettre dans le champ caché
                    if (photoB64El) photoB64El.value = m.photo;
                }
            }
            // Initiales depuis le nom
            if (initials && (!m.photo || preview.style.display === 'none')) {
                initials.textContent = (m.nom||'?').split(' ').map(w=>w[0]).join('').substring(0,2).toUpperCase();
            }
        }
    } else {
        ['membre-nom','membre-poste','membre-dept','membre-email','membre-desc'].forEach(id => {
            const el = document.getElementById(id); if (el) el.value = '';
        });
        document.getElementById('membre-statut').value = 'publié';
    }
    document.getElementById('modal-membre').classList.add('on');
}

// Corrige les URLs Supabase pour forcer qualité maximale
function _fixUrl(url) {
    if (!url || typeof url !== 'string') return url;
    if (url.startsWith('data:') || url.startsWith('http://localhost') || url.startsWith('/')) return url;
    if (url.includes('.supabase.co/storage/')) return url.split('?')[0];
    return url;
}

// ============================================================
// UPLOAD UTILITAIRES — partagé par toutes les sections
// ============================================================

/**
 * Redimensionne une image base64 pour optimiser qualité/taille.
 * - Augmente la résolution si l'image est trop petite (upscale jusqu'à 800px)
 * - Réduit si trop grande (max 1200px) pour éviter le flou par compression
 * @param {string} base64 - Data URL base64
 * @param {number} targetW - Largeur cible en px (défaut 800)
 * @param {number} targetH - Hauteur cible en px (défaut 1000)
 * @returns {Promise<string>} Data URL optimisée
 */
function optimiserImage(base64, targetW, targetH) {
    targetW = targetW || 800;
    targetH = targetH || 1000;
    return new Promise(function(resolve) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement('canvas');
            // Calculer les dimensions en gardant le ratio
            let w = img.naturalWidth;
            let h = img.naturalHeight;
            const ratio = w / h;

            // Si l'image est petite → on garde sa taille native (pas d'upscale qui flou)
            // Si elle est grande → on réduit
            if (w > targetW) {
                w = targetW;
                h = Math.round(w / ratio);
            }
            if (h > targetH) {
                h = targetH;
                w = Math.round(h * ratio);
            }

            canvas.width  = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');

            // Désactiver le lissage pour garder la netteté
            ctx.imageSmoothingEnabled  = true;
            ctx.imageSmoothingQuality  = 'high';

            ctx.drawImage(img, 0, 0, w, h);

            // Qualité 0.95 pour JPEG/WebP (très haute qualité)
            const mimeType = base64.startsWith('data:image/png') ? 'image/png' : 'image/jpeg';
            const qualite  = mimeType === 'image/png' ? 1 : 0.98;
            resolve(canvas.toDataURL(mimeType, qualite));
        };
        img.onerror = function() { resolve(base64); }; // fallback si erreur
        img.src = base64;
    });
}

/**
 * Prévisualise un fichier image uploadé.
 */
function previewUpload(input, b64TargetId, previewId, placeholderOrIconId, isWide) {
    if (!input.files || !input.files[0]) return;
    const file = input.files[0];
    if (file.size > 10 * 1024 * 1024) {
        alert('Image trop lourde (max 10 Mo).');
        input.value = '';
        return;
    }
    const reader = new FileReader();
    reader.onload = async function(e) {
        // Optimiser l'image avant stockage
        const optimised = file.size > 2500000
            ? await optimiserImage(e.target.result, 2200, 2200)
            : e.target.result;

        const preview = document.getElementById(previewId);
        const ph      = document.getElementById(placeholderOrIconId);
        const b64El   = document.getElementById(b64TargetId);
        if (preview) { preview.src = optimised; preview.style.display = 'block'; }
        if (ph)      { ph.style.display = 'none'; }
        if (b64El)   { b64El.value = optimised; }
        const urlEl = document.querySelector(`[oninput*="${previewId}"]`);
        if (urlEl && urlEl.tagName === 'INPUT') urlEl.value = '';
    };
    reader.readAsDataURL(file);
}

/**
 * Prévisualise une URL collée dans un champ texte.
 */
function applyUrlPreview(url, previewId, placeholderOrIconId, isWide) {
    const preview = document.getElementById(previewId);
    const ph      = document.getElementById(placeholderOrIconId);
    if (!url || !url.trim()) {
        if (preview) { preview.style.display = 'none'; }
        if (ph)      { ph.style.display = isWide ? 'flex' : 'inline-block'; }
        return;
    }
    if (preview) {
        preview.src = url.trim();
        preview.style.display = 'block';
        preview.onerror = () => { preview.style.display = 'none'; if (ph) ph.style.display = isWide ? 'flex' : 'inline-block'; };
    }
    if (ph) ph.style.display = 'none';
}

// Aperçu photo lors d'un upload fichier
function previewMembrePhoto(input) {
    if (!input.files || !input.files[0]) return;
    const file = input.files[0];
    if (file.size > 10 * 1024 * 1024) {
        alert('La photo est trop lourde (max 10 Mo). Veuillez choisir une image plus petite.');
        input.value = '';
        return;
    }
    const reader = new FileReader();
    reader.onload = async function(e) {
        // Optimiser pour netteté : max 600×800px, qualité 95%
        const optimised = file.size > 2500000
            ? await optimiserImage(e.target.result, 2200, 2800)
            : e.target.result;
        const preview  = document.getElementById('membre-photo-preview');
        const initials = document.getElementById('membre-photo-initials');
        const b64El    = document.getElementById('membre-photo-b64');
        if (preview)  { preview.src = optimised; preview.style.display = 'block'; }
        if (initials) { initials.style.display = 'none'; }
        if (b64El)    { b64El.value = optimised; }
        const urlEl = document.getElementById('membre-photo');
        if (urlEl) urlEl.value = '';
    };
    reader.readAsDataURL(file);
}

// Aperçu quand on colle une URL
function applyMembrePhotoUrl(url) {
    const preview  = document.getElementById('membre-photo-preview');
    const initials = document.getElementById('membre-photo-initials');
    const b64El    = document.getElementById('membre-photo-b64');
    if (!url.trim()) {
        if (preview)  { preview.style.display = 'none'; }
        if (initials) { initials.style.display = 'flex'; }
        return;
    }
    if (preview) {
        preview.src = url.trim();
        preview.style.display = 'block';
        preview.onerror = function() { this.style.display = 'none'; if (initials) initials.style.display = 'flex'; };
    }
    if (initials) { initials.style.display = 'none'; }
    if (b64El) b64El.value = ''; // priorité URL
}

// Mettre à jour les initiales dans l'aperçu avatar
function updateMembreInitials(nom) {
    const initials = document.getElementById('membre-photo-initials');
    const preview  = document.getElementById('membre-photo-preview');
    if (!initials) return;
    if (preview && preview.style.display === 'block') return; // photo déjà choisie
    initials.textContent = (nom || '?').split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase() || '?';
}

async function saveMembre() {
    const equipe = document.getElementById('membre-equipe').value;
    const nom    = document.getElementById('membre-nom').value.trim();
    const poste  = document.getElementById('membre-poste').value.trim();
    if (!nom || !poste) { alert('Le nom et le poste sont obligatoires.'); return; }

    // Photo : priorité base64 > URL > avatar auto
    const b64El    = document.getElementById('membre-photo-b64');
    const urlEl    = document.getElementById('membre-photo');
    let photoVal   = (urlEl && urlEl.value.trim()) ? urlEl.value.trim() : '';
    const b64Val   = (b64El && b64El.value) ? b64El.value : '';

    // Si photo en base64 ET Supabase disponible → uploader dans le bucket
    if (b64Val && window.DYG_DB && window.DYG_DB.isAuthenticated()) {
        try {
            const slugNom  = nom.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
            const path     = `membres/${equipe}/${slugNom}-${Date.now()}`;
            photoVal = await window.DYG_DB.uploadImage(b64Val, path);
            console.log('[DYG-BTP] Photo uploadée :', photoVal);
        } catch(e) {
            console.warn('[DYG-BTP] Fallback base64 (upload Supabase échoué) :', e.message);
            photoVal = b64Val; // fallback : garder le base64 en localStorage
        }
    } else if (b64Val) {
        // Pas de Supabase → stocker le base64 directement
        photoVal = b64Val;
    }

    if (!photoVal) {
        photoVal = `https://ui-avatars.com/api/?name=${encodeURIComponent(nom)}&background=1a2855&color=fff&size=200`;
    }

    const obj = {
        nom, poste, equipe,
        dept:   document.getElementById('membre-dept').value.trim(),
        email:  document.getElementById('membre-email').value.trim(),
        desc:   document.getElementById('membre-desc').value.trim(),
        photo:  photoVal,
        statut: document.getElementById('membre-statut').value
    };

    const idx = Number(document.getElementById('membre-edit-idx').value);
    const arr = getMembres(equipe);

    // Sauvegarder dans Supabase si disponible
    if (window.DYG_DB && window.DYG_DB.isAuthenticated()) {
        try {
            const existing = arr[idx];
            const dbObj = { ...obj, id: existing?.id };
            await window.DYG_DB.saveMembre(dbObj);
        } catch(e) {
            console.warn('[DYG-BTP] Supabase saveMembre échoué, fallback localStorage :', e.message);
        }
    }

    // Toujours sauvegarder en localStorage (source de vérité locale)
    if (idx >= 0) { arr[idx] = { ...arr[idx], ...obj }; }
    else { arr.push(obj); }

    saveMembres(equipe, arr);
    closeModal();
    renderDetailMembres(equipe);
    renderEquipes();
    logAction(idx >= 0 ? `Membre modifié : ${nom} (${equipe})` : `Membre ajouté : ${nom} (${equipe})`);
}

function toggleMembreStatut(equipe, idx) {
    const arr = getMembres(equipe);
    if (!arr[idx]) return;
    const pub = !arr[idx].statut || arr[idx].statut === 'publié';
    arr[idx].statut = pub ? 'masqué' : 'publié';
    saveMembres(equipe, arr);
    renderDetailMembres(equipe);
    renderEquipes();
    logAction(`Membre "${arr[idx].nom}" → ${arr[idx].statut}`);
}

function deleteMembre(equipe, idx) {
    const arr = getMembres(equipe);
    const nom = arr[idx]?.nom || '';
    if (!confirm(`Supprimer "${nom}" de l'équipe ${equipe} ?`)) return;
    arr.splice(idx, 1);
    saveMembres(equipe, arr);
    renderDetailMembres(equipe);
    renderEquipes();
    logAction(`Membre supprimé : ${nom} (${equipe})`);
}
// ============================================================
// MÉDIATHÈQUE
// ============================================================

function renderMediatheque() {
    const grid = document.getElementById('media-grid');
    if (!grid) return;
    const query = (document.getElementById('flt-media')?.value || '').toLowerCase();
    const allMedia = localCMS('medias');
    const media = allMedia.filter(m => `${m.src} ${m.alt}`.toLowerCase().includes(query));
    grid.innerHTML = media.map(m => `
        <div class="mi media-card" onclick="previewMedia('${esc(m.src)}')">
            <img src="${esc(m.src)}" alt="${esc(m.alt || '')}" onerror="this.parentElement.style.display='none'">
            <span>${esc(m.alt || m.src.split('/').pop())}</span>
            <button class="btn-dl" onclick="event.stopPropagation();deleteEntity('medias',${allMedia.indexOf(m)})" aria-label="Supprimer le média"><i class="fas fa-trash"></i></button>
        </div>
    `).join('') || '<div class="es" style="grid-column:1/-1">Aucun média ne correspond à cette recherche.</div>';
}

function previewMedia(src) {
    window.open(src, '_blank', 'noopener');
}

function uploadMedia() {
    document.getElementById('media-file')?.click();
}

function handleMediaUpload(input) {
    const file = input.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { showNotice('Sélectionnez un fichier image.', true); input.value = ''; return; }
    if (file.size > 900 * 1024) { showNotice('Image trop volumineuse. Limite : 900 Ko.', true); input.value = ''; return; }
    const reader = new FileReader();
    reader.onload = async () => {
        const rows = localCMS('medias');
        rows.unshift({ src: reader.result, alt: file.name, name: file.name });
        await persistCMS('medias', rows);
        renderMediatheque();
        input.value = '';
    };
    reader.onerror = () => showNotice('Impossible de lire ce fichier.', true);
    reader.readAsDataURL(file);
}

// ============================================================
// DEVIS
// ============================================================

async function renderDevis(items) {
    if (!items) items = await getData('devis');
    const tbody = document.getElementById('tb-d2');
    if (!tbody) return;
    renderTableDevis('tb-d2', items, true);
}

function renderTableDevis(tbodyId, items, full) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;

    if (!items || items.length === 0) {
        tbody.innerHTML = `<tr><td colspan="${full ? 9 : 7}" class="es"><i class="fas fa-inbox"></i><p>Aucune demande pour le moment</p><small>Les soumissions du formulaire apparaîtront ici</small></td></tr>`;
        return;
    }

    tbody.innerHTML = items.map((d, i) => `
        <tr>
            <td><strong style="color:#2c5f7f">DV-${String(i+1).padStart(3,'0')}</strong></td>
            <td>${esc(d.prenom||'')} ${esc(d.nom||'')}${sourceTag(d)}</td>
            <td><div>${esc(d.email||'')}</div><small style="color:#888">${esc(d.telephone||d.tel||'')}</small></td>
            ${full ? `<td>${esc(d.telephone||d.tel||'-')}</td>` : ''}
            <td>${esc(d.prestation||'-')}</td>
            ${full ? `<td>${esc(d.domaine||'-')}</td>` : ''}
            <td><small>${fmtDate(d.created_at||d.date)}</small></td>
            <td>
                <select onchange="changeStatut('devis','${d.id||d.created_at}',this.value)" style="font-size:.73rem;padding:.2rem .4rem;border:1px solid #e0e5ec;border-radius:4px">
                    <option value="nouveau"  ${(d.statut==='nouveau')?'selected':''}>Nouveau</option>
                    <option value="en-cours" ${(d.statut==='en-cours')?'selected':''}>En cours</option>
                    <option value="traite"   ${(d.statut==='traite')?'selected':''}>Traité</option>
                    <option value="archive"  ${(d.statut==='archive')?'selected':''}>Archivé</option>
                </select>
            </td>
            <td>
                <button class="btn-ed" onclick="showDetail('devis',${i})"><i class="fas fa-eye"></i> Voir</button>
                <button class="btn-dl" onclick="deleteRecord('devis',${i})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

// ============================================================
// MESSAGES
// ============================================================

async function renderMessages() {
    const items = await getData('messages');
    const tbody = document.getElementById('tb-msg');
    if (!tbody) return;

    if (!items || items.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="es"><i class="fas fa-envelope-open"></i><p>Aucun message</p></td></tr>`;
        return;
    }

    tbody.innerHTML = items.map((m, i) => `
        <tr>
            <td>${esc(m.prenom||'')} ${esc(m.nom||'')}${sourceTag(m)}</td>
            <td>${esc(m.email||'-')}</td>
            <td style="max-width:280px;white-space:pre-wrap">${esc((m.message||'').substring(0,180))}</td>
            <td><small>${fmtDate(m.created_at||m.date)}</small></td>
            <td><span class="st ${m.lu?'gn':'og'}">${m.lu?'Lu':'Non lu'}</span></td>
            <td>
                <button class="btn-ed" onclick="showDetail('messages',${i})" aria-label="Lire le message"><i class="fas fa-eye"></i></button>
                <button class="btn-ed" onclick="markRead('messages',${i})"><i class="fas fa-check"></i></button>
                <button class="btn-dl" onclick="deleteRecord('messages',${i})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function renderTableMessages(tbodyId, items) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;
    if (!items || items.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="es"><i class="fas fa-envelope-open"></i><p>Aucun message</p></td></tr>`;
        return;
    }
    tbody.innerHTML = items.map((m, i) => `
        <tr>
            <td>${esc(m.prenom||'')} ${esc(m.nom||'')}${sourceTag(m)}</td>
            <td>${esc(m.email||'-')}</td>
            <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc((m.message||'').substring(0,50))}...</td>
            <td><small>${fmtDate(m.created_at||m.date)}</small></td>
            <td><span class="st ${m.lu?'gn':'og'}">${m.lu?'Lu':'Non lu'}</span></td>
            <td><button class="btn-ed" onclick="markRead('messages',${i})"><i class="fas fa-check"></i></button></td>
        </tr>
    `).join('');
}

// ============================================================
// CANDIDATURES
// ============================================================

async function renderCandidatures() {
    const items = await getData('candidatures');
    const tbody = document.getElementById('tb-cand');
    if (!tbody) return;

    if (!items || items.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="es"><i class="fas fa-user-graduate"></i><p>Aucune candidature</p></td></tr>`;
        return;
    }

    tbody.innerHTML = items.map((c, i) => `
        <tr>
            <td>${esc(c.prenom||'')} ${esc(c.nom||'')}${sourceTag(c)}</td>
            <td>${esc(c.email||'-')}</td>
            <td><strong>${esc(c.poste||'-')}</strong></td>
            <td><small>${fmtDate(c.created_at||c.date)}</small></td>
            <td>
                <select onchange="changeStatut('candidatures','${c.id||c.created_at}',this.value)" style="font-size:.73rem;padding:.2rem .4rem;border:1px solid #e0e5ec;border-radius:4px">
                    <option value="nouveau"  ${(c.statut==='nouveau')?'selected':''}>Nouveau</option>
                    <option value="en-cours" ${(c.statut==='en-cours')?'selected':''}>En cours</option>
                    <option value="retenu"   ${(c.statut==='retenu')?'selected':''}>Retenu</option>
                    <option value="refuse"   ${(c.statut==='refuse')?'selected':''}>Refusé</option>
                </select>
            </td>
            <td>
                <button class="btn-ed" onclick="showDetail('candidatures',${i})"><i class="fas fa-eye"></i></button>
                <button class="btn-dl" onclick="deleteRecord('candidatures',${i})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

// ============================================================
// JOURNAL
// ============================================================

async function renderJournal() {
    const tbody = document.getElementById('tb-j');
    if (!tbody) return;
    const logs = await getData('logs');
    if (!logs.length) {
        tbody.innerHTML = `<tr><td colspan="3" class="es"><p>Aucune action enregistrée</p></td></tr>`;
        return;
    }
    tbody.innerHTML = logs.map(l => `
        <tr>
            <td><small>${fmtDate(l.created_at||l.date)}</small></td>
            <td>${esc(l.action)}</td>
            <td>${esc(l.user||l.utilisateur||'Admin')}</td>
        </tr>
    `).join('');
}

// ============================================================
// SEO
// ============================================================

function renderSEO() {
    let settings = {};
    try {
        const raw = JSON.parse(localStorage.getItem('dyg_seo') || '{}');
        settings = Array.isArray(raw) ? (raw[0] || {}) : (raw || {});
    } catch (_) {}
    Object.entries(settings).forEach(([name, value]) => {
        const input = document.querySelector(`[name="${name === 'email' ? 'email_seo' : name}"]`);
        if (input && value) input.value = value;
    });
}

function saveSEO() {
    const settings = {
        titre: document.querySelector('[name=titre]')?.value,
        description: document.querySelector('[name=description]')?.value,
        url: document.querySelector('[name=url]')?.value,
        telephone: document.querySelector('[name=telephone]')?.value,
        email: document.querySelector('[name=email_seo]')?.value,
        adresse: document.querySelector('[name=adresse]')?.value,
    };
    localStorage.setItem('dyg_seo', JSON.stringify(settings));
    persistCMS('seo', [{ ...settings, published: true }]);
    logAction('SEO mis à jour');
    showNotice('Paramètres enregistrés.');
}

// ============================================================
// ACTIONS CRUD
// ============================================================

async function changeStatut(table, id, statut) {
    // Mise à jour du cache affiché (Supabase ou local)
    const arr = window._cache[table] || JSON.parse(localStorage.getItem(`dyg_${table}`) || '[]');
    const row = arr.find(r => String(r.id) === String(id) || r.created_at === id);
    const previous = row?.statut;
    if (row) row.statut = statut;
    window._cache[table] = arr;

    if (window.DYG_DB?.isAuthenticated() && row && row.id) {
        if (!await window.DYG_DB.updateStatutDB(table, row.id, statut)) {
            row.statut = previous;
            renderPage(window._currentPage);
            showNotice('Le statut n’a pas pu être enregistré dans Supabase.', true);
            return;
        }
    } else {
        localStorage.setItem(`dyg_${table}`, JSON.stringify(arr));
    }
    renderDashboard();
    logAction(`Statut ${table} → ${statut}`);
}

async function markRead(table, idx) {
    const item = cacheItem(table, idx);
    const wasRead = item?.lu;
    if (item) item.lu = true;

    if (window.DYG_DB?.isAuthenticated() && item && item.id) {
        if (!await window.DYG_DB.markReadDB(table, item.id)) {
            item.lu = wasRead;
            showNotice('Le message n’a pas pu être marqué comme lu.', true);
            renderMessages();
            return;
        }
    } else {
        const arr = JSON.parse(localStorage.getItem(`dyg_${table}`) || '[]');
        if (arr[idx]) { arr[idx].lu = true; localStorage.setItem(`dyg_${table}`, JSON.stringify(arr)); }
    }
    renderMessages();
    renderDashboard();
}

async function deleteRecord(table, idx) {
    if (!confirm('Supprimer cet enregistrement ?')) return;
    const item = cacheItem(table, idx);

    if (window.DYG_DB?.isAuthenticated() && item && item.id) {
        const deleted = await window.DYG_DB.deleteRow(table, item.id);
        if (!deleted) {
            showNotice('La suppression Supabase a échoué. La demande est conservée.', true);
            return;
        }
    }
    // Supprimer par identifiant, car l’index affiché peut provenir d’une liste filtrée.
    if (window._cache[table] && window._cache[table][idx]) window._cache[table].splice(idx, 1);
    const arr = JSON.parse(localStorage.getItem(`dyg_${table}`) || '[]');
    const localIndex = arr.findIndex(row => item && (
        (item.id && String(row.id) === String(item.id)) ||
        (!item.id && item._local_id && row._local_id === item._local_id) ||
        (!item.id && !item._local_id && (item.created_at || item.date) &&
            (row.created_at || row.date) === (item.created_at || item.date))
    ));
    if (localIndex >= 0) {
        arr.splice(localIndex, 1);
        localStorage.setItem(`dyg_${table}`, JSON.stringify(arr));
    }

    const page = { demandes_service: 'demandes-service' }[table] || table;
    renderPage(page);
    renderDashboard();
    logAction(`Suppression dans ${table}`);
}

async function openStoredFile(path) {
    const value = String(path || '');
    if (!value) return;
    if (/^https?:\/\//i.test(value)) {
        window.open(value, '_blank', 'noopener');
        return;
    }
    try {
        const url = await window.DYG_DB.signedFileUrl(value);
        window.open(url, '_blank', 'noopener');
    } catch (error) {
        alert('Impossible d’ouvrir le document. Connectez-vous, puis vérifiez le bucket dyg-candidatures.');
    }
}

function showDetail(table, idx) {
    const item = cacheItem(table, idx);
    if (!item) return;

    const fileKeys = new Set(['cv_url', 'lettre_url']);
    const fileRow = (label, path, name) => {
        if (!path) return '';
        const encoded = encodeURIComponent(path);
        return `<div class="dr"><span class="dl">${label}</span><span class="dv"><button type="button" class="btn-ed" onclick="openStoredFile(decodeURIComponent('${encoded}'))"><i class="fas fa-download"></i> ${esc(name || 'Télécharger')}</button></span></div>`;
    };
    const fields = Object.entries(item)
        .filter(([k, v]) => !['id','created_at','lu','cv_filename','lettre_filename'].includes(k) && !fileKeys.has(k) && !String(v || '').startsWith('data:'))
        .map(([k, v]) => {
            const text = esc(String(v || '-'));
            const body = k === 'message' ? text.replace(/\n/g, '<br>') : text;
            return `<div class="dr"><span class="dl">${esc(k)}</span><span class="dv"${k === 'message' ? ' style="white-space:pre-wrap"' : ''}>${body}</span></div>`;
        })
        .join('')
        + fileRow('CV', item.cv_url, item.cv_filename)
        + fileRow('Lettre de motivation', item.lettre_url, item.lettre_filename);

    document.getElementById('m-ttl').textContent = `Détail — ${table}`;
    document.getElementById('m-body').innerHTML = fields;
    const statusSelect = document.getElementById('m-st');
    const statusOptions = {
        devis: ['nouveau', 'en-cours', 'traite', 'archive'],
        demandes_service: ['nouveau', 'en-cours', 'traite', 'archive'],
        messages: ['nouveau', 'lu', 'archive'],
        candidatures: ['nouveau', 'en-cours', 'retenu', 'refuse', 'archive']
    }[table] || ['nouveau'];
    statusSelect.innerHTML = statusOptions.map(status => `<option value="${status}">${status}</option>`).join('');
    statusSelect.value = item.statut || 'nouveau';
    window._detail = { table, idx };
    document.getElementById('modal').classList.add('on');
}

async function saveStatut() {
    const { table, idx } = window._detail || {};
    if (!table) return;
    const statut = document.getElementById('m-st').value;
    const item = cacheItem(table, idx);
    const previous = item?.statut;

    if (item) {
        item.statut = statut;
        if (window.DYG_DB?.isAuthenticated() && item.id) {
            if (!await window.DYG_DB.updateStatutDB(table, item.id, statut)) {
                item.statut = previous;
                showNotice('Le statut n’a pas pu être enregistré dans Supabase.', true);
                return;
            }
        }
    }
    const arr = JSON.parse(localStorage.getItem(`dyg_${table}`) || '[]');
    const localItem = arr.find(row => item && (
        (item.id && String(row.id) === String(item.id)) ||
        (!item.id && item._local_id && row._local_id === item._local_id) ||
        (!item.id && !item._local_id && (item.created_at || item.date) &&
            (row.created_at || row.date) === (item.created_at || item.date))
    ));
    if (localItem) {
        localItem.statut = statut;
        localStorage.setItem(`dyg_${table}`, JSON.stringify(arr));
    }

    closeModal();
    renderPage({ demandes_service: 'demandes-service' }[table] || table);
    renderDashboard();
}

function closeModal() { document.querySelectorAll('.modal').forEach(m => m.classList.remove('on')); }

function editRealisation(i) { openEntityModal('realisations', i); }
function addRealisation() { openEntityModal('realisations'); }
function editService(i) { openEntityModal('services', i); }

// ============================================================
// FILTRAGE DEVIS
// ============================================================

async function filterDevis() {
    const statut = document.getElementById('flt-st')?.value || '';
    const search = (document.getElementById('flt-sr')?.value || '').toLowerCase();
    let arr = await getData('devis');
    if (statut) arr = arr.filter(d => d.statut === statut);
    if (search) arr = arr.filter(d => [(d.prenom||''),(d.nom||''),(d.email||''),(d.prestation||'')].join(' ').toLowerCase().includes(search));
    window._cache['devis'] = arr; // aligner les index affichés avec le cache (suppression/détail)
    renderTableDevis('tb-d2', arr, true);
}

// ============================================================
// EXPORT CSV
// ============================================================

async function exportCSV(table) {
    const arr = await getData(table);
    if (!arr.length) { alert('Aucune donnée à exporter'); return; }
    const headers = Object.keys(arr[0]).join(',');
    const rows = arr.map(r => Object.values(r).map(v => `"${String(v||'').replace(/"/g,'""')}"`).join(','));
    const csv = [headers, ...rows].join('\n');
    const a = document.createElement('a');
    a.href = 'data:text/csv;charset=utf-8,\uFEFF' + encodeURIComponent(csv);
    a.download = `dyg-btp-${table}-${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    logAction(`Export CSV : ${table}`);
}

// ============================================================
// SYNC + SUPABASE
// ============================================================

async function syncData(manual) {
    const isAdmin = window.DYG_DB?.isAuthenticated();
    let submissions = JSON.parse(localStorage.getItem('dyg_pending_submissions') || '[]');
    if (isAdmin && submissions.length) {
        const remaining = [];
        for (const queued of submissions) {
            const requestedTable = queued.table || queued.type || 'devis';
            const table = ({ message: 'messages', candidature: 'candidatures' })[requestedTable] || requestedTable;
            const row = queued.data || Object.fromEntries(
                Object.entries(queued).filter(([key]) => !['type', 'table', 'local_id'].includes(key))
            );
            try {
                const inserted = await window.DYG_DB.insertSubmission(table, row);
                if (!inserted) throw new Error('Insertion Supabase non effectuée.');
                if (queued.local_id) {
                    const local = JSON.parse(localStorage.getItem(`dyg_${table}`) || '[]');
                    const entry = local.find(item => item._local_id === queued.local_id);
                    if (entry) {
                        delete entry._local_id;
                        localStorage.setItem(`dyg_${table}`, JSON.stringify(local));
                    }
                }
            } catch (error) {
                console.warn(`[Admin] Soumission en attente (${table}) :`, error.message);
                remaining.push(queued);
            }
        }
        localStorage.setItem('dyg_pending_submissions', JSON.stringify(remaining));
        submissions = remaining;
    }

    if (isAdmin) {
        await flushPendingCMS();
        await hydrateCMS();
        for (const table of ['devis', 'messages', 'candidatures', 'demandes_service']) await getData(table);
    }
    renderDashboard();
    if (window._currentPage && window._currentPage !== 'dashboard') renderPage(window._currentPage);
    logAction('Sync données');
    if (!isAdmin) {
        if (manual) {
            showNotice(
                submissions.length
                    ? 'Les demandes restent en attente. Connectez-vous comme administrateur pour les synchroniser.'
                    : 'Mode local : rien n’a été envoyé à Supabase. Connectez-vous pour synchroniser.',
                true
            );
        }
        return;
    }

    const btn = document.querySelector('.btn-sync');
    if (btn) {
        const orig = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Synchronisé !';
        btn.style.background = 'rgba(34,197,94,.25)';
        setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; }, 2000);
    }
}

// ============================================================
// DONNÉES (localStorage + Supabase)
// ============================================================

async function getData(table) {
    // Priorité Supabase si configuré et disponible
    if (window.DYG_DB?.isAuthenticated()) {
        try {
            const rows = await window.DYG_DB.getAll(table);
            window._cache[table] = rows;
            return rows;
        } catch (e) {
            console.warn('[Admin] Lecture Supabase échouée (' + table + ') — repli localStorage :', e.message);
        }
    }
    // Repli : données locales (mode hors-ligne)
    const local = JSON.parse(localStorage.getItem(`dyg_${table}`) || '[]');
    window._cache[table] = local;
    return local;
}

// Retourne l'enregistrement affiché à l'index `idx` pour une table donnée
function cacheItem(table, idx) {
    const arr = window._cache[table] || JSON.parse(localStorage.getItem(`dyg_${table}`) || '[]');
    return arr[idx];
}

// ============================================================
// UTILITAIRES
// ============================================================

function sourceTag(row) {
    const source = row && row.source;
    const label = source === 'euloge' ? 'Euloge' : source === 'chatbot' ? 'Chat' : (source ? 'Site' : '');
    return label ? `<br><small style="color:#64748b">${label}</small>` : '';
}
function setTxt(id, val) { const el = document.getElementById(id); if (el) el.textContent = val; }
function setBadge(id, val) { const el = document.getElementById(id); if (el) el.textContent = val > 0 ? val : '0'; }
function esc(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
function normalizeSearch(value) {
    return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
}
function fmtDate(iso) {
    if (!iso) return '-';
    try { return new Date(iso).toLocaleString('fr-FR', {day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}); }
    catch { return iso; }
}
function logAction(action) {
    const who = staffProfile.email || staffProfile.username || 'Administrateur';
    const logs = JSON.parse(localStorage.getItem('dyg_logs') || '[]');
    logs.unshift({ action, utilisateur: who, user: who, created_at: new Date().toISOString() });
    if (logs.length > 200) logs.pop();
    localStorage.setItem('dyg_logs', JSON.stringify(logs));
    if (window.DYG_DB) window.DYG_DB.logAction(action).catch(()=>{});
}

// ============================================================
// INIT
// ============================================================

document.addEventListener('DOMContentLoaded', async () => {
    // Date journal
    const jd = document.getElementById('jd');
    if (jd) jd.textContent = new Date().toLocaleString('fr-FR');

    const gate = document.getElementById('auth-gate');
    let session = null;
    if (window.DYG_DB?.isReady()) {
        try { session = await window.DYG_DB.getSession(); }
        catch (error) { console.warn('[Admin] Vérification de session :', error.message); }
        console.log('Supabase prêt — ' + window.DYG_DB.url);
    } else {
        console.warn('Supabase non disponible — mode local.');
    }

    sessionStorage.removeItem('dyg_admin_local_mode');
    const adminSession = window.DYG_DB?.isAuthenticated();
    if (adminSession && window.DYG_DB.currentStaff) {
        try {
            const profile = await window.DYG_DB.currentStaff();
            if (profile) staffProfile = profile;
            if (staffProfile.actif === false) {
                await window.DYG_DB.signOut();
                setSessionIndicator(false);
                gate?.classList.add('on');
                const err = document.getElementById('auth-error');
                if (err) err.textContent = 'Ce compte est suspendu.';
                return;
            }
        } catch (error) {
            console.warn('[Admin] Profil :', error.message);
        }
    }
    setSessionIndicator(!!adminSession);
    applyRoleAccess();
    if (!adminSession) gate?.classList.add('on');
    else gate?.classList.remove('on');

    if (adminSession) await flushPendingCMS();
    await hydrateCMS();
    if (adminSession) logAction('Ouverture du back-office');

    // Écouter nouvelles soumissions localStorage
    window.addEventListener('storage', (e) => {
        if (e.key === 'dyg_pending_submissions' || e.key === 'dyg_devis' || e.key === 'dyg_messages') {
            renderDashboard();
        }
    });

    document.querySelectorAll('.modal').forEach(m => {
        m.addEventListener('click', e => { if (e.target === m) closeModal(); });
    });

    await hydrateMembres();
    await syncData(false);

    if (adminSession) logAction('Connexion au back-office');
    setInterval(() => {
        if (document.visibilityState !== 'visible' || !window.DYG_DB?.isAuthenticated()) return;
        renderDashboard();
        const live = ['devis', 'messages', 'candidatures', 'demandes-service'];
        if (live.includes(window._currentPage)) renderPage(window._currentPage);
    }, 20000);
    console.log('✅ DYG-BTP Admin initialisé');
});

async function signInAdmin(event) {
    event.preventDefault();
    const errorBox = document.getElementById('auth-error');
    errorBox.textContent = '';
    try {
        await window.DYG_DB.signIn(
            document.getElementById('auth-email').value.trim(),
            document.getElementById('auth-password').value
        );
        sessionStorage.removeItem('dyg_admin_local_mode');
        const profile = await window.DYG_DB.currentStaff();
        if (profile) staffProfile = profile;
        if (staffProfile.actif === false) {
            await window.DYG_DB.signOut();
            staffProfile = { role: 'admin', email: '', username: 'Administrateur', actif: true };
            throw new Error('Ce compte est suspendu.');
        }
        setSessionIndicator(true);
        applyRoleAccess();
        document.getElementById('auth-gate').classList.remove('on');
        await flushPendingCMS();
        await hydrateCMS();
        await hydrateMembres();
        await syncData(false);
        logAction('Connexion administrateur');
    } catch (error) {
        errorBox.textContent = error.message || 'Connexion refusée.';
    }
}

async function signOutAdmin() {
    if (!window.DYG_DB?.isAuthenticated()) {
        document.getElementById('auth-gate')?.classList.add('on');
        return;
    }
    try {
        await window.DYG_DB.signOut();
        sessionStorage.removeItem('dyg_admin_local_mode');
        setSessionIndicator(false);
        document.getElementById('auth-gate')?.classList.add('on');
        showNotice('Session administrateur fermée.');
    } catch (error) { showNotice(error.message, true); }
}

window.addEventListener('dyg-auth-change', event => {
    const gate = document.getElementById('auth-gate');
    const isAdmin = window.DYG_DB?.isAuthenticated();
    setSessionIndicator(!!isAdmin);
    if (isAdmin) gate?.classList.remove('on');
    else gate?.classList.add('on');
});

async function hydrateMembres() {
    if (!window.DYG_DB?.isReady()) return;
    for (const eq of ['administration', 'travaux', 'qhse']) {
        try {
            const rows = await window.DYG_DB.getMembres(eq);
            if (!rows?.length) continue;
            const mapped = rows.map(r => ({
                id: r.id,
                nom: r.nom,
                poste: r.poste,
                dept: r.dept || '',
                email: r.email || '',
                desc: r.desc || r.description || '',
                photo: r.photo || r.photo_url || '',
                statut: r.statut || 'publié',
                position: r.position || 0,
                equipe: eq
            }));
            localStorage.setItem('dyg_membres_' + eq, JSON.stringify(mapped));
        } catch (error) {
            console.warn('[Admin] Membres indisponibles (' + eq + ') :', error.message);
        }
    }
}

// ============================================================
// RÔLES ET COMPTES
// ============================================================

const ROLE_LABEL = { admin: 'Administrateur', editeur: 'Éditeur', commercial: 'Commercial', rh: 'RH' };
const ROLE_PAGES = {
    admin: null,
    editeur: ['dashboard', 'pages', 'articles', 'realisations', 'services', 'temoignages', 'equipes', 'partenaires', 'offres', 'mediatheque', 'seo', 'journal'],
    commercial: ['dashboard', 'devis', 'demandes-service', 'messages', 'journal'],
    rh: ['dashboard', 'equipes', 'offres', 'candidatures', 'journal']
};
let staffProfile = { role: 'admin', email: '', username: 'Administrateur', actif: true };

function canOpen(page) {
    const allowed = ROLE_PAGES[staffProfile.role] || null;
    if (!allowed) return true;
    return allowed.includes(page);
}

function applyRoleAccess() {
    const label = document.getElementById('active-role');
    if (label) label.textContent = ROLE_LABEL[staffProfile.role] || ROLE_LABEL.admin;
    const name = document.getElementById('session-name');
    if (name && staffProfile.username) {
        name.textContent = String(staffProfile.username).includes('@')
            ? String(staffProfile.username).split('@')[0]
            : staffProfile.username;
    }
    document.querySelectorAll('.sb-nav .ni').forEach(btn => {
        const match = (btn.getAttribute('onclick') || '').match(/go\('([^']+)'\)/);
        btn.style.display = !match || canOpen(match[1]) ? '' : 'none';
    });
    document.querySelectorAll('.sec-ttl').forEach(title => {
        let node = title.nextElementSibling;
        let visible = false;
        while (node && !node.classList.contains('sec-ttl')) {
            if (node.classList.contains('ni') && node.style.display !== 'none') visible = true;
            node = node.nextElementSibling;
        }
        title.style.display = visible ? '' : 'none';
    });
}

async function renderComptes() {
    const tbody = document.getElementById('tb-staff');
    const form = document.getElementById('staff-form');
    const isAdmin = staffProfile.role === 'admin';
    if (form) form.style.display = isAdmin ? '' : 'none';
    if (!tbody) return;
    if (!window.DYG_DB?.isAuthenticated()) {
        tbody.innerHTML = '<tr><td colspan="5" class="es"><p>Connectez-vous pour gérer les comptes.</p></td></tr>';
        return;
    }
    try {
        const rows = await window.DYG_DB.listStaff();
        if (!rows.length) {
            tbody.innerHTML = '<tr><td colspan="5" class="es"><p>Aucun compte enregistré.</p></td></tr>';
            return;
        }
        tbody.innerHTML = rows.map(user => {
            const self = user.id === staffProfile.id;
            const options = ['admin', 'editeur', 'commercial', 'rh'].map(role =>
                `<option value="${role}" ${user.role === role ? 'selected' : ''}>${ROLE_LABEL[role]}</option>`
            ).join('');
            const roleCell = isAdmin && !self
                ? `<select onchange="updateStaff('${user.id}', this.value, ${user.actif !== false})">${options}</select>`
                : esc(ROLE_LABEL[user.role] || user.role);
            const action = isAdmin && !self
                ? `<button class="btn-ed" type="button" onclick="updateStaff('${user.id}', '${user.role}', ${user.actif === false})">${user.actif === false ? 'Réactiver' : 'Suspendre'}</button>`
                : '';
            return `<tr>
                <td>${esc(user.username || '')}</td>
                <td>${esc(user.email || '')}</td>
                <td>${roleCell}</td>
                <td><span class="st ${user.actif === false ? 'og' : 'gn'}">${user.actif === false ? 'Suspendu' : 'Actif'}</span></td>
                <td>${action}</td>
            </tr>`;
        }).join('');
    } catch (error) {
        tbody.innerHTML = `<tr><td colspan="5" class="es"><p>${esc(error.message || 'Comptes indisponibles')}</p></td></tr>`;
    }
}

async function createStaffAccount(event) {
    event.preventDefault();
    const username = document.getElementById('staff-name').value.trim();
    const email = document.getElementById('staff-email').value.trim();
    const password = document.getElementById('staff-password').value;
    const role = document.getElementById('staff-role').value;
    try {
        await window.DYG_DB.createStaffAccount({
            p_email: email,
            p_password: password,
            p_username: username,
            p_role: role
        });
        event.target.reset();
        showNotice('Compte créé. Cette personne peut se connecter avec cet email.');
        renderComptes();
    } catch (error) {
        showNotice(error.message || 'Création impossible.', true);
    }
    return false;
}

async function updateStaff(id, role, actif) {
    try {
        await window.DYG_DB.updateStaffAccount(id, role, actif);
        showNotice('Compte mis à jour.');
        renderComptes();
    } catch (error) {
        showNotice(error.message || 'Modification impossible.', true);
        renderComptes();
    }
}

// ============================================================
// TÉMOIGNAGES — CARDS + SYNC ACCUEIL
// ============================================================

function getTemoignages() {
    const stored = localStorage.getItem('dyg_temoignages');
    if (stored) return JSON.parse(stored);
    // Premier chargement : on initialise avec les données de la page d'accueil
    localStorage.setItem('dyg_temoignages', JSON.stringify(TEMOIGNAGES_DEFAULT));
    return TEMOIGNAGES_DEFAULT;
}

function saveTemoignages(arr) {
    localStorage.setItem('dyg_temoignages', JSON.stringify(arr));
    persistCMS('temoignages', arr);
    // Déclencher un event pour que la page d'accueil (si ouverte dans le même navigateur) se mette à jour
    window.dispatchEvent(new StorageEvent('storage', { key: 'dyg_temoignages' }));
}

// Génère les étoiles HTML
function starsHtml(note, size) {
    const n = Math.round(Number(note) || 0);
    let html = '';
    for (let i = 1; i <= 5; i++) {
        html += `<i class="fas fa-star${i <= n ? '' : ' empty'}" style="color:${i <= n ? '#f59e0b' : '#e2e8f0'};font-size:${size||'.9rem'}"></i>`;
    }
    return html;
}

// Initiales de l'avatar
function cleanPhoto(url) {
    if (!url || typeof url !== 'string') return '';
    if (url.includes('.supabase.co/storage/')) return url.split('?')[0];
    return url;
}

function showTemoPhoto(url) {
    const preview = document.getElementById('temo-avatar-preview');
    const icon = document.getElementById('temo-avatar-icon');
    if (!preview) return;
    if (!url) {
        preview.removeAttribute('src');
        preview.style.display = 'none';
        if (icon) icon.style.display = 'block';
        return;
    }
    preview.src = url;
    preview.style.display = 'block';
    if (icon) icon.style.display = 'none';
    preview.onerror = function () {
        preview.style.display = 'none';
        if (icon) icon.style.display = 'block';
    };
}

function initiales(nom) {
    return (nom || '?').split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
}

// Rendu en CARDS (comme OFARO)
function renderTemoignages(items) {
    const grid = document.getElementById('temo-cards-grid');
    if (!grid) return;
    const all = getTemoignages();
    const temos = items !== undefined
        ? items
        : all.map((item, index) => ({ ...item, _sourceIndex: index }));

    const actifs  = all.filter(t => t.statut === 'publié' || !t.statut);
    const enAvant = all.filter(t => t.une);
    const noteMoy = all.length
        ? (all.reduce((s, t) => s + (Number(t.note) || 0), 0) / all.length).toFixed(1)
        : null;

    setTxt('temo-total', all.length);
    setTxt('temo-actif', actifs.length);
    setTxt('temo-une',   enAvant.length);
    setTxt('temo-note',  noteMoy ? noteMoy + ' / 5' : '—');
    const starsEl = document.getElementById('temo-note-stars');
    if (starsEl) starsEl.innerHTML = noteMoy ? starsHtml(Math.round(Number(noteMoy))) : '';

    // KPI dashboard
    setTxt('kn-note', noteMoy ? noteMoy + ' / 5' : '—');

    if (!temos.length) {
        grid.innerHTML = `
            <div class="temo-card-add" onclick="openTemoignageModal()" style="grid-column:1/-1;min-height:180px">
                <i class="fas fa-plus"></i>
                <span>Aucun témoignage — Cliquez pour en ajouter un</span>
            </div>`;
        return;
    }

    // Construire les cards
    const cards = temos.map((t, index) => {
        const i = Number.isInteger(t._sourceIndex) ? t._sourceIndex : index;
        const initls = initiales(t.nom);
        const noteN  = Number(t.note) || 5;
        const pub    = (t.statut === 'publié' || !t.statut);
        return `
        <div class="temo-card${t.une ? ' is-une' : ''}">
            <!-- Badge en avant (coin haut droit) -->
            ${t.une ? `<div style="position:absolute;top:.75rem;right:.75rem">
                <span class="temo-badge-une"><i class="fas fa-star"></i> En avant</span>
            </div>` : ''}

            <!-- Haut : avatar + nom + rôle -->
            <div class="temo-card-top">
                <div class="temo-card-avatar">
                    ${t.avatar
                        ? `<img src="${esc(cleanPhoto(t.avatar))}" alt="${esc(t.nom)}" onerror="this.parentElement.textContent='${initls}'">`
                        : initls}
                </div>
                <div class="temo-card-info">
                    <div class="temo-card-name">${esc(t.nom)}</div>
                    <div class="temo-card-role">${esc(t.role || '—')}</div>
                    <div class="temo-card-badges">
                        ${pub
                            ? '<span class="temo-badge-pub"><i class="fas fa-check-circle"></i> Actif</span>'
                            : '<span class="temo-badge-hide"><i class="fas fa-eye-slash"></i> Masqué</span>'}
                    </div>
                </div>
            </div>

            <!-- Étoiles -->
            <div class="temo-stars">${starsHtml(noteN, '.92rem')}
                <span style="font-size:.8rem;color:#94a3b8;margin-left:.4rem">${noteN} / 5</span>
            </div>

            <!-- Texte du témoignage -->
            <div class="temo-card-text">${esc(t.texte || '')}</div>

            <!-- Date -->
            <div style="font-size:.75rem;color:#94a3b8">
                <i class="fas fa-calendar-alt" style="margin-right:.3rem"></i>${t.date ? fmtDate(t.date) : '—'}
            </div>

            <!-- Actions -->
            <div class="temo-card-actions">
                <button class="btn-ed" onclick="editTemoignage(${i})" style="flex:1;justify-content:center">
                    <i class="fas fa-edit"></i> Modifier
                </button>
                <button class="btn-ed" onclick="toggleUne(${i})" style="flex:1;justify-content:center;background:${t.une?'#fef3c7':'#f1f5f9'};color:${t.une?'#92400e':'#64748b'}">
                    <i class="fas fa-star"></i> ${t.une ? 'Retirer' : 'En avant'}
                </button>
                <button class="btn-ed" onclick="toggleStatutTemo(${i})" style="flex:1;justify-content:center;background:${pub?'#dcfce7':'#fee2e2'};color:${pub?'#166534':'#dc2626'}">
                    <i class="fas fa-${pub?'eye':'eye-slash'}"></i> ${pub ? 'Masquer' : 'Publier'}
                </button>
                <button class="btn-dl" onclick="deleteTemoignage(${i})" title="Supprimer">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>`;
    }).join('');

    grid.innerHTML = cards + `
        <div class="temo-card-add" onclick="openTemoignageModal()">
            <i class="fas fa-plus"></i>
            <span>Ajouter un témoignage</span>
        </div>`;
}

function filterTemoignages() {
    const sr     = (document.getElementById('flt-temo-sr')?.value || '').toLowerCase();
    const statut = document.getElementById('flt-temo-statut')?.value || '';
    let temos = getTemoignages().map((item, index) => ({ ...item, _sourceIndex: index }));
    if (statut === 'publié')  temos = temos.filter(t => t.statut === 'publié' || !t.statut);
    if (statut === 'masqué')  temos = temos.filter(t => t.statut === 'masqué');
    if (sr) temos = temos.filter(t =>
        (t.nom||'').toLowerCase().includes(sr) ||
        (t.role||'').toLowerCase().includes(sr) ||
        (t.texte||'').toLowerCase().includes(sr)
    );
    renderTemoignages(temos);
}

function toggleUne(i) {
    const arr = getTemoignages();
    if (!arr[i]) return;
    arr[i].une = !arr[i].une;
    saveTemoignages(arr);
    renderTemoignages();
    renderDashboard();
    logAction(`Témoignage "${arr[i].nom}" — en avant : ${arr[i].une}`);
}

function toggleStatutTemo(i) {
    const arr = getTemoignages();
    if (!arr[i]) return;
    const pub = arr[i].statut === 'publié' || !arr[i].statut;
    arr[i].statut = pub ? 'masqué' : 'publié';
    saveTemoignages(arr);
    renderTemoignages();
    renderDashboard();
    logAction(`Témoignage "${arr[i].nom}" → ${arr[i].statut}`);
}

function openTemoignageModal(idx) {
    document.getElementById('temo-edit-idx').value = idx !== undefined ? idx : -1;
    document.getElementById('temo-modal-ttl').innerHTML = idx !== undefined
        ? '<i class="fas fa-edit" style="color:#f59e0b"></i> Modifier le témoignage'
        : '<i class="fas fa-star" style="color:#f59e0b"></i> Ajouter un témoignage';
    const file = document.getElementById('temo-avatar-file');
    const b64 = document.getElementById('temo-avatar-b64');
    if (file) file.value = '';
    if (b64) b64.value = '';

    if (idx !== undefined) {
        const t = getTemoignages()[idx];
        if (t) {
            document.getElementById('temo-nom').value      = t.nom   || '';
            document.getElementById('temo-role').value     = t.role  || '';
            document.getElementById('temo-texte').value    = t.texte || '';
            document.getElementById('temo-note-sel').value = String(t.note || 5);
            document.getElementById('temo-statut').value   = t.statut || 'publié';
            document.getElementById('temo-une').checked    = !!t.une;
            const photo = cleanPhoto(t.avatar || '');
            const isFile = photo.startsWith('data:');
            document.getElementById('temo-avatar').value = isFile || photo.includes('ui-avatars.com') ? '' : photo;
            if (isFile && b64) b64.value = photo;
            showTemoPhoto(photo && !photo.includes('ui-avatars.com') ? photo : '');
        }
    } else {
        ['temo-nom','temo-role','temo-texte','temo-avatar'].forEach(id => {
            const el = document.getElementById(id); if (el) el.value = '';
        });
        document.getElementById('temo-note-sel').value = '5';
        document.getElementById('temo-statut').value   = 'publié';
        document.getElementById('temo-une').checked    = false;
        showTemoPhoto('');
    }
    document.getElementById('modal-temo').classList.add('on');
}

async function saveTemoignage() {
    const nom   = document.getElementById('temo-nom').value.trim();
    const texte = document.getElementById('temo-texte').value.trim();
    if (!nom || !texte) { alert('Le nom et le témoignage sont obligatoires.'); return; }

    const idx = Number(document.getElementById('temo-edit-idx').value);
    const arr = getTemoignages();
    const previous = idx >= 0 ? arr[idx] : null;
    let avatar = document.getElementById('temo-avatar-b64').value || document.getElementById('temo-avatar').value.trim();

    if (avatar.startsWith('data:')) {
        if (!window.DYG_DB?.isAuthenticated()) {
            showNotice('Connectez-vous pour enregistrer la photo du témoignage.', true);
            return;
        }
        try {
            const slug = nom.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'client';
            avatar = cleanPhoto(await window.DYG_DB.uploadImage(avatar, `avatars/${slug}-${Date.now()}`, 'dyg-temoignages'));
        } catch (error) {
            showNotice(error.message || 'La photo n’a pas pu être envoyée.', true);
            return;
        }
    } else if (!avatar) {
        avatar = previous?.avatar && !String(previous.avatar).includes('ui-avatars.com')
            ? previous.avatar
            : `https://ui-avatars.com/api/?name=${encodeURIComponent(nom)}&background=1a2855&color=fff&size=512&bold=true`;
    }

    const obj = {
        nom, texte, avatar: cleanPhoto(avatar),
        role:   document.getElementById('temo-role').value.trim(),
        note:   Number(document.getElementById('temo-note-sel').value),
        statut: document.getElementById('temo-statut').value,
        une:    document.getElementById('temo-une').checked,
        date:   previous?.date || new Date().toISOString(),
        id:     previous?.id
    };

    if (window.DYG_DB?.isAuthenticated()) {
        try {
            const saved = await window.DYG_DB.saveTemoignage({ ...obj, position: idx >= 0 ? idx : 0 });
            if (saved?.id) obj.id = saved.id;
        } catch (error) {
            showNotice('Le témoignage est gardé ici, mais la base n’a pas pu être mise à jour.', true);
            console.warn('[Temoignage] Supabase:', error.message);
        }
    }

    if (idx >= 0) arr[idx] = { ...previous, ...obj };
    else arr.unshift(obj);

    saveTemoignages(arr);
    closeModal();
    renderTemoignages();
    renderDashboard();
    logAction(idx >= 0 ? `Témoignage modifié : ${nom}` : `Témoignage ajouté : ${nom}`);
}

function editTemoignage(i) { openTemoignageModal(i); }

function deleteTemoignage(i) {
    const arr = getTemoignages();
    const nom = arr[i]?.nom || '';
    if (!confirm(`Supprimer le témoignage de "${nom}" ?`)) return;
    arr.splice(i, 1);
    saveTemoignages(arr);
    renderTemoignages();
    renderDashboard();
    logAction(`Témoignage supprimé : ${nom}`);
}

// Sync : recharge les témoignages depuis la source HTML de la page d'accueil
async function syncTemoignagesAccueil() {
    await persistCMS('temoignages', getTemoignages());
    renderTemoignages();
    renderDashboard();
    logAction('Publication des témoignages vers le site');
    // Feedback visuel
    const btn = document.querySelector('[onclick="syncTemoignagesAccueil()"]');
    if (btn) {
        btn.innerHTML = '<i class="fas fa-check"></i> Synchronisé !';
        btn.style.background = '#22c55e'; btn.style.color = '#fff';
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-sync-alt"></i> Sync Accueil';
            btn.style.background = ''; btn.style.color = '';
        }, 2500);
    }
}

// ============================================================
// ARTICLES / ACTUALITÉS
// ============================================================

function getArticles() {
    return JSON.parse(localStorage.getItem('dyg_articles') || '[]');
}

function saveArticles(arr) {
    localStorage.setItem('dyg_articles', JSON.stringify(arr));
    persistCMS('articles', arr);
    // Badge sidebar
    const pub = arr.filter(a => a.statut === 'publié').length;
    setBadge('bdg-art', pub);
    setTxt('kn-art', pub);
}

function renderArticles(items) {
    const tbody = document.getElementById('tb-articles');
    if (!tbody) return;
    const arts = (items || getArticles()).map((item, index) => ({
        ...item,
        _sourceIndex: Number.isInteger(item._sourceIndex) ? item._sourceIndex : index
    }));

    const pub   = arts.filter(a => a.statut === 'publié').length;
    const draft = arts.filter(a => a.statut === 'brouillon').length;
    const une   = arts.filter(a => a.une).length;
    setTxt('art-total', arts.length);
    setTxt('art-pub',   pub);
    setTxt('art-draft', draft);
    setTxt('art-une',   une);

    if (!arts.length) {
        tbody.innerHTML = `<tr><td colspan="7" class="es"><i class="fas fa-newspaper"></i><p>Aucun article pour le moment</p><small>Cliquez sur "+ Ajouter un article" pour commencer</small></td></tr>`;
        return;
    }

    tbody.innerHTML = arts.slice().reverse().map(a => {
        const i = a._sourceIndex;
        return `
        <tr>
            <td><strong style="color:var(--p)">${esc(a.titre)}</strong></td>
            <td><span style="background:#eff6ff;color:#1d4ed8;padding:.18rem .55rem;border-radius:4px;font-size:.7rem;font-weight:700">${esc(a.cat||'—')}</span></td>
            <td style="font-size:.82rem;color:#666">${esc(a.auteur||'DYG-BTP')}</td>
            <td><small style="color:#888">${fmtDate(a.date)}</small></td>
            <td style="text-align:center">${a.une ? '<span style="color:#6366f1;font-size:.8rem"><i class="fas fa-star"></i> Oui</span>' : '<span style="color:#cbd5e1">—</span>'}</td>
            <td><span class="st ${a.statut==='publié'?'gn':'og'}">${esc(a.statut)}</span></td>
            <td>
                <button class="btn-ed" onclick="editArticle(${i})" title="Modifier"><i class="fas fa-edit"></i></button>
                <button class="btn-dl" onclick="deleteArticle(${i})" title="Supprimer"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
        `;
    }).join('');
}

function filterArticles() {
    const st  = document.getElementById('flt-art-st')?.value || '';
    const cat = document.getElementById('flt-art-cat')?.value || '';
    const sr  = (document.getElementById('flt-art-sr')?.value || '').toLowerCase();
    let arts = getArticles().map((item, index) => ({ ...item, _sourceIndex: index }));
    if (st)  arts = arts.filter(a => a.statut === st);
    if (cat) arts = arts.filter(a => normalizeSearch(a.cat) === normalizeSearch(cat));
    if (sr)  arts = arts.filter(a => [a.titre, a.contenu, a.auteur].join(' ').toLowerCase().includes(sr));
    renderArticles(arts);
}

function openArticleModal(idx) {
    document.getElementById('art-edit-idx').value = idx !== undefined ? idx : -1;
    document.getElementById('art-modal-ttl').innerHTML = idx !== undefined
        ? '<i class="fas fa-edit" style="color:#6366f1"></i> Modifier l\'article'
        : '<i class="fas fa-newspaper" style="color:#6366f1"></i> Ajouter un article';

    if (idx !== undefined) {
        const a = getArticles()[idx];
        if (a) {
            document.getElementById('art-titre').value   = a.titre || '';
            document.getElementById('art-cat').value     = a.cat || 'actualité';
            document.getElementById('art-statut').value  = a.statut || 'publié';
            document.getElementById('art-resume').value  = a.resume || '';
            document.getElementById('art-contenu').value = a.contenu || '';
            document.getElementById('art-img').value     = a.img || '';
            document.getElementById('art-auteur').value  = a.auteur || 'DYG-BTP';
            document.getElementById('art-une').checked   = !!a.une;
        }
    } else {
        ['art-titre','art-resume','art-contenu','art-img'].forEach(id => { document.getElementById(id).value = ''; });
        document.getElementById('art-auteur').value  = 'DYG-BTP';
        document.getElementById('art-cat').value     = 'actualité';
        document.getElementById('art-statut').value  = 'publié';
        document.getElementById('art-une').checked   = false;
    }
    document.getElementById('modal-article').classList.add('on');
}

async function saveArticle() {
    const titre = document.getElementById('art-titre').value.trim();
    if (!titre) { alert('Le titre est obligatoire.'); return; }

    // Image : priorité base64 (fichier uploadé) > URL saisie
    const b64El = document.getElementById('art-img');
    const urlEl = document.getElementById('art-img');
    let img = urlEl ? urlEl.value.trim() : '';

    // Chercher si un fichier a été uploadé via FileReader (data:...)
    if (img.startsWith('data:') && window.DYG_DB && window.DYG_DB.isAuthenticated()) {
        try {
            const slug = titre.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '').substring(0, 40);
            img = await window.DYG_DB.uploadImage(img, `articles/${slug}-${Date.now()}`, 'dyg-articles');
        } catch(e) { console.warn('[Article] upload image:', e.message); }
    }

    const obj = {
        titre, img,
        cat:     document.getElementById('art-cat').value,
        statut:  document.getElementById('art-statut').value,
        resume:  document.getElementById('art-resume').value.trim(),
        contenu: document.getElementById('art-contenu').value.trim(),
        auteur:  document.getElementById('art-auteur').value.trim() || 'DYG-BTP',
        une:     document.getElementById('art-une').checked,
        date:    new Date().toISOString()
    };
    const idx = Number(document.getElementById('art-edit-idx').value);
    const arr = getArticles();
    if (idx >= 0) { arr[idx] = { ...arr[idx], ...obj }; } else { arr.push(obj); }
    saveArticles(arr);
    closeModal();
    renderArticles();
    logAction(idx >= 0 ? `Article modifié : ${titre}` : `Article créé : ${titre}`);
}

function editArticle(i) { openArticleModal(i); }

function deleteArticle(i) {
    if (!confirm('Supprimer cet article ?')) return;
    const arr = getArticles();
    const titre = arr[i]?.titre || '';
    arr.splice(i, 1);
    saveArticles(arr);
    renderArticles();
    logAction(`Article supprimé : ${titre}`);
}

// ============================================================
// PARTENAIRES
// ============================================================

function getPartenaires() {
    return JSON.parse(localStorage.getItem('dyg_partenaires') || '[]');
}

function savePartenaires(arr) {
    localStorage.setItem('dyg_partenaires', JSON.stringify(arr));
    persistCMS('partenaires', arr);
    setTxt('kn-part', arr.filter(p => p.statut === 'actif').length);
}

function renderPartenaires() {
    const grid = document.getElementById('grid-partenaires');
    if (!grid) return;
    const parts = getPartenaires();

    setTxt('part-total',  parts.length);
    setTxt('part-actif',  parts.filter(p => p.statut === 'actif').length);
    setTxt('part-inactif', parts.filter(p => p.statut !== 'actif').length);

    const cards = parts.map((p, i) => `
        <div class="cc">
            <div style="height:100px;display:flex;align-items:center;justify-content:center;background:#f8fafc;padding:1rem">
                ${p.logo
                    ? `<img src="${esc(p.logo)}" alt="${esc(p.nom)}" style="max-height:80px;max-width:100%;object-fit:contain" onerror="this.parentElement.innerHTML='<span style=font-size:2.5rem>🤝</span>'">`
                    : `<span style="font-size:2.5rem">🤝</span>`}
            </div>
            <div class="cc-b">
                <span class="st ${p.statut==='actif'?'gn':'gy'}" style="font-size:.65rem">${esc(p.statut||'actif')}</span>
                <h3 style="margin-top:.4rem">${esc(p.nom)}</h3>
                ${p.desc ? `<p style="font-size:.76rem;color:#666;margin-bottom:.6rem">${esc(p.desc)}</p>` : ''}
                ${p.lien ? `<a href="${esc(p.lien)}" target="_blank" style="font-size:.72rem;color:var(--pl)"><i class="fas fa-external-link-alt"></i> Site web</a>` : ''}
                <div class="acts" style="margin-top:.6rem">
                    <button class="btn-ed" onclick="editPartenaire(${i})"><i class="fas fa-edit"></i> Modifier</button>
                    <button class="btn-dl" onclick="deletePartenaire(${i})"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        </div>
    `).join('');

    grid.innerHTML = cards + `<div class="cc-add" onclick="openPartenaire()"><i class="fas fa-plus"></i><p>Ajouter un partenaire</p></div>`;
}

function openPartenaire(idx) {
    document.getElementById('part-edit-idx').value = idx !== undefined ? idx : -1;
    document.getElementById('part-modal-ttl').innerHTML = idx !== undefined
        ? '<i class="fas fa-edit" style="color:#ec4899"></i> Modifier le partenaire'
        : '<i class="fas fa-handshake" style="color:#ec4899"></i> Ajouter un partenaire';

    if (idx !== undefined) {
        const p = getPartenaires()[idx];
        if (p) {
            document.getElementById('part-nom').value    = p.nom || '';
            document.getElementById('part-logo').value   = p.logo || '';
            document.getElementById('part-lien').value   = p.lien || '';
            document.getElementById('part-desc').value   = p.desc || '';
            document.getElementById('part-statut').value = p.statut || 'actif';
        }
    } else {
        ['part-nom','part-logo','part-lien','part-desc'].forEach(id => { document.getElementById(id).value = ''; });
        document.getElementById('part-statut').value = 'actif';
    }
    document.getElementById('modal-partenaire').classList.add('on');
}

async function savePartenaire() {
    const nom = document.getElementById('part-nom').value.trim();
    if (!nom) { alert('Le nom est obligatoire.'); return; }

    // Logo : URL saisie ou base64 → upload dans dyg-partenaires
    let logo = document.getElementById('part-logo').value.trim();
    if (logo.startsWith('data:') && window.DYG_DB && window.DYG_DB.isAuthenticated()) {
        try {
            const slug = nom.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
            logo = await window.DYG_DB.uploadImage(logo, `logos/${slug}-${Date.now()}`, 'dyg-partenaires');
        } catch(e) { console.warn('[Partenaire] upload logo:', e.message); }
    }

    const obj = {
        nom, logo,
        lien:   document.getElementById('part-lien').value.trim(),
        desc:   document.getElementById('part-desc').value.trim(),
        statut: document.getElementById('part-statut').value,
        date:   new Date().toISOString()
    };
    const idx = Number(document.getElementById('part-edit-idx').value);
    const arr = getPartenaires();
    if (idx >= 0) { arr[idx] = { ...arr[idx], ...obj }; } else { arr.push(obj); }
    savePartenaires(arr);
    closeModal();
    renderPartenaires();
    logAction(idx >= 0 ? `Partenaire modifié : ${nom}` : `Partenaire ajouté : ${nom}`);
}

function editPartenaire(i)   { openPartenaire(i); }
function deletePartenaire(i) {
    if (!confirm('Supprimer ce partenaire ?')) return;
    const arr = getPartenaires();
    const nom = arr[i]?.nom || '';
    arr.splice(i, 1);
    savePartenaires(arr);
    renderPartenaires();
    logAction(`Partenaire supprimé : ${nom}`);
}

// ============================================================
// OFFRES (emploi / stage / appels d'offres)
// ============================================================

function getOffres() {
    return JSON.parse(localStorage.getItem('dyg_offres') || '[]');
}

function saveOffres(arr) {
    localStorage.setItem('dyg_offres', JSON.stringify(arr));
    persistCMS('offres', arr);
}

function renderOffres(items) {
    const tbody = document.getElementById('tb-offres');
    if (!tbody) return;
    const offres = (items || getOffres()).map((item, index) => ({
        ...item,
        _sourceIndex: Number.isInteger(item._sourceIndex) ? item._sourceIndex : index
    }));

    setTxt('off-total',  offres.length);
    setTxt('off-emploi', offres.filter(o => o.type === 'emploi').length);
    setTxt('off-stage',  offres.filter(o => o.type === 'stage').length);
    setTxt('off-ao',     offres.filter(o => o.type === 'appel-offres').length);

    if (!offres.length) {
        tbody.innerHTML = `<tr><td colspan="6" class="es"><i class="fas fa-briefcase"></i><p>Aucune offre publiée</p><small>Ajoutez des offres d'emploi, stages ou appels d'offres</small></td></tr>`;
        return;
    }

    const typeLbl = { emploi: 'Emploi', stage: 'Stage', 'appel-offres': "Appel d'offres" };
    const typeCol = { emploi: '#22c55e', stage: '#f59e0b', 'appel-offres': '#8b5cf6' };

    tbody.innerHTML = offres.slice().reverse().map(o => {
        const realIdx = o._sourceIndex;
        const now = new Date();
        const expired = o.deadline && new Date(o.deadline) < now;
        const dl = o.deadline ? new Date(o.deadline).toLocaleDateString('fr-FR') : '—';
        const cands = JSON.parse(localStorage.getItem('dyg_candidatures') || '[]')
            .filter(c => c.poste === o.titre).length;
        const publishedDate = o.created_at || o.date;
        const pubDate = publishedDate ? new Date(publishedDate).toLocaleDateString('fr-FR') : '—';
        const thumb = o.img
            ? `<img class="offer-thumb" src="${esc(o.img)}" alt="" onerror="this.outerHTML='<span class=&quot;offer-thumb&quot;><i class=&quot;fas fa-briefcase&quot;></i></span>'">`
            : '<span class="offer-thumb"><i class="fas fa-briefcase"></i></span>';
        return `
            <tr>
                <td>${thumb}</td>
                <td class="offer-title-cell"><strong>${esc(o.titre)}</strong><small>${esc(o.ref || `DYG-${String(realIdx + 1).padStart(3, '0')}`)} · ${cands} candidature(s)</small></td>
                <td><span style="background:${typeCol[o.type]||'#e2e8f0'}20;color:${typeCol[o.type]||'#64748b'};padding:.18rem .55rem;border-radius:4px;font-size:.7rem;font-weight:700">${esc(typeLbl[o.type]||o.type)}</span><br><small style="display:block;color:#8490a2;margin-top:.35rem">${esc(o.lieu||'Lomé, Togo')}</small></td>
                <td><select class="offer-status-select" aria-label="Statut de ${esc(o.titre)}" onchange="setOffreStatut(${realIdx},this.value)">
                    <option value="actif" ${o.statut === 'actif' ? 'selected' : ''}>Publié</option>
                    <option value="clôturé" ${o.statut === 'clôturé' ? 'selected' : ''}>Clôturé</option>
                </select></td>
                <td class="offer-date-cell"><span><i class="fas fa-clock"></i> ${pubDate}</span><br><span style="${expired?'color:#dc2626':''}"><i class="fas fa-check-circle"></i> Jusqu'au ${dl}</span></td>
                <td class="offer-action-cell"><button class="btn-ed" onclick="editOffre(${realIdx})" title="Modifier"><i class="fas fa-pen"></i></button> <button class="btn-dl" onclick="deleteOffre(${realIdx})" title="Supprimer"><i class="fas fa-trash"></i></button></td>
            </tr>
        `;
    }).join('');
}

async function setOffreStatut(index, statut) {
    const rows = getOffres();
    if (!rows[index]) return;
    rows[index].statut = statut;
    rows[index].published = statut === 'actif';
    saveOffres(rows);
    logAction(`Offre "${rows[index].titre}" → ${statut}`);
}

function filterOffres() {
    const type = document.getElementById('flt-off-type')?.value || '';
    const st   = document.getElementById('flt-off-st')?.value || '';
    const sr   = (document.getElementById('flt-off-sr')?.value || '').toLowerCase();
    let arr = getOffres().map((item, index) => ({ ...item, _sourceIndex: index }));
    if (type) arr = arr.filter(o => o.type === type);
    if (st)   arr = arr.filter(o => o.statut === st);
    if (sr)   arr = arr.filter(o => [o.titre, o.desc, o.lieu].join(' ').toLowerCase().includes(sr));
    renderOffres(arr);
}

function openOffreModal(idx) {
    document.getElementById('offre-edit-idx').value = idx !== undefined ? idx : -1;
    document.getElementById('offre-modal-ttl').innerHTML = idx !== undefined
        ? '<i class="fas fa-edit" style="color:#2c5f7f"></i> Modifier l\'offre'
        : '<i class="fas fa-briefcase" style="color:#2c5f7f"></i> Ajouter une offre';

    if (idx !== undefined) {
        const o = getOffres()[idx];
        if (o) {
            document.getElementById('offre-titre').value    = o.titre || '';
            document.getElementById('offre-type').value     = o.type || 'emploi';
            document.getElementById('offre-statut').value   = o.statut || 'actif';
            document.getElementById('offre-lieu').value     = o.lieu || 'Lomé, Togo';
            document.getElementById('offre-deadline').value = o.deadline ? o.deadline.slice(0,10) : '';
            document.getElementById('offre-img').value      = (o.img || '').startsWith('data:') ? '' : (o.img || '');
            document.getElementById('offre-img-data').value = (o.img || '').startsWith('data:') ? o.img : '';
            document.getElementById('offre-desc').value     = o.desc || '';
            applyUrlPreview(o.img || '', 'offre-img-preview', 'offre-img-icon');
        }
    } else {
        ['offre-titre','offre-desc','offre-img','offre-img-data'].forEach(id => { document.getElementById(id).value = ''; });
        document.getElementById('offre-type').value     = 'emploi';
        document.getElementById('offre-statut').value   = 'actif';
        document.getElementById('offre-lieu').value     = 'Lomé, Togo';
        document.getElementById('offre-deadline').value = '';
        applyUrlPreview('', 'offre-img-preview', 'offre-img-icon');
        const file = document.getElementById('offre-img-file');
        if (file) file.value = '';
    }
    document.getElementById('modal-offre').classList.add('on');
}

function previewOffreImage(input) {
    previewUpload(input, 'offre-img-data', 'offre-img-preview', 'offre-img-icon');
    const url = document.getElementById('offre-img');
    if (url) url.value = '';
}

async function saveOffre() {
    const titre = document.getElementById('offre-titre').value.trim();
    if (!titre) { alert('Le titre est obligatoire.'); return; }
    let img = document.getElementById('offre-img').value.trim();
    const uploaded = document.getElementById('offre-img-data').value;
    if (uploaded.startsWith('data:')) {
        if (window.DYG_DB?.isAuthenticated()) {
            try {
                const slug = titre.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'offre';
                img = await window.DYG_DB.uploadImage(uploaded, `offres/${slug}-${Date.now()}`, 'dyg-offres');
            } catch (error) {
                console.warn('[Offre] upload image :', error.message);
                img = uploaded;
            }
        } else {
            img = uploaded;
        }
    }
    const obj = {
        titre,
        type:     document.getElementById('offre-type').value,
        statut:   document.getElementById('offre-statut').value,
        lieu:     document.getElementById('offre-lieu').value.trim(),
        deadline: document.getElementById('offre-deadline').value,
        img,
        desc:     document.getElementById('offre-desc').value.trim(),
        date:     new Date().toISOString()
    };
    const idx = Number(document.getElementById('offre-edit-idx').value);
    const arr = getOffres();
    if (idx >= 0) { arr[idx] = { ...arr[idx], ...obj }; } else { arr.push(obj); }
    saveOffres(arr);
    closeModal();
    renderOffres();
    logAction(idx >= 0 ? `Offre modifiée : ${titre}` : `Offre ajoutée : ${titre}`);
}

function editOffre(i)   { openOffreModal(i); }
function deleteOffre(i) {
    if (!confirm('Supprimer cette offre ?')) return;
    const arr = getOffres();
    const titre = arr[i]?.titre || '';
    arr.splice(i, 1);
    saveOffres(arr);
    renderOffres();
    logAction(`Offre supprimée : ${titre}`);
}

// ============================================================
// DEMANDES DE SERVICE
// ============================================================

function getDemandesService() {
    return JSON.parse(localStorage.getItem('dyg_demandes_service') || '[]');
}

async function renderDemandesService(items) {
    const tbody = document.getElementById('tb-ds');
    if (!tbody) return;
    const arr = items || await getData('demandes_service');
    if (!items) window._cache.demandes_service = arr;

    setBadge('bdg-ds', arr.filter(d => d.statut === 'nouveau' || !d.statut).length);

    if (!arr.length) {
        tbody.innerHTML = `<tr><td colspan="8" class="es"><i class="fas fa-tools"></i><p>Aucune demande de service</p><small>Les demandes du formulaire apparaîtront ici</small></td></tr>`;
        return;
    }

    tbody.innerHTML = arr.map(d => {
        const realIdx = (window._cache.demandes_service || arr).indexOf(d);
        return `
            <tr>
                <td><strong style="color:var(--p)">DS-${String(realIdx+1).padStart(3,'0')}</strong></td>
                <td>${esc(d.prenom||'')} ${esc(d.nom||'')}${sourceTag(d)}</td>
                <td><div>${esc(d.email||'—')}</div><small style="color:#888">${esc(d.telephone||'')}</small></td>
                <td><span style="background:#eff6ff;color:#1d4ed8;padding:.18rem .55rem;border-radius:4px;font-size:.7rem;font-weight:700">${esc(d.service||d.prestation||'—')}</span></td>
                <td style="max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.82rem">${esc((d.description||d.message||'').substring(0,60))}…</td>
                <td><small>${fmtDate(d.date||d.created_at)}</small></td>
                <td>
                    <select onchange="changeStatutDS(${realIdx},this.value)" style="font-size:.73rem;padding:.2rem .4rem;border:1px solid #e0e5ec;border-radius:4px">
                        <option value="nouveau"  ${(d.statut==='nouveau'||!d.statut)?'selected':''}>Nouveau</option>
                        <option value="en-cours" ${(d.statut==='en-cours')?'selected':''}>En cours</option>
                        <option value="traite"   ${(d.statut==='traite')?'selected':''}>Traité</option>
                        <option value="archive"  ${(d.statut==='archive')?'selected':''}>Archivé</option>
                    </select>
                </td>
                <td>
                    <button class="btn-ed" onclick="showDetailDS(${realIdx})"><i class="fas fa-eye"></i></button>
                    <button class="btn-dl" onclick="deleteDemandeService(${realIdx})"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
    }).join('');
}

async function filterDemandesService() {
    const st   = document.getElementById('flt-ds-st')?.value || '';
    const type = document.getElementById('flt-ds-type')?.value || '';
    const sr   = (document.getElementById('flt-ds-sr')?.value || '').toLowerCase();
    const all = await getData('demandes_service');
    window._cache.demandes_service = all;
    let arr = all;
    if (st)   arr = arr.filter(d => (d.statut||'nouveau') === st);
    if (type) arr = arr.filter(d => normalizeSearch(d.service || d.prestation).includes(normalizeSearch(type)));
    if (sr)   arr = arr.filter(d => JSON.stringify(d).toLowerCase().includes(sr));
    renderDemandesService(arr);
}

async function changeStatutDS(idx, statut) {
    const arr = window._cache.demandes_service || getDemandesService();
    if (arr[idx]) {
        const previous = arr[idx].statut;
        arr[idx].statut = statut;
        if (window.DYG_DB?.isAuthenticated() && arr[idx].id) {
            if (!await window.DYG_DB.updateStatutDB('demandes_service', arr[idx].id, statut)) {
                arr[idx].statut = previous;
                showNotice('Le statut n’a pas pu être enregistré dans Supabase.', true);
                await renderDemandesService();
                return;
            }
        } else {
            localStorage.setItem('dyg_demandes_service', JSON.stringify(arr));
        }
    }
    renderDashboard();
    logAction(`Statut demande-service #${idx} → ${statut}`);
}

function showDetailDS(idx) {
    const arr = window._cache.demandes_service || getDemandesService();
    if (!arr[idx]) return;
    showDetail('demandes_service', idx);
    document.getElementById('m-ttl').textContent = 'Détail de la demande de service';
}

function deleteDemandeService(idx) {
    return deleteRecord('demandes_service', idx);
}

// (renderDashboard et renderPage sont maintenant complets dans leurs définitions originales)
