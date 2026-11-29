-- LOCAL CANDIDATE ONLY (nao aplicar automaticamente). Assinatura do profissional por workspace.
-- Permite ao OWNER subir uma imagem de assinatura para o workspace; ela entra nos PDFs clinicos
-- (solicitacao de exame, relatorio e prescricao). Bucket PRIVADO: leitura via URL assinada.
--
-- Mesma familia do candidate de fotos de paciente (20261109000000):
--   * bucket privado com limite de tamanho + mime types;
--   * helper em schema `private` (SECURITY INVOKER) que valida o shape do path e a autorizacao;
--   * 4 policies em storage.objects (select/insert/update/delete).
--
-- Pre-requisitos: public.can_manage_workspace_clinical(uuid) e a tabela workspaces.
-- Convencao de path: 'signatures/<workspace_id>/<uuid>.(png|jpg|jpeg|webp)'.

-- ─── Coluna + integridade ──────────────────────────────────────────────────────
ALTER TABLE public.workspaces
  ADD COLUMN IF NOT EXISTS signature_path text;

DO $workspace_signature_constraint$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_catalog.pg_constraint
    WHERE conrelid = 'public.workspaces'::regclass
      AND conname = 'workspaces_signature_path_shape_check'
  ) THEN
    ALTER TABLE public.workspaces
      ADD CONSTRAINT workspaces_signature_path_shape_check CHECK (
        signature_path IS NULL
        OR signature_path ~* (
          '^signatures/' || id::text
          || '/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpe?g|webp)$'
        )
      );
  END IF;
END
$workspace_signature_constraint$;

COMMENT ON COLUMN public.workspaces.signature_path IS
  'Path no bucket privado workspace-signatures (signatures/<id>/<uuid>.<ext>). NULL = sem assinatura.';

-- ─── Bucket privado ────────────────────────────────────────────────────────────
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'workspace-signatures',
  'workspace-signatures',
  false,
  2097152, -- 2 MB
  ARRAY['image/png', 'image/jpeg', 'image/webp']::text[]
)
ON CONFLICT (id) DO UPDATE
SET name = EXCLUDED.name,
    public = false,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

-- ─── Helpers de autorizacao (schema private) ───────────────────────────────────
CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM PUBLIC, anon;
GRANT USAGE ON SCHEMA private TO authenticated;

-- Shape valido + extrai o workspace_id do path.
CREATE OR REPLACE FUNCTION private.workspace_signature_object_workspace(p_name text)
RETURNS uuid
LANGUAGE plpgsql
IMMUTABLE
SECURITY INVOKER
SET search_path TO ''
AS $function$
BEGIN
  IF p_name IS NULL OR p_name !~* (
    '^signatures/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}'
    || '/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpe?g|webp)$'
  ) THEN
    RETURN NULL;
  END IF;
  RETURN (string_to_array(p_name, '/'))[2]::uuid;
END
$function$;

-- Leitura: qualquer gestor clinico ativo do workspace (gera os PDFs).
CREATE OR REPLACE FUNCTION private.can_read_workspace_signature_object(p_name text)
RETURNS boolean
LANGUAGE plpgsql
STABLE
SECURITY INVOKER
SET search_path TO ''
AS $function$
DECLARE
  target_workspace uuid;
BEGIN
  target_workspace := private.workspace_signature_object_workspace(p_name);
  IF target_workspace IS NULL THEN
    RETURN false;
  END IF;
  RETURN public.can_manage_workspace_clinical(target_workspace);
END
$function$;

-- Escrita: apenas OWNER ativo do workspace (igual ao update_workspace_profile).
CREATE OR REPLACE FUNCTION private.can_write_workspace_signature_object(p_name text)
RETURNS boolean
LANGUAGE plpgsql
STABLE
SECURITY INVOKER
SET search_path TO ''
AS $function$
DECLARE
  target_workspace uuid;
BEGIN
  target_workspace := private.workspace_signature_object_workspace(p_name);
  IF target_workspace IS NULL THEN
    RETURN false;
  END IF;
  RETURN EXISTS (
    SELECT 1 FROM public.workspace_members
    WHERE workspace_id = target_workspace
      AND user_id = auth.uid()
      AND role = 'owner'
      AND status = 'active'
  );
END
$function$;

REVOKE ALL ON FUNCTION private.workspace_signature_object_workspace(text) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION private.can_read_workspace_signature_object(text)  FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION private.can_write_workspace_signature_object(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION private.workspace_signature_object_workspace(text) TO authenticated;
GRANT EXECUTE ON FUNCTION private.can_read_workspace_signature_object(text)  TO authenticated;
GRANT EXECUTE ON FUNCTION private.can_write_workspace_signature_object(text) TO authenticated;

-- ─── Policies em storage.objects ───────────────────────────────────────────────
DROP POLICY IF EXISTS workspace_signatures_select ON storage.objects;
DROP POLICY IF EXISTS workspace_signatures_insert ON storage.objects;
DROP POLICY IF EXISTS workspace_signatures_update ON storage.objects;
DROP POLICY IF EXISTS workspace_signatures_delete ON storage.objects;

CREATE POLICY workspace_signatures_select
  ON storage.objects FOR SELECT TO authenticated
  USING (
    bucket_id = 'workspace-signatures'
    AND private.can_read_workspace_signature_object(name)
  );

CREATE POLICY workspace_signatures_insert
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'workspace-signatures'
    AND private.can_write_workspace_signature_object(name)
  );

CREATE POLICY workspace_signatures_update
  ON storage.objects FOR UPDATE TO authenticated
  USING (
    bucket_id = 'workspace-signatures'
    AND private.can_write_workspace_signature_object(name)
  )
  WITH CHECK (
    bucket_id = 'workspace-signatures'
    AND private.can_write_workspace_signature_object(name)
  );

CREATE POLICY workspace_signatures_delete
  ON storage.objects FOR DELETE TO authenticated
  USING (
    bucket_id = 'workspace-signatures'
    AND private.can_write_workspace_signature_object(name)
  );

-- ─── RPC: owner define/limpa o signature_path ──────────────────────────────────
CREATE OR REPLACE FUNCTION public.set_workspace_signature(
  p_workspace_id uuid,
  p_path         text
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_clean text;
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM workspace_members
    WHERE workspace_id = p_workspace_id
      AND user_id = auth.uid()
      AND role = 'owner'
      AND status = 'active'
  ) THEN
    RAISE EXCEPTION 'Acesso negado.';
  END IF;

  v_clean := NULLIF(btrim(coalesce(p_path, '')), '');

  IF v_clean IS NOT NULL AND v_clean !~* (
    '^signatures/' || p_workspace_id::text
    || '/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpe?g|webp)$'
  ) THEN
    RAISE EXCEPTION 'Caminho de assinatura invalido para este workspace.';
  END IF;

  UPDATE workspaces SET signature_path = v_clean WHERE id = p_workspace_id;
END;
$$;

REVOKE ALL ON FUNCTION public.set_workspace_signature(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.set_workspace_signature(uuid, text) TO authenticated;
