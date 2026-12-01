-- A-07: remove service_role bypass from is_admin_email()
--
-- The previous version returned true unconditionally for any JWT carrying
-- role = 'service_role'. Because auth.role() reads the JWT claim (not a
-- server-side truth), a carefully crafted token could claim that role and
-- gain unrestricted access to every admin RLS policy without being listed
-- in public.admin_emails.
--
-- Fix: drop the shortcut. The function now always checks admin_emails.
-- Edge Functions that legitimately need to bypass RLS already do so via
-- the service-role secret on the server side (bypassing RLS entirely);
-- they do not call this function.

CREATE OR REPLACE FUNCTION public.is_admin_email()
RETURNS boolean
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  jwt_email text;
BEGIN
  jwt_email := public.current_user_email();

  IF jwt_email IS NULL OR jwt_email = '' THEN
    RETURN false;
  END IF;

  RETURN EXISTS (
    SELECT 1
    FROM public.admin_emails ae
    WHERE ae.email = jwt_email
  );
END;
$$;
