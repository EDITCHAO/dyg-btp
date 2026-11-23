/**
 * DYG-BTP — Configuration Supabase
 *
 * URL  : https://kudpduceglskljzzwlzb.supabase.co
 * Clé  : sb_publishable_asaw-10ckpg1khGq1sJytw_EJthT1df  (anon/publique)
 */

const SUPABASE_URL = 'https://kudpduceglskljzzwlzb.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_asaw-10ckpg1khGq1sJytw_EJthT1df';

let supabaseClient = null;
let supabaseSession = null;

/**
 * Initialise le client Supabase.
 */
function initSupabase() {
  if (typeof window.supabase === 'undefined') {
    console.warn('[DYG-BTP Supabase] SDK non chargé. Ajouter dans <head> :\n<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js"></script>');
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
  // Site vitrine : tout compte Auth existant est admin.
  return true;
}

/**
 * Sauvegarde une demande de devis dans Supabase.
 */
async function saveDevis(data) {
  const entry = { ...data, date: data.date || new Date().toISOString(), statut: 'nouveau', source: 'formulaire_site' };
  if (!supabaseClient) return { success: false, source: 'none', entry };
  try {
    const { data: row, error } = await supabaseClient.from('devis').insert([entry]).select().single();
    if (error) throw error;
    console.log('[DYG-BTP] Devis sauvegardé dans Supabase :', row.id);
    return { success: true, source: 'supabase', entry: row };
  } catch (err) {
    console.error('[DYG-BTP Supabase] Erreur devis :', err.message);
    return { success: false, source: 'none', entry };
  }
}

/**
 * Sauvegarde un message de contact dans Supabase.
 */
async function saveMessage(data) {
  const entry = { ...data, date: data.date || new Date().toISOString(), statut: 'nouveau', source: 'formulaire_site' };
  if (!supabaseClient) return { success: false, source: 'none', entry };
  try {
    const { data: row, error } = await supabaseClient.from('messages').insert([entry]).select().single();
    if (error) throw error;
    return { success: true, source: 'supabase', entry: row };
  } catch (err) {
    console.error('[DYG-BTP Supabase] Erreur message :', err.message);
    return { success: false, source: 'none', entry };
  }
}

/**
 * Sauvegarde une candidature dans Supabase.
 */
async function saveCandidature(data) {
  const entry = { ...data, date: data.date || new Date().toISOString(), statut: 'nouveau', source: 'formulaire_site' };
  if (!supabaseClient) return { success: false, source: 'none', entry };
  try {
    const { data: row, error } = await supabaseClient.from('candidatures').insert([entry]).select().single();
    if (error) throw error;
    return { success: true, source: 'supabase', entry: row };
  } catch (err) {
    console.error('[DYG-BTP Supabase] Erreur candidature :', err.message);
    return { success: false, source: 'none', entry };
  }
}

// ============================================================
// OBJET GLOBAL DYG_DB
// ============================================================
window.DYG_DB = {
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

  url: SUPABASE_URL,

  /**
   * Récupère toutes les lignes d'une table, triées par date décroissante.
   */
  async getAll(table) {
    if (!supabaseClient) return [];
    const { data, error } = await supabaseClient
      .from(table)
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      console.error('[DYG_DB] getAll(' + table + ') :', error.message);
      return [];
    }
    return data || [];
  },

  async insertSubmission(table, row) {
    const allowedTables = ['devis', 'messages', 'candidatures', 'demandes_service'];
    if (!supabaseClient || !allowedTables.includes(table)) return false;
    const { error } = await supabaseClient.from(table).insert([row]);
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

  async updateStatutDB(table, id, statut) {
    if (!supabaseClient || !id) return false;
    const { error } = await supabaseClient.from(table).update({ statut }).eq('id', id);
    if (error) { console.warn('[DYG_DB] updateStatut :', error.message); return false; }
    return true;
  },

  /** Alias exposé pour admin.js */
  async updateStatut(table, id, statut) {
    return this.updateStatutDB(table, id, statut);
  },

  async markReadDB(table, id) {
    if (!supabaseClient || !id) return false;
    const { error } = await supabaseClient.from(table).update({ lu: true }).eq('id', id);
    if (error) { console.warn('[DYG_DB] markRead :', error.message); return false; }
    return true;
  },

  /** Alias exposé pour admin.js */
  async markRead(table, id) {
    return this.markReadDB(table, id);
  },

  async deleteRow(table, id) {
    if (!supabaseClient || !id) return false;
    const { error } = await supabaseClient.from(table).delete().eq('id', id);
    if (error) { console.warn('[DYG_DB] deleteRow :', error.message); return false; }
    return true;
  },

  async logAction(action) {
    if (!supabaseClient || !this.isAuthenticated()) return;
    try { await supabaseClient.from('logs').insert([{ action, user: 'Administrateur' }]); }
    catch (e) { /* silencieux */ }
  },

  // ── STORAGE ───────────────────────────────────────────────

  /**
   * Upload une image dans un bucket Supabase Storage.
   * @param {File|string} fileOrBase64
   * @param {string} path
   * @param {string} bucket
   * @returns {Promise<string>} URL publique avec ?quality=100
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

    const { data } = supabaseClient.storage.from(BUCKET).getPublicUrl(full);
    return data.publicUrl + '?quality=100';
  },

  getPublicUrl(path, bucket) {
    if (!supabaseClient) return null;
    const BUCKET = bucket || 'dyg-equipe';
    const { data } = supabaseClient.storage.from(BUCKET).getPublicUrl(path);
    return data?.publicUrl ? data.publicUrl + '?quality=100' : null;
  },

  async deleteImage(path, bucket) {
    if (!supabaseClient) return;
    const BUCKET = bucket || 'dyg-equipe';
    await supabaseClient.storage.from(BUCKET).remove([path]);
  },

  fixImageUrl(url) {
    if (!url || typeof url !== 'string') return url;
    if (url.includes('.supabase.co/storage/') || url.includes('supabase.co/storage')) {
      const base = url.split('?')[0];
      return base + '?quality=100';
    }
    return url;
  },

  // ── MEMBRES ───────────────────────────────────────────────

  async getMembres(equipe) {
    if (!supabaseClient) return [];
    const { data, error } = await supabaseClient
      .from('membres_equipe')
      .select('*')
      .eq('equipe', equipe)
      .order('position');
    if (error) {
      console.warn('[DYG_DB] getMembres:', error.message);
      return [];
    }
    return (data || []).map(r => ({ ...r, photo: r.photo_url, desc: r.description || r.desc || '' }));
  },

  async saveMembre(m) {
    if (!supabaseClient || !this.isAuthenticated()) return null;
    const row = {
      equipe: m.equipe,
      nom: m.nom,
      poste: m.poste,
      dept: m.dept || null,
      email: m.email || null,
      description: m.desc || null,
      photo_url: m.photo || null,
      position: m.position || 0,
      statut: m.statut || 'publié',
      updated_at: new Date().toISOString()
    };
    if (m.id) {
      const { data, error } = await supabaseClient.from('membres_equipe').update(row).eq('id', m.id).select().single();
      if (error) throw error;
      return data;
    }
    const { data, error } = await supabaseClient.from('membres_equipe').insert([row]).select().single();
    if (error) throw error;
    return data;
  },

  async deleteMembre(id) {
    if (!supabaseClient || !this.isAuthenticated()) return;
    const { error } = await supabaseClient.from('membres_equipe').delete().eq('id', id);
    if (error) throw error;
  },

  // ── TÉMOIGNAGES ───────────────────────────────────────────

  async getTemoignages(pubOnly) {
    if (!supabaseClient) return [];
    let query = supabaseClient.from('temoignages').select('*').order('position');
    if (pubOnly) query = query.eq('statut', 'publié');
    const { data, error } = await query;
    if (error) { console.warn('[DYG_DB] getTemoignages:', error.message); return []; }
    return (data || []).map(r => ({ ...r, avatar: r.avatar_url }));
  },

  async saveTemoignage(t) {
    if (!supabaseClient || !this.isAuthenticated()) return null;
    const row = {
      nom: t.nom,
      role: t.role,
      texte: t.texte,
      note: t.note || 5,
      avatar_url: t.avatar || null,
      statut: t.statut || 'publié',
      une: !!t.une,
      position: t.position || 0,
      updated_at: new Date().toISOString()
    };
    if (t.id) {
      const { data, error } = await supabaseClient.from('temoignages').update(row).eq('id', t.id).select().single();
      if (error) throw error;
      return data;
    }
    const { data, error } = await supabaseClient.from('temoignages').insert([row]).select().single();
    if (error) throw error;
    return data;
  },

  async deleteTemoignage(id) {
    if (!supabaseClient || !this.isAuthenticated()) return;
    const { error } = await supabaseClient.from('temoignages').delete().eq('id', id);
    if (error) throw error;
  },

  // ── ARTICLES ───────────────────────────────────────────────

  async getArticles(pubOnly) {
    if (!supabaseClient) return [];
    let query = supabaseClient.from('articles').select('*').order('position');
    if (pubOnly) query = query.eq('statut', 'publié');
    const { data, error } = await query;
    if (error) { console.warn('[DYG_DB] getArticles:', error.message); return []; }
    return data || [];
  },

  async saveArticle(a) {
    if (!supabaseClient || !this.isAuthenticated()) return null;
    const row = {
      titre: a.titre,
      cat: a.cat || null,
      resume: a.resume || null,
      contenu: a.contenu || null,
      img_url: a.img || null,
      auteur: a.auteur || 'DYG-BTP',
      statut: a.statut || 'publié',
      une: !!a.une,
      position: a.position || 0,
      updated_at: new Date().toISOString()
    };
    if (a.id) {
      const { data, error } = await supabaseClient.from('articles').update(row).eq('id', a.id).select().single();
      if (error) throw error;
      return data;
    }
    const { data, error } = await supabaseClient.from('articles').insert([row]).select().single();
    if (error) throw error;
    return data;
  },

  async deleteArticle(id) {
    if (!supabaseClient || !this.isAuthenticated()) return;
    const { error } = await supabaseClient.from('articles').delete().eq('id', id);
    if (error) throw error;
  },

  // ── PARTENAIRES ───────────────────────────────────────────

  async getPartenaires(pubOnly) {
    if (!supabaseClient) return [];
    let query = supabaseClient.from('partenaires').select('*').order('position');
    if (pubOnly) query = query.eq('statut', 'actif');
    const { data, error } = await query;
    if (error) { console.warn('[DYG_DB] getPartenaires:', error.message); return []; }
    return data || [];
  },

  async savePartenaire(p) {
    if (!supabaseClient || !this.isAuthenticated()) return null;
    const row = {
      nom: p.nom,
      logo_url: p.logo || null,
      lien: p.lien || null,
      desc: p.desc || null,
      statut: p.statut || 'actif',
      position: p.position || 0,
      updated_at: new Date().toISOString()
    };
    if (p.id) {
      const { data, error } = await supabaseClient.from('partenaires').update(row).eq('id', p.id).select().single();
      if (error) throw error;
      return data;
    }
    const { data, error } = await supabaseClient.from('partenaires').insert([row]).select().single();
    if (error) throw error;
    return data;
  },

  async deletePartenaire(id) {
    if (!supabaseClient || !this.isAuthenticated()) return;
    const { error } = await supabaseClient.from('partenaires').delete().eq('id', id);
    if (error) throw error;
  },

  // ── OFFRES ────────────────────────────────────────────────

  async getOffres() {
    if (!supabaseClient) return [];
    const { data, error } = await supabaseClient.from('offres').select('*').order('created_at', { ascending: false });
    if (error) { console.warn('[DYG_DB] getOffres:', error.message); return []; }
    return data || [];
  },

  async saveOffre(o) {
    if (!supabaseClient || !this.isAuthenticated()) return null;
    const row = {
      titre: o.titre,
      type: o.type || 'emploi',
      statut: o.statut || 'actif',
      lieu: o.lieu || null,
      deadline: o.deadline || null,
      img_url: o.img || null,
      desc: o.desc || null,
      ref: o.ref || null,
      dept: o.dept || null,
      contrat: o.contrat || null,
      updated_at: new Date().toISOString()
    };
    if (o.id) {
      const { data, error } = await supabaseClient.from('offres').update(row).eq('id', o.id).select().single();
      if (error) throw error;
      return data;
    }
    const { data, error } = await supabaseClient.from('offres').insert([row]).select().single();
    if (error) throw error;
    return data;
  },

  async deleteOffre(id) {
    if (!supabaseClient || !this.isAuthenticated()) return;
    const { error } = await supabaseClient.from('offres').delete().eq('id', id);
    if (error) throw error;
  },

  // ── SOUMISSIONS (lecture) ─────────────────────────────────

  async getDevis() {
    return this.getAll('devis');
  },

  async getMessages() {
    return this.getAll('messages');
  },

  async getCandidatures() {
    return this.getAll('candidatures');
  },

  async getDemandesService() {
    return this.getAll('demandes_service');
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
  module.exports = { initSupabase, saveDevis, saveMessage, saveCandidature };
}
