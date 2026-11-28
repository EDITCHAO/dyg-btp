-- ============================================================
-- DYG-BTP — Configuration Base de Données Supabase (v3)
-- Exécuter dans : https://supabase.com > SQL Editor > New Query
-- Le script est IDEMPOTENT : vous pouvez le relancer sans risque.
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- 1. TABLE : devis
-- ============================================================
CREATE TABLE IF NOT EXISTS public.devis (
  id           UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  prenom       TEXT,
  nom          TEXT,
  organisation TEXT,
  email        TEXT,
  telephone    TEXT,
  prestation   TEXT,
  domaine      TEXT,
  message      TEXT,
  statut       TEXT NOT NULL DEFAULT 'nouveau',
  lu           BOOLEAN NOT NULL DEFAULT FALSE,
  source       TEXT DEFAULT 'formulaire_site',
  date         TIMESTAMPTZ DEFAULT NOW(),
  created_at   TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.devis ADD COLUMN IF NOT EXISTS prenom       TEXT;
ALTER TABLE public.devis ADD COLUMN IF NOT EXISTS organisation TEXT;
ALTER TABLE public.devis ADD COLUMN IF NOT EXISTS telephone    TEXT;
ALTER TABLE public.devis ADD COLUMN IF NOT EXISTS lu           BOOLEAN DEFAULT FALSE;
UPDATE public.devis SET statut = 'en-cours' WHERE statut = 'en_cours';
UPDATE public.devis SET lu = FALSE WHERE lu IS NULL;
ALTER TABLE public.devis DROP CONSTRAINT IF EXISTS devis_statut_check;
ALTER TABLE public.devis ADD CONSTRAINT devis_statut_check
  CHECK (statut IN ('nouveau','en-cours','traite','archive')) NOT VALID;

-- ============================================================
-- 2. TABLE : messages
-- ============================================================
CREATE TABLE IF NOT EXISTS public.messages (
  id          UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  prenom      TEXT,
  nom         TEXT,
  email       TEXT,
  telephone   TEXT,
  message     TEXT,
  statut      TEXT NOT NULL DEFAULT 'nouveau',
  lu          BOOLEAN NOT NULL DEFAULT FALSE,
  source      TEXT DEFAULT 'formulaire_site',
  date        TIMESTAMPTZ DEFAULT NOW(),
  created_at  TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.messages ADD COLUMN IF NOT EXISTS prenom    TEXT;
ALTER TABLE public.messages ADD COLUMN IF NOT EXISTS telephone TEXT;
ALTER TABLE public.messages ADD COLUMN IF NOT EXISTS lu        BOOLEAN DEFAULT FALSE;
UPDATE public.messages SET lu = FALSE WHERE lu IS NULL;
ALTER TABLE public.messages DROP CONSTRAINT IF EXISTS messages_statut_check;
ALTER TABLE public.messages ADD CONSTRAINT messages_statut_check
  CHECK (statut IN ('nouveau','lu','archive')) NOT VALID;

-- ============================================================
-- 3. TABLE : candidatures
-- ============================================================
CREATE TABLE IF NOT EXISTS public.candidatures (
  id            UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  nom           TEXT,
  prenom        TEXT,
  email         TEXT,
  telephone     TEXT,
  poste         TEXT,
  opportunite   TEXT,
  message       TEXT,
  cv_filename   TEXT,
  cv_url        TEXT,
  experience    TEXT,
  disponibilite TEXT,
  formation     TEXT,
  departement   TEXT,
  statut        TEXT NOT NULL DEFAULT 'nouveau',
  lu            BOOLEAN NOT NULL DEFAULT FALSE,
  source        TEXT DEFAULT 'formulaire_site',
  date          TIMESTAMPTZ DEFAULT NOW(),
  created_at    TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.candidatures ADD COLUMN IF NOT EXISTS prenom        TEXT;
ALTER TABLE public.candidatures ADD COLUMN IF NOT EXISTS telephone     TEXT;
ALTER TABLE public.candidatures ADD COLUMN IF NOT EXISTS experience    TEXT;
ALTER TABLE public.candidatures ADD COLUMN IF NOT EXISTS disponibilite TEXT;
ALTER TABLE public.candidatures ADD COLUMN IF NOT EXISTS formation     TEXT;
ALTER TABLE public.candidatures ADD COLUMN IF NOT EXISTS departement   TEXT;
ALTER TABLE public.candidatures ADD COLUMN IF NOT EXISTS lu              BOOLEAN DEFAULT FALSE;
ALTER TABLE public.candidatures ADD COLUMN IF NOT EXISTS lettre_filename TEXT;
ALTER TABLE public.candidatures ADD COLUMN IF NOT EXISTS lettre_url      TEXT;
UPDATE public.candidatures SET statut = 'en-cours' WHERE statut = 'en_cours';
UPDATE public.candidatures SET lu = FALSE WHERE lu IS NULL;
ALTER TABLE public.candidatures DROP CONSTRAINT IF EXISTS candidatures_statut_check;
ALTER TABLE public.candidatures ADD CONSTRAINT candidatures_statut_check
  CHECK (statut IN ('nouveau','en-cours','retenu','refuse','archive')) NOT VALID;

-- ============================================================
-- 4. TABLE : demandes_service
-- ============================================================
CREATE TABLE IF NOT EXISTS public.demandes_service (
  id          UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  prenom      TEXT,
  nom         TEXT,
  email       TEXT,
  telephone   TEXT,
  service     TEXT,
  description TEXT,
  message     TEXT,
  statut      TEXT NOT NULL DEFAULT 'nouveau',
  lu          BOOLEAN NOT NULL DEFAULT FALSE,
  source      TEXT DEFAULT 'formulaire_site',
  date        TIMESTAMPTZ DEFAULT NOW(),
  created_at  TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.demandes_service ADD COLUMN IF NOT EXISTS prenom    TEXT;
ALTER TABLE public.demandes_service ADD COLUMN IF NOT EXISTS telephone TEXT;
ALTER TABLE public.demandes_service ADD COLUMN IF NOT EXISTS lu        BOOLEAN DEFAULT FALSE;
UPDATE public.demandes_service SET lu = FALSE WHERE lu IS NULL;

-- ============================================================
-- 5. TABLE : membres_equipe  ← NOUVEAU
-- Stocke les membres des équipes Administration, Travaux, QHSE
-- ============================================================
CREATE TABLE IF NOT EXISTS public.membres_equipe (
  id         UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  equipe     TEXT NOT NULL CHECK (equipe IN ('administration','travaux','qhse')),
  nom        TEXT NOT NULL,
  poste      TEXT NOT NULL,
  dept       TEXT,
  email      TEXT,
  description       TEXT,
  photo_url  TEXT,   -- URL publique dans le bucket Storage
  position   INTEGER NOT NULL DEFAULT 0,
  statut     TEXT NOT NULL DEFAULT 'publié' CHECK (statut IN ('publié','masqué')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_membres_equipe ON public.membres_equipe(equipe, position);
COMMENT ON TABLE public.membres_equipe IS 'Membres des équipes DYG-BTP (Administration, Travaux, QHSE)';

-- ============================================================
-- 6. TABLE : temoignages  ← NOUVEAU
-- ============================================================
CREATE TABLE IF NOT EXISTS public.temoignages (
  id         UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  nom        TEXT NOT NULL,
  role       TEXT,
  texte      TEXT NOT NULL,
  note       SMALLINT DEFAULT 5 CHECK (note BETWEEN 1 AND 5),
  avatar_url TEXT,
  statut     TEXT NOT NULL DEFAULT 'publié' CHECK (statut IN ('publié','masqué')),
  une        BOOLEAN NOT NULL DEFAULT FALSE,
  position   INTEGER NOT NULL DEFAULT 0,
  date       TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_temoignages_statut ON public.temoignages(statut, une);
COMMENT ON TABLE public.temoignages IS 'Témoignages et avis clients DYG-BTP';

-- ============================================================
-- 7. TABLE : articles  ← NOUVEAU
-- ============================================================
CREATE TABLE IF NOT EXISTS public.articles (
  id         UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  titre      TEXT NOT NULL,
  cat        TEXT DEFAULT 'actualité',
  resume     TEXT,
  contenu    TEXT,
  img_url    TEXT,
  auteur     TEXT DEFAULT 'DYG-BTP',
  une        BOOLEAN NOT NULL DEFAULT FALSE,
  statut     TEXT NOT NULL DEFAULT 'publié' CHECK (statut IN ('publié','brouillon')),
  position   INTEGER NOT NULL DEFAULT 0,
  date       TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_articles_statut ON public.articles(statut, date DESC);
COMMENT ON TABLE public.articles IS 'Articles et actualités DYG-BTP';

-- ============================================================
-- 8. TABLE : partenaires  ← NOUVEAU
-- ============================================================
CREATE TABLE IF NOT EXISTS public.partenaires (
  id         UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  nom        TEXT NOT NULL,
  logo_url   TEXT,
  lien       TEXT,
  description       TEXT,
  statut     TEXT NOT NULL DEFAULT 'actif' CHECK (statut IN ('actif','inactif')),
  position   INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
COMMENT ON TABLE public.partenaires IS 'Partenaires DYG-BTP';

-- ============================================================
-- 9. TABLE : offres  ← NOUVEAU
-- ============================================================
CREATE TABLE IF NOT EXISTS public.offres (
  id         UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  titre      TEXT NOT NULL,
  type       TEXT NOT NULL DEFAULT 'emploi' CHECK (type IN ('emploi','stage','appel-offres')),
  lieu       TEXT DEFAULT 'Lomé, Togo',
  deadline   DATE,
  description       TEXT,
  statut     TEXT NOT NULL DEFAULT 'actif' CHECK (statut IN ('actif','clôturé')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_offres_type_statut ON public.offres(type, statut);
COMMENT ON TABLE public.offres IS 'Offres d''emploi, stages et appels d''offres DYG-BTP';

-- ============================================================
-- 10. TABLE : logs
-- ============================================================
CREATE TABLE IF NOT EXISTS public.logs (
  id         BIGSERIAL PRIMARY KEY,
  date       TIMESTAMPTZ DEFAULT NOW(),
  action     TEXT NOT NULL,
  "user"     TEXT DEFAULT 'Administrateur',
  ip         TEXT,
  details    JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_logs_date ON public.logs(created_at DESC);

-- ============================================================
-- 11. TABLE : cms_content (générique)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.cms_content (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  kind       TEXT NOT NULL,
  payload    JSONB NOT NULL DEFAULT '{}'::jsonb,
  published  BOOLEAN NOT NULL DEFAULT TRUE,
  position   INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_cms_content_kind_position ON public.cms_content(kind, position);

-- ============================================================
-- 12. INDEXES
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_devis_statut    ON public.devis(statut);
CREATE INDEX IF NOT EXISTS idx_devis_date      ON public.devis(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_devis_lu        ON public.devis(lu);
CREATE INDEX IF NOT EXISTS idx_messages_statut ON public.messages(statut);
CREATE INDEX IF NOT EXISTS idx_messages_lu     ON public.messages(lu);
CREATE INDEX IF NOT EXISTS idx_cand_statut     ON public.candidatures(statut);
CREATE INDEX IF NOT EXISTS idx_cand_lu         ON public.candidatures(lu);
CREATE INDEX IF NOT EXISTS idx_ds_statut       ON public.demandes_service(statut);

-- ============================================================
-- 13. ROW LEVEL SECURITY (RLS)
-- ============================================================
ALTER TABLE public.devis            ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.candidatures     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.demandes_service ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.membres_equipe   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.temoignages      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partenaires      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.offres           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.logs             ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_content      ENABLE ROW LEVEL SECURITY;

-- Supprimer toutes les anciennes politiques
DO $$ DECLARE r RECORD;
BEGIN
  FOR r IN SELECT policyname, tablename FROM pg_policies WHERE schemaname = 'public' LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I', r.policyname, r.tablename);
  END LOOP;
END $$;

-- Politiques formulaires publics (INSERT anonyme)
CREATE POLICY "anon_insert_devis"            ON public.devis            FOR INSERT TO anon, authenticated WITH CHECK (statut = 'nouveau');
CREATE POLICY "anon_insert_messages"         ON public.messages         FOR INSERT TO anon, authenticated WITH CHECK (statut = 'nouveau');
CREATE POLICY "anon_insert_candidatures"     ON public.candidatures     FOR INSERT TO anon, authenticated WITH CHECK (statut = 'nouveau');
CREATE POLICY "anon_insert_demandes_service" ON public.demandes_service FOR INSERT TO anon, authenticated WITH CHECK (statut = 'nouveau');

-- Politiques lecture publique (contenu publié)
CREATE POLICY "public_read_membres"      ON public.membres_equipe FOR SELECT TO anon, authenticated USING (statut = 'publié');
CREATE POLICY "public_read_temoignages"  ON public.temoignages    FOR SELECT TO anon, authenticated USING (statut = 'publié');
CREATE POLICY "public_read_articles"     ON public.articles        FOR SELECT TO anon, authenticated USING (statut = 'publié');
CREATE POLICY "public_read_partenaires"  ON public.partenaires     FOR SELECT TO anon, authenticated USING (statut = 'actif');
CREATE POLICY "public_read_offres"       ON public.offres          FOR SELECT TO anon, authenticated USING (statut = 'actif');
CREATE POLICY "public_read_cms"          ON public.cms_content     FOR SELECT TO anon, authenticated USING (published = TRUE);

-- Politiques back-office : tout compte Auth (inscription publique à désactiver dans Supabase)
CREATE POLICY "auth_all_devis"            ON public.devis            FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_messages"         ON public.messages         FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_candidatures"     ON public.candidatures     FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_demandes_service" ON public.demandes_service FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_membres"          ON public.membres_equipe   FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_temoignages"      ON public.temoignages      FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_articles"         ON public.articles          FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_partenaires"      ON public.partenaires       FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_offres"           ON public.offres            FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_logs"             ON public.logs              FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_cms"              ON public.cms_content       FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ============================================================
-- 14. GRANTS
-- ============================================================
GRANT INSERT ON public.devis, public.messages, public.candidatures, public.demandes_service TO anon, authenticated;
GRANT SELECT ON public.membres_equipe, public.temoignages, public.articles, public.partenaires, public.offres, public.cms_content TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.devis, public.messages, public.candidatures, public.demandes_service TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.membres_equipe, public.temoignages, public.articles, public.partenaires, public.offres TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.cms_content TO authenticated;
GRANT SELECT, INSERT ON public.logs TO authenticated;

-- ============================================================
-- 15. VUE DASHBOARD
-- ============================================================
CREATE OR REPLACE VIEW public.v_dashboard AS
SELECT
  (SELECT COUNT(*) FROM public.devis            WHERE statut = 'nouveau')       AS devis_nouveaux,
  (SELECT COUNT(*) FROM public.devis)                                            AS devis_total,
  (SELECT COUNT(*) FROM public.messages         WHERE lu = FALSE)               AS messages_nouveaux,
  (SELECT COUNT(*) FROM public.messages)                                         AS messages_total,
  (SELECT COUNT(*) FROM public.candidatures     WHERE statut = 'nouveau')       AS candidatures_nouvelles,
  (SELECT COUNT(*) FROM public.candidatures)                                     AS candidatures_total,
  (SELECT COUNT(*) FROM public.membres_equipe   WHERE statut = 'publié')        AS membres_publies,
  (SELECT COUNT(*) FROM public.temoignages      WHERE statut = 'publié')        AS temoignages_publies,
  (SELECT ROUND(AVG(note),1) FROM public.temoignages WHERE statut = 'publié')   AS note_moyenne,
  (SELECT COUNT(*) FROM public.articles         WHERE statut = 'publié')        AS articles_publies,
  (SELECT COUNT(*) FROM public.offres           WHERE statut = 'actif')         AS offres_actives;

-- ============================================================
-- 16. BUCKET STORAGE — photos membres et médias
-- ============================================================
-- ⚠️  Le bucket Storage doit être créé SÉPARÉMENT.
-- Deux options :
--
-- Option A (recommandée) — Dashboard Supabase :
--   Storage → New bucket → Nom: "dyg-equipe" → Public ✅ → 5MB limit → Save
--   Puis exécuter le fichier : supabase-storage.sql
--
-- Option B — Exécuter directement le fichier supabase-storage.sql
--   dans un nouvel onglet SQL Editor (séparé de ce script)
-- ============================================================

-- ============================================================
-- 17. ATTRIBUTION RÔLE ADMIN
-- Remplacer l'e-mail ci-dessous par celui de votre compte admin
-- ============================================================
-- UPDATE auth.users
-- SET raw_app_meta_data = COALESCE(raw_app_meta_data,'{}')::jsonb || '{"role":"admin"}'::jsonb
-- WHERE email = 'votre-email@dyg-btp.com';

-- ============================================================
-- 18. DONNÉES DE TEST (optionnel — décommenter si besoin)
-- ============================================================
-- INSERT INTO public.membres_equipe (equipe, nom, poste, dept, email, statut, position) VALUES
--   ('administration', 'Directeur Général', 'Direction Générale', 'Direction', 'contact@dyg-btp.com', 'publié', 0),
--   ('travaux', 'Chef de Chantier', 'Conduite de Travaux', 'Travaux', 'travaux@dyg-btp.com', 'publié', 0),
--   ('qhse', 'Responsable QHSE', 'Qualité Sécurité', 'QHSE', 'qhse@dyg-btp.com', 'publié', 0);

-- ============================================================
-- FIN — Base de données DYG-BTP v3 configurée avec succès
-- ============================================================
SELECT 'DYG-BTP — Base de données v3 configurée avec succès !' AS status;
