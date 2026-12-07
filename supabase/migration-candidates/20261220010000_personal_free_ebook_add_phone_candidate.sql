-- Candidate: add WhatsApp phone number to personal free ebook registrations.
ALTER TABLE public.personal_free_ebook_registrations
  ADD COLUMN phone text CHECK (phone IS NULL OR phone ~ '^[0-9]{10,15}$');

DROP FUNCTION IF EXISTS public.finalize_personal_free_ebook(uuid, text, text, text, text, text, text);

CREATE FUNCTION public.finalize_personal_free_ebook(p_operation_id uuid, p_email_hash text, p_payload_hash text, p_status text, p_provider_id text, p_email text, p_name text, p_phone text)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, public AS $$
BEGIN
  IF p_operation_id IS NULL OR p_status IS NULL OR p_status NOT IN ('sent', 'rejected', 'unknown')
     OR p_email_hash IS NULL OR p_payload_hash IS NULL
     OR (p_status = 'sent' AND (p_provider_id IS NULL OR length(p_provider_id) = 0 OR length(p_provider_id) > 200 OR p_email IS NULL OR p_name IS NULL OR length(p_email) > 254 OR length(p_name) > 200 OR (p_phone IS NOT NULL AND p_phone !~ '^[0-9]{10,15}$')))
     OR (p_status <> 'sent' AND (p_provider_id IS NOT NULL OR p_email IS NOT NULL OR p_name IS NOT NULL OR p_phone IS NOT NULL)) THEN
    RAISE EXCEPTION 'invalid ebook finalization' USING ERRCODE = '22023';
  END IF;
  UPDATE public.personal_free_ebook_requests
     SET status = p_status, provider_id = p_provider_id, updated_at = now()
   WHERE operation_id = p_operation_id AND email_hash = p_email_hash AND payload_hash = p_payload_hash AND status = 'pending';
  IF NOT FOUND THEN RETURN false; END IF;
  IF p_status = 'sent' THEN
    INSERT INTO public.personal_free_ebook_registrations(email_hash, email_normalized, recipient_name, phone, consent_purpose, consent_version, consented_at)
    SELECT email_hash, lower(btrim(p_email)), btrim(p_name), p_phone, consent_purpose, consent_version, consented_at
      FROM public.personal_free_ebook_requests WHERE operation_id = p_operation_id
    ON CONFLICT (email_hash) DO UPDATE SET phone = COALESCE(EXCLUDED.phone, public.personal_free_ebook_registrations.phone);
  END IF;
  RETURN true;
END;
$$;

REVOKE ALL ON FUNCTION public.finalize_personal_free_ebook(uuid, text, text, text, text, text, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.finalize_personal_free_ebook(uuid, text, text, text, text, text, text, text) TO service_role;
