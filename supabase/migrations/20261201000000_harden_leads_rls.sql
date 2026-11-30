-- Harden RLS on leads, lead_submissions, and audit_bookings
-- Ensure anon can INSERT leads only; only verified admins can SELECT/UPDATE/DELETE.

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_bookings ENABLE ROW LEVEL SECURITY;

REVOKE SELECT, UPDATE, DELETE ON public.leads FROM anon;
REVOKE SELECT, UPDATE, DELETE ON public.lead_submissions FROM anon;
REVOKE SELECT, UPDATE, DELETE ON public.audit_bookings FROM anon;

GRANT INSERT ON public.leads TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.leads TO authenticated;
GRANT ALL ON public.leads TO service_role;

GRANT SELECT, UPDATE, DELETE ON public.lead_submissions TO authenticated;
GRANT ALL ON public.lead_submissions TO service_role;

GRANT INSERT ON public.audit_bookings TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.audit_bookings TO authenticated;
GRANT ALL ON public.audit_bookings TO service_role;

DROP POLICY IF EXISTS "Admins select leads" ON public.leads;
DROP POLICY IF EXISTS "Admins update leads" ON public.leads;
DROP POLICY IF EXISTS "Admins delete leads" ON public.leads;

CREATE POLICY "Admins select leads"
ON public.leads
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins update leads"
ON public.leads
FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins delete leads"
ON public.leads
FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins manage lead_submissions" ON public.lead_submissions;
CREATE POLICY "Admins manage lead_submissions"
ON public.lead_submissions
FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins manage audit_bookings" ON public.audit_bookings;
CREATE POLICY "Admins manage audit_bookings"
ON public.audit_bookings
FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));
