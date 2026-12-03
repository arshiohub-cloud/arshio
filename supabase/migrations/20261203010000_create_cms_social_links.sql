-- Persistent CMS-managed Social Media Links

CREATE TABLE IF NOT EXISTS public.cms_social_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  platform text NOT NULL UNIQUE CHECK (
    platform IN ('linkedin', 'facebook', 'instagram', 'youtube', 'x', 'website')
  ),
  label text NOT NULL,
  url text CHECK (url IS NULL OR url ~* '^https?://'),
  enabled boolean NOT NULL DEFAULT true,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_cms_social_links_enabled_order
  ON public.cms_social_links (enabled, display_order, created_at);

DROP TRIGGER IF EXISTS cms_social_links_touch ON public.cms_social_links;
CREATE TRIGGER cms_social_links_touch
  BEFORE UPDATE ON public.cms_social_links
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

ALTER TABLE public.cms_social_links ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.cms_social_links FROM anon;
GRANT SELECT ON public.cms_social_links TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.cms_social_links TO authenticated;
GRANT ALL ON public.cms_social_links TO service_role;

DROP POLICY IF EXISTS "Public read enabled cms_social_links" ON public.cms_social_links;
CREATE POLICY "Public read enabled cms_social_links"
  ON public.cms_social_links
  FOR SELECT
  TO anon, authenticated
  USING (enabled = true AND url IS NOT NULL);

DROP POLICY IF EXISTS "Admins read all cms_social_links" ON public.cms_social_links;
CREATE POLICY "Admins read all cms_social_links"
  ON public.cms_social_links
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins insert cms_social_links" ON public.cms_social_links;
CREATE POLICY "Admins insert cms_social_links"
  ON public.cms_social_links
  FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins update cms_social_links" ON public.cms_social_links;
CREATE POLICY "Admins update cms_social_links"
  ON public.cms_social_links
  FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins delete cms_social_links" ON public.cms_social_links;
CREATE POLICY "Admins delete cms_social_links"
  ON public.cms_social_links
  FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

INSERT INTO public.cms_social_links (platform, label, url, enabled, display_order)
VALUES
  ('linkedin', 'LinkedIn', 'https://linkedin.com/company/arshio', true, 1),
  ('facebook', 'Facebook', NULL, false, 2),
  ('instagram', 'Instagram', 'https://instagram.com/arshio.agency', true, 3),
  ('youtube', 'YouTube', 'https://youtube.com/@arshio', true, 4),
  ('x', 'X (Twitter)', NULL, false, 5),
  ('website', 'Website', NULL, false, 6)
ON CONFLICT (platform) DO NOTHING;
