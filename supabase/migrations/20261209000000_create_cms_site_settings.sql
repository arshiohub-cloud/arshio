-- Persistent CMS-managed Site & Contact Settings (singleton key 'default')

CREATE TABLE IF NOT EXISTS public.cms_site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  settings_key text NOT NULL UNIQUE DEFAULT 'default',
  settings jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS cms_site_settings_touch ON public.cms_site_settings;
CREATE TRIGGER cms_site_settings_touch
  BEFORE UPDATE ON public.cms_site_settings
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

ALTER TABLE public.cms_site_settings ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.cms_site_settings FROM anon;
GRANT SELECT ON public.cms_site_settings TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.cms_site_settings TO authenticated;
GRANT ALL ON public.cms_site_settings TO service_role;

DROP POLICY IF EXISTS "Public read cms_site_settings" ON public.cms_site_settings;
CREATE POLICY "Public read cms_site_settings"
  ON public.cms_site_settings
  FOR SELECT
  TO anon, authenticated
  USING (settings_key = 'default');

DROP POLICY IF EXISTS "Admins read all cms_site_settings" ON public.cms_site_settings;
CREATE POLICY "Admins read all cms_site_settings"
  ON public.cms_site_settings
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins insert cms_site_settings" ON public.cms_site_settings;
CREATE POLICY "Admins insert cms_site_settings"
  ON public.cms_site_settings
  FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins update cms_site_settings" ON public.cms_site_settings;
CREATE POLICY "Admins update cms_site_settings"
  ON public.cms_site_settings
  FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins delete cms_site_settings" ON public.cms_site_settings;
CREATE POLICY "Admins delete cms_site_settings"
  ON public.cms_site_settings
  FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

INSERT INTO public.cms_site_settings (settings_key, settings)
VALUES ('default', '{}'::jsonb)
ON CONFLICT (settings_key) DO NOTHING;
