-- Candidate only: personal-site ebook delivery, separate from leads and SaaS.
CREATE TABLE public.personal_free_ebook_requests (
  operation_id uuid PRIMARY KEY,
  email_hash text NOT NULL CHECK (email_hash ~ '^[a-f0-9]{64}$'),
  payload_hash text NOT NULL CHECK (payload_hash ~ '^[a-f0-9]{64}$'),
  consent_purpose text NOT NULL CHECK (consent_purpose = 'ebook_delivery'),
  consent_version text NOT NULL CHECK (consent_version = 'ebook-delivery-v1'),
  consented_at timestamptz NOT NULL DEFAULT now(),
  status text NOT NULL CHECK (status IN ('pending', 'sent', 'rejected', 'unknown')),
  provider_id text,
  reconciled_at timestamptz,
  reconciliation_evidence text,
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX personal_free_ebook_inflight_email_unique
  ON public.personal_free_ebook_requests (email_hash) WHERE status IN ('pending', 'unknown');
CREATE TABLE public.personal_free_ebook_registrations (
  email_hash text PRIMARY KEY CHECK (email_hash ~ '^[a-f0-9]{64}$'),
  email_normalized text NOT NULL CHECK (email_normalized = lower(btrim(email_normalized))),
  recipient_name text NOT NULL,
  consent_purpose text NOT NULL CHECK (consent_purpose = 'ebook_delivery'),
  consent_version text NOT NULL CHECK (consent_version = 'ebook-delivery-v1'),
  consented_at timestamptz NOT NULL
);
ALTER TABLE public.personal_free_ebook_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.personal_free_ebook_registrations ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.personal_free_ebook_requests FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON public.personal_free_ebook_registrations FROM PUBLIC, anon, authenticated, service_role;

CREATE FUNCTION public.reserve_personal_free_ebook(p_operation_id uuid, p_email_hash text, p_payload_hash text, p_consent_version text)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, public AS $$
DECLARE existing public.personal_free_ebook_requests%ROWTYPE; inserted boolean;
BEGIN
  IF p_operation_id IS NULL OR p_email_hash IS NULL OR p_email_hash !~ '^[a-f0-9]{64}$'
     OR p_payload_hash IS NULL OR p_payload_hash !~ '^[a-f0-9]{64}$' OR p_consent_version IS DISTINCT FROM 'ebook-delivery-v1' THEN
    RAISE EXCEPTION 'invalid ebook request' USING ERRCODE = '22023';
  END IF;
  INSERT INTO public.personal_free_ebook_requests(operation_id, email_hash, payload_hash, consent_purpose, consent_version, status)
  VALUES (p_operation_id, p_email_hash, p_payload_hash, 'ebook_delivery', p_consent_version, 'pending')
  ON CONFLICT DO NOTHING RETURNING true INTO inserted;
  IF inserted THEN RETURN 'reserved'; END IF;
  SELECT * INTO existing FROM public.personal_free_ebook_requests
    WHERE operation_id = p_operation_id;
  IF FOUND THEN
    IF existing.email_hash <> p_email_hash OR existing.payload_hash <> p_payload_hash THEN
      RETURN 'conflict';
    END IF;
    RETURN existing.status;
  END IF;
  RETURN 'existing';
END;
$$;

CREATE FUNCTION public.finalize_personal_free_ebook(p_operation_id uuid, p_email_hash text, p_payload_hash text, p_status text, p_provider_id text, p_email text, p_name text)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, public AS $$
BEGIN
  IF p_operation_id IS NULL OR p_status IS NULL OR p_status NOT IN ('sent', 'rejected', 'unknown')
     OR p_email_hash IS NULL OR p_payload_hash IS NULL
     OR (p_status = 'sent' AND (p_provider_id IS NULL OR length(p_provider_id) = 0 OR length(p_provider_id) > 200 OR p_email IS NULL OR p_name IS NULL OR length(p_email) > 254 OR length(p_name) > 200))
     OR (p_status <> 'sent' AND (p_provider_id IS NOT NULL OR p_email IS NOT NULL OR p_name IS NOT NULL)) THEN
    RAISE EXCEPTION 'invalid ebook finalization' USING ERRCODE = '22023';
  END IF;
  UPDATE public.personal_free_ebook_requests
     SET status = p_status, provider_id = p_provider_id, updated_at = now()
   WHERE operation_id = p_operation_id AND email_hash = p_email_hash AND payload_hash = p_payload_hash AND status = 'pending';
  IF NOT FOUND THEN RETURN false; END IF;
  IF p_status = 'sent' THEN
    INSERT INTO public.personal_free_ebook_registrations(email_hash, email_normalized, recipient_name, consent_purpose, consent_version, consented_at)
    SELECT email_hash, lower(btrim(p_email)), btrim(p_name), consent_purpose, consent_version, consented_at
      FROM public.personal_free_ebook_requests WHERE operation_id = p_operation_id
    ON CONFLICT (email_hash) DO NOTHING;
  END IF;
  RETURN true;
END;
$$;

-- Manual reconciliation requires verified provider evidence; never release unknown automatically.
CREATE FUNCTION public.reconcile_personal_free_ebook(p_operation_id uuid, p_email_hash text, p_payload_hash text, p_status text, p_provider_id text, p_email text, p_name text, p_evidence text)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, public AS $$
BEGIN
  IF p_operation_id IS NULL OR p_email_hash IS NULL OR p_payload_hash IS NULL
     OR p_status IS NULL OR p_status NOT IN ('sent', 'rejected')
     OR p_evidence IS NULL OR length(btrim(p_evidence)) < 10 OR length(p_evidence) > 500
     OR (p_status = 'sent' AND (p_provider_id IS NULL OR length(p_provider_id) = 0 OR length(p_provider_id) > 200 OR p_email IS NULL OR p_name IS NULL OR length(p_email) > 254 OR length(p_name) > 200))
     OR (p_status = 'rejected' AND (p_provider_id IS NOT NULL OR p_email IS NOT NULL OR p_name IS NOT NULL)) THEN
    RAISE EXCEPTION 'invalid ebook reconciliation' USING ERRCODE = '22023';
  END IF;
  UPDATE public.personal_free_ebook_requests
     SET status = p_status, provider_id = p_provider_id,
         reconciled_at = now(), reconciliation_evidence = btrim(p_evidence), updated_at = now()
   WHERE operation_id = p_operation_id AND email_hash = p_email_hash AND payload_hash = p_payload_hash
     AND (status = 'unknown' OR (status = 'pending' AND updated_at < now() - interval '24 hours'));
  IF NOT FOUND THEN RETURN false; END IF;
  IF p_status = 'sent' THEN
    INSERT INTO public.personal_free_ebook_registrations(email_hash, email_normalized, recipient_name, consent_purpose, consent_version, consented_at)
    SELECT email_hash, lower(btrim(p_email)), btrim(p_name), consent_purpose, consent_version, consented_at
      FROM public.personal_free_ebook_requests WHERE operation_id = p_operation_id
    ON CONFLICT (email_hash) DO NOTHING;
  END IF;
  RETURN true;
END;
$$;
REVOKE ALL ON FUNCTION public.reserve_personal_free_ebook(uuid, text, text, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.finalize_personal_free_ebook(uuid, text, text, text, text, text, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.reconcile_personal_free_ebook(uuid, text, text, text, text, text, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.reserve_personal_free_ebook(uuid, text, text, text) TO service_role;
GRANT EXECUTE ON FUNCTION public.finalize_personal_free_ebook(uuid, text, text, text, text, text, text) TO service_role;
GRANT EXECUTE ON FUNCTION public.reconcile_personal_free_ebook(uuid, text, text, text, text, text, text, text) TO service_role;
