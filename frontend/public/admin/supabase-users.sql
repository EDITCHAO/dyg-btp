-- Comptes du back-office et journal de sécurité
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.admin_users (
  id         UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username   TEXT NOT NULL,
  email      TEXT NOT NULL UNIQUE,
  role       TEXT NOT NULL DEFAULT 'editeur'
             CHECK (role IN ('admin','editeur','commercial','rh')),
  actif      BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_admin_users_role ON public.admin_users(role);

CREATE OR REPLACE FUNCTION public.is_staff_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users
    WHERE id = auth.uid() AND role = 'admin' AND actif IS TRUE
  );
$$;

INSERT INTO public.admin_users (id, username, email, role, actif)
SELECT u.id, u.email, u.email, 'admin', true
FROM auth.users u
WHERE u.email IS NOT NULL
ON CONFLICT (id) DO NOTHING;

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "auth_read_users" ON public.admin_users;
DROP POLICY IF EXISTS "admin_write_users" ON public.admin_users;
CREATE POLICY "auth_read_users" ON public.admin_users
  FOR SELECT TO authenticated USING (true);
CREATE POLICY "admin_write_users" ON public.admin_users
  FOR ALL TO authenticated
  USING (public.is_staff_admin())
  WITH CHECK (public.is_staff_admin());

GRANT SELECT, INSERT, UPDATE, DELETE ON public.admin_users TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_staff_admin() TO authenticated;

CREATE OR REPLACE FUNCTION public.create_staff_account(
  p_email text,
  p_password text,
  p_username text,
  p_role text
) RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth, extensions
AS $$
DECLARE
  v_id uuid := gen_random_uuid();
  v_email text := lower(trim(p_email));
  v_role text := lower(trim(p_role));
  v_name text := trim(p_username);
  v_instance uuid;
BEGIN
  IF auth.uid() IS NULL OR NOT public.is_staff_admin() THEN
    RAISE EXCEPTION 'Seul un administrateur connecté peut créer un compte';
  END IF;
  IF v_role NOT IN ('admin','editeur','commercial','rh') THEN
    RAISE EXCEPTION 'Rôle invalide';
  END IF;
  IF v_email !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' THEN
    RAISE EXCEPTION 'Email invalide';
  END IF;
  IF char_length(p_password) < 8 THEN
    RAISE EXCEPTION 'Mot de passe trop court (8 caractères minimum)';
  END IF;
  IF char_length(v_name) < 2 THEN
    RAISE EXCEPTION 'Nom trop court';
  END IF;
  IF EXISTS (SELECT 1 FROM auth.users WHERE lower(email) = v_email) THEN
    RAISE EXCEPTION 'Un compte existe déjà avec cet email';
  END IF;

  SELECT instance_id INTO v_instance FROM auth.users WHERE instance_id IS NOT NULL LIMIT 1;
  IF v_instance IS NULL THEN
    v_instance := '00000000-0000-0000-0000-000000000000';
  END IF;

  INSERT INTO auth.users (
    instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
    confirmation_token, recovery_token, email_change_token_new, email_change
  ) VALUES (
    v_instance, v_id, 'authenticated', 'authenticated', v_email,
    extensions.crypt(p_password, extensions.gen_salt('bf')),
    now(),
    jsonb_build_object('provider', 'email', 'providers', jsonb_build_array('email'), 'role', v_role),
    jsonb_build_object('username', v_name, 'role', v_role),
    now(), now(), '', '', '', ''
  );

  INSERT INTO auth.identities (
    id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at
  ) VALUES (
    gen_random_uuid(), v_id,
    jsonb_build_object('sub', v_id::text, 'email', v_email),
    'email', v_id::text, now(), now(), now()
  );

  INSERT INTO public.admin_users (id, username, email, role, actif)
  VALUES (v_id, v_name, v_email, v_role, true);

  INSERT INTO public.logs (action, "user", details)
  VALUES (
    'Création du compte ' || v_name || ' (' || v_role || ')',
    coalesce((SELECT email FROM public.admin_users WHERE id = auth.uid()), 'admin'),
    jsonb_build_object('email', v_email, 'role', v_role)
  );

  RETURN v_id;
END;
$$;

REVOKE ALL ON FUNCTION public.create_staff_account(text, text, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.create_staff_account(text, text, text, text) TO authenticated;

CREATE OR REPLACE FUNCTION public.update_staff_account(
  p_id uuid,
  p_role text,
  p_actif boolean
) RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
DECLARE
  v_role text := lower(trim(p_role));
BEGIN
  IF auth.uid() IS NULL OR NOT public.is_staff_admin() THEN
    RAISE EXCEPTION 'Seul un administrateur connecté peut modifier un compte';
  END IF;
  IF v_role NOT IN ('admin','editeur','commercial','rh') THEN
    RAISE EXCEPTION 'Rôle invalide';
  END IF;
  IF p_id = auth.uid() AND (v_role <> 'admin' OR p_actif IS NOT TRUE) THEN
    RAISE EXCEPTION 'Vous ne pouvez pas retirer votre propre accès administrateur';
  END IF;

  UPDATE public.admin_users
     SET role = v_role, actif = coalesce(p_actif, true), updated_at = now()
   WHERE id = p_id;

  UPDATE auth.users
     SET raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || jsonb_build_object('role', v_role),
         raw_user_meta_data = coalesce(raw_user_meta_data, '{}'::jsonb) || jsonb_build_object('role', v_role),
         updated_at = now()
   WHERE id = p_id;

  INSERT INTO public.logs (action, "user", details)
  VALUES (
    'Mise à jour d''un compte',
    coalesce((SELECT email FROM public.admin_users WHERE id = auth.uid()), 'admin'),
    jsonb_build_object('id', p_id, 'role', v_role, 'actif', p_actif)
  );
END;
$$;

REVOKE ALL ON FUNCTION public.update_staff_account(uuid, text, boolean) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.update_staff_account(uuid, text, boolean) TO authenticated;

SELECT username, email, role, actif FROM public.admin_users ORDER BY created_at;
