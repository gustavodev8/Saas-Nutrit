-- Candidate: expose personal_free_ebook_registrations to the admin "Leads
-- Captados" screen. The popup now registers leads through the hashed-PII
-- ebook flow (personal_free_ebook_requests/registrations) instead of the
-- legacy `leads` table, so nothing has written to `leads` for a while and
-- the admin screen was always empty. personal_free_ebook_registrations is
-- intentionally REVOKE ALL FROM PUBLIC, anon, authenticated, service_role
-- (see 20261219010000_personal_free_ebook_candidate.sql), so access stays
-- behind admin-gated SECURITY DEFINER functions rather than a direct grant.

CREATE FUNCTION public.admin_list_personal_free_ebook_leads()
RETURNS TABLE (email_hash text, name text, email text, phone text, created_at timestamptz)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
BEGIN
  IF NOT public.is_admin_email() THEN
    RAISE EXCEPTION 'not authorized' USING ERRCODE = '42501';
  END IF;

  RETURN QUERY
  SELECT r.email_hash, r.recipient_name, r.email_normalized, r.phone, r.consented_at
  FROM public.personal_free_ebook_registrations r
  ORDER BY r.consented_at DESC;
END;
$$;

REVOKE ALL ON FUNCTION public.admin_list_personal_free_ebook_leads() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_list_personal_free_ebook_leads() TO authenticated, service_role;

CREATE FUNCTION public.admin_delete_personal_free_ebook_lead(p_email_hash text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
BEGIN
  IF NOT public.is_admin_email() THEN
    RAISE EXCEPTION 'not authorized' USING ERRCODE = '42501';
  END IF;

  DELETE FROM public.personal_free_ebook_registrations WHERE email_hash = p_email_hash;
  RETURN FOUND;
END;
$$;

REVOKE ALL ON FUNCTION public.admin_delete_personal_free_ebook_lead(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_delete_personal_free_ebook_lead(text) TO authenticated, service_role;
