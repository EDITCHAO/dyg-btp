/**
 * DYG-BTP — Configuration Supabase
 * 
 * INSTRUCTIONS DE CONFIGURATION :
 * 1. Créer un projet sur https://supabase.com
 * 2. Aller dans Project Settings > API
 * 3. Copier l'URL du projet et la clé anon/public
 * 4. Remplacer VOTRE_URL_SUPABASE et VOTRE_ANON_KEY ci-dessous
 * 5. Exécuter le fichier supabase-setup.sql dans l'éditeur SQL de Supabase
 * 6. Appeler initSupabase() depuis admin/index.html pour activer la sync
 */

const SUPABASE_URL = 'https://kudpduceglskljzzwlzb.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_asaw-10ckpg1khGq1sJytw_EJthT1df';

// Client Supabase (nécessite le CDN ou npm @supabase/supabase-js)
let supabaseClient = null;
let supabaseSession = null;

/**
 * Initialise le client Supabase.
 * Appeler après avoir configuré SUPABASE_URL et SUPABASE_ANON_KEY.
 */
function initSupabase() {
  if (typeof window.supabase === 'undefined') {
    console.warn('[DYG-BTP Supabase] SDK non chargé. Ajouter dans <head> :\n<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js"></script>');
    return false;
  }
  if (SUPABASE_URL === 'VOTRE_URL_SUPABASE' || SUPABASE_ANON_KEY === 'VOTRE_ANON_KEY') {
    console.warn('[DYG-BTP Supabase] Configurer SUPABASE_URL et SUPABASE_ANON_KEY dans admin/supabase-config.js');
    return false;
  }
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  window.DYG_SUPABASE_CLIENT = supabaseClient;
  supabaseClient.auth.getSession().then(({ data }) => {
    supabaseSession = data?.session || null;
    window.dispatchEvent(new CustomEvent('dyg-auth-change', { detail: supabaseSession }));
  });
  supabaseClient.auth.onAuthStateChange((_event, session) => {
    supabaseSession = session;
    window.dispatchEvent(new CustomEvent('dyg-auth-change', { detail: session }));
  });
  console.log('[DYG-BTP Supabase] Client initialisé.');
  return true;
}

function isAdminSession(session) {
  const user = session?.user;
  if (!user) return false;
  const appRole = user.app_metadata?.role || user.app_metadata?.roles;
  const userRole = user.user_metadata?.role;
  if (appRole === 'admin' || userRole === 'admin') return true;
  if (Array.isArray(appRole) && appRole.includes('admin')) return true;
  // Site vitrine : tout compte Auth existant (inscription publique désactivée) est admin.
  return true;
}

/**
 * Sauvegarde une demande de devis dans Supabase.
 * @param {Object} data - Données du formulaire devis
 */
async function saveDevis(data) {
  // Toujours sauvegarder en localStorage en premier (fallback)
  const local = JSON.parse(localStorage.getItem('dyg_devis') || '[]');
  const entry = { ...data, date: data.date || new Date().toISOString(), statut: 'nouveau', source: 'formulaire_site' };
  local.push(entry);
  localStorage.setItem('dyg_devis', JSON.stringify(local));

  // Puis tenter Supabase si configuré
  if (!supabaseClient) return { success: false, source: 'localStorage', entry };
  try {
    const { data: row, error } = await supabaseClient.from('devis').insert([entry]).select().single();
    if (error) throw error;
    console.log('[DYG-BTP] Devis sauvegardé dans Supabase :', row.id);
    return { success: true, source: 'supabase', entry: row };
  } catch (err) {
    console.error('[DYG-BTP Supabase] Erreur devis :', err.message);
    return { success: false, source: 'localStorage', entry };
  }
}

/**
 * Sauvegarde un message de contact dans Supabase.
 * @param {Object} data - Données du formulaire de contact
 */
async function saveMessage(data) {
  const local = JSON.parse(localStorage.getItem('dyg_messages') || '[]');
  const entry = { ...data, date: data.date || new Date().toISOString(), statut: 'nouveau', source: 'formulaire_site' };
  local.push(entry);
  localStorage.setItem('dyg_messages', JSON.stringify(local));

  if (!supabaseClient) return { success: false, source: 'localStorage', entry };
  try {
    const { data: row, error } = await supabaseClient.from('messages').insert([entry]).select().single();
    if (error) throw error;
    return { success: true, source: 'supabase', entry: row };
  } catch (err) {
    console.error('[DYG-BTP Supabase] Erreur message :', err.message);
    return { success: false, source: 'localStorage', entry };
  }
}

/**
 * Sauvegarde une candidature dans Supabase.
 * @param {Object} data - Données du formulaire de candidature
 */
async function saveCandidature(data) {
  const local = JSON.parse(localStorage.getItem('dyg_candidatures') || '[]');
  const entry = { ...data, date: data.date || new Date().toISOString(), statut: 'nouveau', source: 'formulaire_site' };
  local.push(entry);
  localStorage.setItem('dyg_candidatures', JSON.stringify(local));

  if (!supabaseClient) return { success: false, source: 'localStorage', entry };
  try {
    const { data: row, error } = await supabaseClient.from('candidatures').insert([entry]).select().single();
    if (error) throw error;
    return { success: true, source: 'supabase', entry: row };
  } catch (err) {
    console.error('[DYG-BTP Supabase] Erreur candidature :', err.message);
    return { success: false, source: 'localStorage', entry };
  }
}

/**
 * Récupère toutes les entrées d'une table Supabase.
 * @param {'devis'|'messages'|'candidatures'|'logs'} table
 * @param {Object} options - { limit, orderBy, filter }
 */
async function getAll(table, options = {}) {
  if (!supabaseClient) {
    const local = JSON.parse(localStorage.getItem('dyg_' + table) || '[]');
    return { success: true, source: 'localStorage', data: local };
  }
  try {
    let query = supabaseClient.from(table).select('*');
    if (options.filter) query = query.match(options.filter);
    if (options.orderBy) query = query.order(options.orderBy, { ascending: false });
    if (options.limit) query = query.limit(options.limit);
    const { data, error } = await query;
    if (error) throw error;
    return { success: true, source: 'supabase', data };
  } catch (err) {
    console.error('[DYG-BTP Supabase] Erreur getAll :', err.message);
    const local = JSON.parse(localStorage.getItem('dyg_' + table) || '[]');
    return { success: false, source: 'localStorage', data: local };
  }
}

/**
 * Migration : copie les données localStorage vers Supabase.
 * À appeler une seule fois après avoir configuré Supabase.
 */
async function migrateLocalStorageToSupabase() {
  if (!supabaseClient) {
    console.warn('[DYG-BTP] Supabase non configuré. Migration impossible.');
    return;
  }
  const tables = ['devis', 'messages', 'candidatures'];
  for (const table of tables) {
    const local = JSON.parse(localStorage.getItem('dyg_' + table) || '[]');
    if (!local.length) continue;
    console.log(`[DYG-BTP] Migration de ${local.length} entrées (${table})...`);
    const { error } = await supabaseClient.from(table).upsert(local, { onConflict: 'id', ignoreDuplicates: true });
    if (error) {
      console.error(`[DYG-BTP] Erreur migration ${table} :`, error.message);
    } else {
      console.log(`[DYG-BTP] ${table} migré avec succès.`);
    }
  }
  console.log('[DYG-BTP] Migration terminée.');
}

// ============================================================
// OBJET GLOBAL DYG_DB — pont entre le back-office admin et Supabase
// Utilisé par admin.js : window.DYG_DB.getAll / updateStatutDB / ...
// Si Supabase n'est pas disponible, toutes les méthodes retombent
// automatiquement sur le localStorage (mode hors-ligne).
// ============================================================
window.DYG_DB = {
  /** Supabase est-il prêt à l'emploi ? */
  isReady() { return !!supabaseClient; },
  isAuthenticated() { return isAdminSession(supabaseSession); },

  async getSession() {
    if (!supabaseClient) return null;
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) throw error;
    supabaseSession = data.session;
    return supabaseSession;
  },

  async signIn(email, password) {
    if (!supabaseClient) throw new Error('Client Supabase indisponible.');
    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) throw error;
    supabaseSession = data.session;
    if (!isAdminSession(supabaseSession)) {
      await supabaseClient.auth.signOut();
      supabaseSession = null;
      throw new Error('Connexion refusée.');
    }
    return data.session;
  },

  async signOut() {
    if (!supabaseClient) return;
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
    supabaseSession = null;
  },

  async currentStaff() {
    const user = supabaseSession?.user;
    if (!supabaseClient || !user) return null;
    const { data, error } = await supabaseClient.from('admin_users').select('*').eq('id', user.id).maybeSingle();
    if (error) {
      if (/admin_users|schema cache|does not exist|PGRST/i.test(error.message || '')) {
        return { id: user.id, email: user.email, username: user.email || 'Administrateur', role: 'admin', actif: true };
      }
      throw error;
    }
    if (!data) {
      return { id: user.id, email: user.email, username: user.email || 'Administrateur', role: 'admin', actif: true };
    }
    return data;
  },

  async listStaff() {
    if (!supabaseClient) return [];
    const { data, error } = await supabaseClient.from('admin_users').select('*').order('created_at', { ascending: true });
    if (error) throw error;
    return data || [];
  },

  async createStaffAccount(payload) {
    if (!supabaseClient || !this.isAuthenticated()) throw new Error('Connectez-vous avec un compte administrateur.');
    const { data, error } = await supabaseClient.rpc('create_staff_account', payload);
    if (error) throw new Error(error.message || 'Création impossible.');
    return data;
  },

  async updateStaffAccount(id, role, actif) {
    if (!supabaseClient || !this.isAuthenticated()) throw new Error('Connectez-vous avec un compte administrateur.');
    const { error } = await supabaseClient.rpc('update_staff_account', { p_id: id, p_role: role, p_actif: actif });
    if (error) throw new Error(error.message || 'Modification impossible.');
  },

  /** URL du projet (debug) */
  url: SUPABASE_URL,

  /**
   * Récupère toutes les lignes d'une table, triées par date décroissante.
   * @returns {Promise<Array>}
   */
  async getAll(table) {
    if (!supabaseClient) return JSON.parse(localStorage.getItem('dyg_' + table) || '[]');
    const { data, error } = await supabaseClient
      .from(table)
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  async insertSubmission(table, row) {
    const columns = {
      devis: ['prenom', 'nom', 'organisation', 'email', 'telephone', 'prestation', 'domaine', 'message', 'statut', 'lu', 'source', 'date'],
      messages: ['prenom', 'nom', 'email', 'telephone', 'message', 'statut', 'lu', 'source', 'date'],
      demandes_service: ['prenom', 'nom', 'email', 'telephone', 'service', 'description', 'message', 'statut', 'lu', 'source', 'date'],
      candidatures: ['nom', 'prenom', 'email', 'telephone', 'poste', 'opportunite', 'message', 'cv_filename', 'cv_url', 'lettre_filename', 'lettre_url', 'experience', 'disponibilite', 'formation', 'departement', 'statut', 'lu', 'source', 'date']
    };
    if (!supabaseClient || !columns[table]) return false;
    const clean = {};
    columns[table].forEach(key => {
      if (row[key] !== undefined && row[key] !== null && row[key] !== '') clean[key] = row[key];
    });
    clean.statut = 'nouveau';
    if (clean.lu === undefined) clean.lu = false;
    clean.source = clean.source || 'formulaire_site';
    const { error } = await supabaseClient.from(table).insert([clean]);
    if (error) throw error;
    return true;
  },

  async insertPublic(table, row) {
    return this.insertSubmission(table, row);
  },

  async getContent(kind, publicOnly = false) {
    if (!supabaseClient) return null;
    let query = supabaseClient.from('cms_content').select('id,kind,payload,published,position,updated_at').eq('kind', kind);
    if (publicOnly || !this.isAuthenticated()) query = query.eq('published', true);
    const { data, error } = await query.order('position', { ascending: true }).order('updated_at', { ascending: false });
    if (error) throw error;
    return (data || []).map(row => ({ ...row.payload, id: row.id, published: row.published, position: row.position }));
  },

  async replaceContent(kind, items) {
    if (!supabaseClient || !this.isAuthenticated()) return false;
    const prepared = items.map((item, index) => {
      const id = item.id || createContentId();
      item.id = id;
      const { id: _id, published: _published, position: _position, ...payload } = item;
      const published = item.statut
        ? !['brouillon', 'masqué', 'inactif', 'clôturé'].includes(item.statut)
        : item.published !== false;
      return { id, kind, payload, published, position: item.position ?? index, updated_at: new Date().toISOString() };
    });
    const { data: existing, error: readError } = await supabaseClient.from('cms_content').select('id').eq('kind', kind);
    if (readError) throw readError;
    if (prepared.length) {
      const { error } = await supabaseClient.from('cms_content').upsert(prepared, { onConflict: 'id' });
      if (error) throw error;
    }
    const keep = new Set(prepared.map(row => row.id));
    const removed = (existing || []).filter(row => !keep.has(row.id)).map(row => row.id);
    if (removed.length) {
      const { error } = await supabaseClient.from('cms_content').delete().in('id', removed);
      if (error) throw error;
    }
    return true;
  },

  /** Met à jour le statut d'une ligne. */
  async updateStatutDB(table, id, statut) {
    if (!supabaseClient || !id) return false;
    const { error } = await supabaseClient.from(table).update({ statut }).eq('id', id);
    if (error) { console.warn('[DYG_DB] updateStatut :', error.message); return false; }
    return true;
  },

  /** Marque une ligne comme lue. */
  async markReadDB(table, id) {
    if (!supabaseClient || !id) return false;
    const { error } = await supabaseClient.from(table).update({ lu: true }).eq('id', id);
    if (error) { console.warn('[DYG_DB] markRead :', error.message); return false; }
    return true;
  },

  /** Supprime une ligne par son id. */
  async deleteRow(table, id) {
    if (!supabaseClient || !id) return false;
    const { error } = await supabaseClient.from(table).delete().eq('id', id);
    if (error) { console.warn('[DYG_DB] deleteRow :', error.message); return false; }
    return true;
  },

  /** Ajoute une entrée dans le journal de sécurité. */
  async logAction(action) {
    if (!supabaseClient || !this.isAuthenticated()) return;
    const email = supabaseSession?.user?.email || 'Administrateur';
    try { await supabaseClient.from('logs').insert([{ action, user: email }]); }
    catch (e) { /* silencieux */ }
  },

  /** Copie les données localStorage vers Supabase (bouton Sync). */
  async migrateToSupabase() {
    if (!supabaseClient || !this.isAuthenticated()) { alert('Connectez-vous avec un compte administrateur Supabase.'); return; }
    if (!confirm('Copier toutes les données locales vers Supabase ?\nInclut : devis, messages, candidatures, membres, témoignages.')) return;
    let total = 0;
    for (const t of ['devis','messages','candidatures','demandes_service']) {
      const local = JSON.parse(localStorage.getItem('dyg_' + t) || '[]');
      if (!local.length) continue;
      const rows = local.map(({ id, ...r }) => r);
      const { error } = await supabaseClient.from(t).insert(rows);
      if (error) console.error('[DYG_DB] ' + t + ' :', error.message);
      else { total += rows.length; }
    }
    for (const eq of ['administration','travaux','qhse']) {
      const local = JSON.parse(localStorage.getItem('dyg_membres_' + eq) || '[]');
      if (!local.length) continue;
      const rows = local.map((m, i) => ({ equipe: eq, nom: m.nom, poste: m.poste, dept: m.dept||null, email: m.email||null, description: m.desc||null, photo_url: m.photo||null, position: i, statut: m.statut||'publié' }));
      const { error } = await supabaseClient.from('membres_equipe').insert(rows);
      if (error) console.error('[DYG_DB] membres_' + eq + ' :', error.message);
      else total += rows.length;
    }
    const temos = JSON.parse(localStorage.getItem('dyg_temoignages') || '[]');
    if (temos.length) {
      const rows = temos.map((t, i) => ({ nom: t.nom, role: t.role, texte: t.texte, note: t.note||5, avatar_url: t.avatar||null, statut: t.statut||'publié', une: !!t.une, position: i }));
      const { error } = await supabaseClient.from('temoignages').insert(rows);
      if (!error) total += rows.length;
    }
    alert('✅ ' + total + ' enregistrement(s) copié(s) vers Supabase.');
  },

  // ── STORAGE ───────────────────────────────────────────────

  /**
   * Upload une image dans un bucket Supabase Storage.
   * @param {File|string} fileOrBase64 - Fichier File ou data:image/xxx;base64,...
   * @param {string} path   - Chemin dans le bucket (ex: 'membres/jean-dupont')
   * @param {string} bucket - Nom du bucket (défaut: 'dyg-equipe')
   *   • 'dyg-equipe'       → photos de profil membres
   *   • 'dyg-realisations' → photos projets/portfolio
   *   • 'dyg-articles'     → images articles/actualités
   *   • 'dyg-partenaires'  → logos partenaires
   *   • 'dyg-temoignages'  → avatars clients témoignages
   * @returns {Promise<string>} URL publique de l'image
   */
  async uploadImage(fileOrBase64, path, bucket) {
    if (!supabaseClient || !this.isAuthenticated())
      throw new Error('Authentification requise pour uploader une image.');

    const BUCKET = bucket || 'dyg-equipe';

    let blob;
    if (typeof fileOrBase64 === 'string' && fileOrBase64.startsWith('data:')) {
      const [meta, b64] = fileOrBase64.split(',');
      const mime = meta.match(/:(.*?);/)[1];
      const bin = atob(b64);
      const arr = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      blob = new Blob([arr], { type: mime });
    } else {
      blob = fileOrBase64;
    }
    const ext  = (blob.type || 'image/jpeg').split('/')[1].split('+')[0];
    const full = path.includes('.') ? path : path + '.' + ext;

    const { error } = await supabaseClient.storage.from(BUCKET).upload(full, blob, { upsert: true, contentType: blob.type });
    if (error) throw new Error('Upload échoué (' + BUCKET + ') : ' + error.message);

    // Récupérer l'URL publique SANS transformation (qualité originale)
    const { data } = supabaseClient.storage.from(BUCKET).getPublicUrl(full);
    return data.publicUrl;
  },

  getPublicUrl(path, bucket) {
    if (!supabaseClient) return null;
    const BUCKET = bucket || 'dyg-equipe';
    const { data } = supabaseClient.storage.from(BUCKET).getPublicUrl(path);
    return data?.publicUrl || null;
  },

  async deleteImage(path, bucket) {
    if (!supabaseClient) return;
    const BUCKET = bucket || 'dyg-equipe';
    await supabaseClient.storage.from(BUCKET).remove([path]);
  },

  /**
   * Envoie un CV ou une lettre (PDF, DOC, DOCX) dans le bucket privé dyg-candidatures.
   * Accessible aux visiteurs : la lecture reste réservée à l'administrateur.
   * @returns {Promise<{path:string, filename:string}>}
   */
  async uploadPublicFile(file, folder) {
    if (!supabaseClient) throw new Error('Le stockage des documents est indisponible.');
    if (!file) throw new Error('Aucun fichier sélectionné.');
    const ext = String(file.name || '').split('.').pop().toLowerCase();
    const types = {
      pdf: 'application/pdf',
      doc: 'application/msword',
      docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    };
    if (!types[ext]) throw new Error('Format accepté : PDF, DOC ou DOCX.');
    if (file.size > 5 * 1024 * 1024) throw new Error('Fichier trop lourd (maximum 5 Mo).');
    const id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const path = `${folder}/${id}.${ext}`;
    const { error } = await supabaseClient.storage.from('dyg-candidatures').upload(path, file, {
      contentType: types[ext],
      upsert: false
    });
    if (error) throw new Error(error.message || 'Envoi du document impossible.');
    return { path, filename: file.name };
  },

  async signedFileUrl(path) {
    if (!supabaseClient || !this.isAuthenticated()) throw new Error('Connexion administrateur requise.');
    const clean = String(path || '').replace(/^dyg-candidatures\//, '');
    const { data, error } = await supabaseClient.storage.from('dyg-candidatures').createSignedUrl(clean, 3600);
    if (error || !data?.signedUrl) throw new Error(error?.message || 'Lien temporaire indisponible.');
    return data.signedUrl;
  },

  /**
   * Corrige une URL Supabase Storage pour forcer la qualité maximale.
   * Fonctionne sur les URLs déjà sauvegardées sans paramètre qualité.
   */
  fixImageUrl(url) {
    if (!url || typeof url !== 'string') return url;
    // Si c'est déjà une URL Supabase storage
    if (url.includes('.supabase.co/storage/') || url.includes('supabase.co/storage')) {
      // Supprimer les anciens paramètres de transformation et forcer quality=100
      const base = url.split('?')[0];
      return base;
    }
    return url;
  },

  // ── MEMBRES ───────────────────────────────────────────────

  async getMembres(equipe) {
    const local = JSON.parse(localStorage.getItem('dyg_membres_' + equipe) || '[]');
    if (!supabaseClient) return local;
    const { data, error } = await supabaseClient.from('membres_equipe').select('*').eq('equipe', equipe).order('position');
    if (error) { console.warn('[DYG_DB] getMembres:', error.message); return local; }
    if (!data?.length) return local;
    return data.map(r => ({ ...r, photo: r.photo_url, desc: r.description || r.desc || '' }));
  },

  async saveMembre(m) {
    if (!supabaseClient || !this.isAuthenticated()) return null;
    const row = { equipe: m.equipe, nom: m.nom, poste: m.poste, dept: m.dept||null, email: m.email||null, description: m.desc||null, photo_url: m.photo||null, position: m.position||0, statut: m.statut||'publié', updated_at: new Date().toISOString() };
    if (m.id) {
      const { data, error } = await supabaseClient.from('membres_equipe').update(row).eq('id', m.id).select().single();
      if (error) throw error; return data;
    }
    const { data, error } = await supabaseClient.from('membres_equipe').insert([row]).select().single();
    if (error) throw error; return data;
  },

  async deleteMembre(id) {
    if (!supabaseClient || !this.isAuthenticated()) return;
    const { error } = await supabaseClient.from('membres_equipe').delete().eq('id', id);
    if (error) throw error;
  },

  // ── TÉMOIGNAGES ───────────────────────────────────────────

  async getTemoignages() {
    if (!supabaseClient) return JSON.parse(localStorage.getItem('dyg_temoignages') || '[]');
    const { data, error } = await supabaseClient.from('temoignages').select('*').order('position');
    if (error) { console.warn('[DYG_DB] getTemoignages:', error.message); return []; }
    return (data || []).map(r => ({ ...r, avatar: r.avatar_url }));
  },

  async saveTemoignage(t) {
    if (!supabaseClient || !this.isAuthenticated()) return null;
    const row = { nom: t.nom, role: t.role, texte: t.texte, note: t.note||5, avatar_url: t.avatar||null, statut: t.statut||'publié', une: !!t.une, position: t.position||0, updated_at: new Date().toISOString() };
    if (t.id) {
      const { data, error } = await supabaseClient.from('temoignages').update(row).eq('id', t.id).select().single();
      if (error) throw error; return data;
    }
    const { data, error } = await supabaseClient.from('temoignages').insert([row]).select().single();
    if (error) throw error; return data;
  },

  async deleteTemoignage(id) {
    if (!supabaseClient || !this.isAuthenticated()) return;
    const { error } = await supabaseClient.from('temoignages').delete().eq('id', id);
    if (error) throw error;
  }
};

function createContentId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0;
    return (c === 'x' ? r : (r & 3 | 8)).toString(16);
  });
}

// Initialisation automatique au chargement du script
initSupabase();

// Export pour utilisation modulaire
if (typeof module !== 'undefined') {
  module.exports = { initSupabase, saveDevis, saveMessage, saveCandidature, getAll, migrateLocalStorageToSupabase };
}
