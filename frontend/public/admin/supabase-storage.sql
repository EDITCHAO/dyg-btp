-- ============================================================
-- DYG-BTP — Tous les Buckets Storage + Politiques
-- Exécuter dans : Supabase > SQL Editor > New Query
-- ============================================================
--
-- BUCKETS CRÉÉS :
--   1. dyg-equipe       → Photos de profil des membres des équipes
--   2. dyg-realisations → Photos des projets/chantiers (portfolio)
--   3. dyg-articles     → Images des articles et actualités
--   4. dyg-partenaires  → Logos des partenaires
--   5. dyg-temoignages  → Avatars/photos des clients (témoignages)
--
-- ============================================================

-- ============================================================
-- 1. BUCKET : dyg-equipe
--    Photos de profil des membres (Administration, Travaux, QHSE)
--    Chemin interne : membres/{equipe}/{nom-du-membre}.jpg
-- ============================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'dyg-equipe', 'dyg-equipe', TRUE, 5242880,
  ARRAY['image/jpeg','image/jpg','image/png','image/webp','image/gif','image/svg+xml']
)
ON CONFLICT (id) DO UPDATE SET
  public = TRUE, file_size_limit = 5242880,
  allowed_mime_types = ARRAY['image/jpeg','image/jpg','image/png','image/webp','image/gif','image/svg+xml'];

-- ============================================================
-- 2. BUCKET : dyg-realisations
--    Photos des projets : ponts, bâtiments, routes, etc.
--    Chemin interne : projets/{nom-du-projet}.jpg
-- ============================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'dyg-realisations', 'dyg-realisations', TRUE, 10485760,
  ARRAY['image/jpeg','image/jpg','image/png','image/webp','image/gif']
)
ON CONFLICT (id) DO UPDATE SET
  public = TRUE, file_size_limit = 10485760,
  allowed_mime_types = ARRAY['image/jpeg','image/jpg','image/png','image/webp','image/gif'];

-- ============================================================
-- 3. BUCKET : dyg-articles
--    Images de couverture des articles/actualités
--    Chemin interne : articles/{titre-article}.jpg
-- ============================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'dyg-articles', 'dyg-articles', TRUE, 8388608,
  ARRAY['image/jpeg','image/jpg','image/png','image/webp','image/gif']
)
ON CONFLICT (id) DO UPDATE SET
  public = TRUE, file_size_limit = 8388608,
  allowed_mime_types = ARRAY['image/jpeg','image/jpg','image/png','image/webp','image/gif'];

-- ============================================================
-- 4. BUCKET : dyg-partenaires
--    Logos des partenaires (fond transparent recommandé)
--    Chemin interne : logos/{nom-partenaire}.png
-- ============================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'dyg-partenaires', 'dyg-partenaires', TRUE, 2097152,
  ARRAY['image/jpeg','image/jpg','image/png','image/webp','image/svg+xml']
)
ON CONFLICT (id) DO UPDATE SET
  public = TRUE, file_size_limit = 2097152,
  allowed_mime_types = ARRAY['image/jpeg','image/jpg','image/png','image/webp','image/svg+xml'];

-- ============================================================
-- 5. BUCKET : dyg-temoignages
--    Photos/avatars des clients qui témoignent
--    Chemin interne : avatars/{nom-client}.jpg
-- ============================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'dyg-temoignages', 'dyg-temoignages', TRUE, 3145728,
  ARRAY['image/jpeg','image/jpg','image/png','image/webp','image/gif']
)
ON CONFLICT (id) DO UPDATE SET
  public = TRUE, file_size_limit = 3145728,
  allowed_mime_types = ARRAY['image/jpeg','image/jpg','image/png','image/webp','image/gif'];

-- ============================================================
-- POLITIQUES D'ACCÈS — même logique pour tous les buckets
-- • Lecture  : publique (tout visiteur peut voir les images)
-- • Upload   : admin authentifié uniquement
-- • Modifier : admin authentifié uniquement
-- • Supprimer: admin authentifié uniquement
-- ============================================================

-- Supprimer les anciennes politiques
DROP POLICY IF EXISTS "public_read_dyg_equipe"        ON storage.objects;
DROP POLICY IF EXISTS "admin_upload_dyg_equipe"       ON storage.objects;
DROP POLICY IF EXISTS "admin_update_dyg_equipe"       ON storage.objects;
DROP POLICY IF EXISTS "admin_delete_dyg_equipe"       ON storage.objects;

DROP POLICY IF EXISTS "public_read_dyg_realisations"  ON storage.objects;
DROP POLICY IF EXISTS "admin_upload_dyg_realisations" ON storage.objects;
DROP POLICY IF EXISTS "admin_update_dyg_realisations" ON storage.objects;
DROP POLICY IF EXISTS "admin_delete_dyg_realisations" ON storage.objects;

DROP POLICY IF EXISTS "public_read_dyg_articles"      ON storage.objects;
DROP POLICY IF EXISTS "admin_upload_dyg_articles"     ON storage.objects;
DROP POLICY IF EXISTS "admin_update_dyg_articles"     ON storage.objects;
DROP POLICY IF EXISTS "admin_delete_dyg_articles"     ON storage.objects;

DROP POLICY IF EXISTS "public_read_dyg_partenaires"   ON storage.objects;
DROP POLICY IF EXISTS "admin_upload_dyg_partenaires"  ON storage.objects;
DROP POLICY IF EXISTS "admin_update_dyg_partenaires"  ON storage.objects;
DROP POLICY IF EXISTS "admin_delete_dyg_partenaires"  ON storage.objects;

DROP POLICY IF EXISTS "public_read_dyg_temoignages"   ON storage.objects;
DROP POLICY IF EXISTS "admin_upload_dyg_temoignages"  ON storage.objects;
DROP POLICY IF EXISTS "admin_update_dyg_temoignages"  ON storage.objects;
DROP POLICY IF EXISTS "admin_delete_dyg_temoignages"  ON storage.objects;

-- Anciennes politiques mal nommées à supprimer aussi
DROP POLICY IF EXISTS "public_read_dyg_media"         ON storage.objects;
DROP POLICY IF EXISTS "admin_upload_dyg_media"        ON storage.objects;
DROP POLICY IF EXISTS "admin_update_dyg_media"        ON storage.objects;
DROP POLICY IF EXISTS "admin_delete_dyg_media"        ON storage.objects;

-- ── dyg-equipe ───────────────────────────────────────────────
CREATE POLICY "public_read_dyg_equipe" ON storage.objects
  FOR SELECT TO anon, authenticated USING (bucket_id = 'dyg-equipe');

CREATE POLICY "admin_upload_dyg_equipe" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'dyg-equipe' AND (auth.jwt()->'app_metadata'->>'role') = 'admin');

CREATE POLICY "admin_update_dyg_equipe" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'dyg-equipe' AND (auth.jwt()->'app_metadata'->>'role') = 'admin');

CREATE POLICY "admin_delete_dyg_equipe" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'dyg-equipe' AND (auth.jwt()->'app_metadata'->>'role') = 'admin');

-- ── dyg-realisations ─────────────────────────────────────────
CREATE POLICY "public_read_dyg_realisations" ON storage.objects
  FOR SELECT TO anon, authenticated USING (bucket_id = 'dyg-realisations');

CREATE POLICY "admin_upload_dyg_realisations" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'dyg-realisations' AND (auth.jwt()->'app_metadata'->>'role') = 'admin');

CREATE POLICY "admin_update_dyg_realisations" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'dyg-realisations' AND (auth.jwt()->'app_metadata'->>'role') = 'admin');

CREATE POLICY "admin_delete_dyg_realisations" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'dyg-realisations' AND (auth.jwt()->'app_metadata'->>'role') = 'admin');

-- ── dyg-articles ─────────────────────────────────────────────
CREATE POLICY "public_read_dyg_articles" ON storage.objects
  FOR SELECT TO anon, authenticated USING (bucket_id = 'dyg-articles');

CREATE POLICY "admin_upload_dyg_articles" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'dyg-articles' AND (auth.jwt()->'app_metadata'->>'role') = 'admin');

CREATE POLICY "admin_update_dyg_articles" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'dyg-articles' AND (auth.jwt()->'app_metadata'->>'role') = 'admin');

CREATE POLICY "admin_delete_dyg_articles" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'dyg-articles' AND (auth.jwt()->'app_metadata'->>'role') = 'admin');

-- ── dyg-partenaires ──────────────────────────────────────────
CREATE POLICY "public_read_dyg_partenaires" ON storage.objects
  FOR SELECT TO anon, authenticated USING (bucket_id = 'dyg-partenaires');

CREATE POLICY "admin_upload_dyg_partenaires" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'dyg-partenaires' AND (auth.jwt()->'app_metadata'->>'role') = 'admin');

CREATE POLICY "admin_update_dyg_partenaires" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'dyg-partenaires' AND (auth.jwt()->'app_metadata'->>'role') = 'admin');

CREATE POLICY "admin_delete_dyg_partenaires" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'dyg-partenaires' AND (auth.jwt()->'app_metadata'->>'role') = 'admin');

-- ── dyg-temoignages ──────────────────────────────────────────
CREATE POLICY "public_read_dyg_temoignages" ON storage.objects
  FOR SELECT TO anon, authenticated USING (bucket_id = 'dyg-temoignages');

CREATE POLICY "admin_upload_dyg_temoignages" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'dyg-temoignages' AND (auth.jwt()->'app_metadata'->>'role') = 'admin');

CREATE POLICY "admin_update_dyg_temoignages" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'dyg-temoignages' AND (auth.jwt()->'app_metadata'->>'role') = 'admin');

CREATE POLICY "admin_delete_dyg_temoignages" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'dyg-temoignages' AND (auth.jwt()->'app_metadata'->>'role') = 'admin');

-- ============================================================
-- 6. BUCKET : dyg-offres
--    Images des offres d'emploi, stages et appels d'offres
--    Lecture publique, envoi réservé à un compte connecté
-- ============================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'dyg-offres', 'dyg-offres', TRUE, 8388608,
  ARRAY['image/jpeg','image/jpg','image/png','image/webp','image/gif']
)
ON CONFLICT (id) DO UPDATE SET
  public = TRUE, file_size_limit = 8388608,
  allowed_mime_types = ARRAY['image/jpeg','image/jpg','image/png','image/webp','image/gif'];

DROP POLICY IF EXISTS "public_read_dyg_offres"  ON storage.objects;
DROP POLICY IF EXISTS "auth_upload_dyg_offres"  ON storage.objects;
DROP POLICY IF EXISTS "auth_update_dyg_offres"  ON storage.objects;
DROP POLICY IF EXISTS "auth_delete_dyg_offres"  ON storage.objects;

CREATE POLICY "public_read_dyg_offres" ON storage.objects
  FOR SELECT TO anon, authenticated USING (bucket_id = 'dyg-offres');

CREATE POLICY "auth_upload_dyg_offres" ON storage.objects
  FOR INSERT TO authenticated WITH CHECK (bucket_id = 'dyg-offres');

CREATE POLICY "auth_update_dyg_offres" ON storage.objects
  FOR UPDATE TO authenticated USING (bucket_id = 'dyg-offres');

CREATE POLICY "auth_delete_dyg_offres" ON storage.objects
  FOR DELETE TO authenticated USING (bucket_id = 'dyg-offres');

-- ============================================================
-- 7. BUCKET : dyg-candidatures  (PRIVÉ)
--    CV et lettres de motivation (PDF, Word)
--    Un visiteur peut déposer un fichier, seul un compte connecté peut le lire
-- ============================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'dyg-candidatures', 'dyg-candidatures', FALSE, 5242880,
  ARRAY[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
ON CONFLICT (id) DO UPDATE SET
  public = FALSE, file_size_limit = 5242880,
  allowed_mime_types = ARRAY[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];

DROP POLICY IF EXISTS "public_upload_dyg_candidatures" ON storage.objects;
DROP POLICY IF EXISTS "auth_read_dyg_candidatures"     ON storage.objects;
DROP POLICY IF EXISTS "auth_delete_dyg_candidatures"   ON storage.objects;

CREATE POLICY "public_upload_dyg_candidatures" ON storage.objects
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    bucket_id = 'dyg-candidatures'
    AND (storage.foldername(name))[1] IN ('cv', 'lettres')
  );

CREATE POLICY "auth_read_dyg_candidatures" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'dyg-candidatures');

CREATE POLICY "auth_delete_dyg_candidatures" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'dyg-candidatures');

ALTER TABLE public.candidatures ADD COLUMN IF NOT EXISTS lettre_filename TEXT;
ALTER TABLE public.candidatures ADD COLUMN IF NOT EXISTS lettre_url TEXT;

-- ============================================================
-- VÉRIFICATION FINALE
-- ============================================================
SELECT id, name, public,
       ROUND(file_size_limit / 1048576.0, 0) || ' MB' AS taille_max
FROM storage.buckets
WHERE id LIKE 'dyg-%'
ORDER BY id;

SELECT 'Buckets DYG-BTP configurés avec succès !' AS status;
