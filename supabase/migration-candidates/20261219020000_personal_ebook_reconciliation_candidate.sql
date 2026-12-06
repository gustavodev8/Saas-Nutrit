-- Candidate only. Apply after the personal ebook candidate, never to production without approval.
CREATE TABLE public.personal_ebook_reconciliation_audit (
  operation_id uuid PRIMARY KEY REFERENCES public.personal_free_ebook_requests(operation_id),
  actor_ref text NOT NULL CHECK (actor_ref ~ '^OP-[0-9]{1,12}$'),
  case_ref text NOT NULL CHECK (case_ref ~ '^CASE-[0-9]{1,12}$'),
  evidence_type text NOT NULL CHECK (evidence_type IN ('provider_acceptance', 'provider_non_acceptance')),
  outcome text NOT NULL CHECK (outcome IN ('sent', 'rejected')),
  recorded_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.personal_ebook_reconciliation_audit ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.personal_ebook_reconciliation_audit FROM PUBLIC, anon, authenticated, service_role;

CREATE FUNCTION public.review_personal_ebook_unknown(p_operation_id uuid, p_email_hash text)
RETURNS TABLE(status text, payload_hash text, consent_version text, updated_at timestamptz)
LANGUAGE sql SECURITY DEFINER SET search_path = pg_catalog, public AS $$
  SELECT r.status, r.payload_hash, r.consent_version, r.updated_at
  FROM public.personal_free_ebook_requests r
  WHERE r.operation_id = p_operation_id AND r.email_hash = p_email_hash AND r.status = 'unknown';
$$;

CREATE FUNCTION public.audit_reconcile_personal_ebook(
  p_operation_id uuid, p_email_hash text, p_payload_hash text, p_status text,
  p_provider_id text, p_email text, p_name text, p_actor_ref text, p_case_ref text,
  p_evidence_type text, p_evidence_verified boolean, p_no_active_worker boolean
) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, public AS $$
DECLARE changed boolean;
BEGIN
  IF p_actor_ref IS NULL OR p_actor_ref !~ '^OP-[0-9]{1,12}$'
     OR p_case_ref IS NULL OR p_case_ref !~ '^CASE-[0-9]{1,12}$'
     OR p_evidence_verified IS DISTINCT FROM true OR p_no_active_worker IS DISTINCT FROM true
     OR p_status IS NULL OR p_evidence_type IS NULL
     OR NOT ((p_status = 'sent' AND p_evidence_type = 'provider_acceptance')
       OR (p_status = 'rejected' AND p_evidence_type = 'provider_non_acceptance')) THEN
    RAISE EXCEPTION 'invalid reconciliation attestation' USING ERRCODE = '22023';
  END IF;
  PERFORM 1 FROM public.personal_free_ebook_requests
   WHERE operation_id = p_operation_id AND email_hash = p_email_hash
     AND payload_hash = p_payload_hash AND status = 'unknown' FOR UPDATE;
  IF NOT FOUND THEN RETURN false; END IF;
  changed := public.reconcile_personal_free_ebook(p_operation_id, p_email_hash, p_payload_hash,
    p_status, p_provider_id, p_email, p_name, 'case=' || p_case_ref || ';actor=' || p_actor_ref);
  IF changed THEN
    INSERT INTO public.personal_ebook_reconciliation_audit(operation_id, actor_ref, case_ref, evidence_type, outcome)
    VALUES (p_operation_id, p_actor_ref, p_case_ref, p_evidence_type, p_status);
  END IF;
  RETURN changed;
END;
$$;
REVOKE ALL ON FUNCTION public.review_personal_ebook_unknown(uuid, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.audit_reconcile_personal_ebook(uuid, text, text, text, text, text, text, text, text, text, boolean, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.review_personal_ebook_unknown(uuid, text) TO service_role;
GRANT EXECUTE ON FUNCTION public.audit_reconcile_personal_ebook(uuid, text, text, text, text, text, text, text, text, text, boolean, boolean) TO service_role;
REVOKE EXECUTE ON FUNCTION public.reconcile_personal_free_ebook(uuid, text, text, text, text, text, text, text) FROM service_role;
