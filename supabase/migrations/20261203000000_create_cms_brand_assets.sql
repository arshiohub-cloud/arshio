-- Dedicated table and Storage bucket for CMS-managed Website Logo & Favicon

CREATE TABLE IF NOT EXISTS public.cms_brand_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  asset_key text NOT NULL UNIQUE CHECK (asset_key IN ('brand_logo', 'favicon')),
  label text NOT NULL,
  image_url text CHECK (image_url IS NULL OR image_url ~* '^https?://'),
  storage_path text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS cms_brand_assets_touch ON public.cms_brand_assets;
CREATE TRIGGER cms_brand_assets_touch
  BEFORE UPDATE ON public.cms_brand_assets
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

ALTER TABLE public.cms_brand_assets ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.cms_brand_assets FROM anon;
GRANT SELECT ON public.cms_brand_assets TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.cms_brand_assets TO authenticated;
GRANT ALL ON public.cms_brand_assets TO service_role;

DROP POLICY IF EXISTS "Public read cms_brand_assets" ON public.cms_brand_assets;
CREATE POLICY "Public read cms_brand_assets"
  ON public.cms_brand_assets
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Admins insert cms_brand_assets" ON public.cms_brand_assets;
CREATE POLICY "Admins insert cms_brand_assets"
  ON public.cms_brand_assets
  FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins update cms_brand_assets" ON public.cms_brand_assets;
CREATE POLICY "Admins update cms_brand_assets"
  ON public.cms_brand_assets
  FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins delete cms_brand_assets" ON public.cms_brand_assets;
CREATE POLICY "Admins delete cms_brand_assets"
  ON public.cms_brand_assets
  FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

INSERT INTO public.cms_brand_assets (asset_key, label, image_url, storage_path)
VALUES
  ('brand_logo', 'Website Logo', NULL, NULL),
  ('favicon', 'Website Favicon', NULL, NULL)
ON CONFLICT (asset_key) DO NOTHING;

-- Dedicated Storage Bucket for brand logo & favicon (2 MB max)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'brand-assets',
  'brand-assets',
  true,
  2097152,
  ARRAY[
    'image/webp',
    'image/png',
    'image/jpeg',
    'image/svg+xml',
    'image/x-icon',
    'image/vnd.microsoft.icon'
  ]
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Public read brand assets" ON storage.objects;
CREATE POLICY "Public read brand assets"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'brand-assets');

DROP POLICY IF EXISTS "Admins upload brand assets" ON storage.objects;
CREATE POLICY "Admins upload brand assets"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'brand-assets'
    AND public.has_role(auth.uid(), 'admin')
  );

DROP POLICY IF EXISTS "Admins update brand assets" ON storage.objects;
CREATE POLICY "Admins update brand assets"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'brand-assets'
    AND public.has_role(auth.uid(), 'admin')
  )
  WITH CHECK (
    bucket_id = 'brand-assets'
    AND public.has_role(auth.uid(), 'admin')
  );

DROP POLICY IF EXISTS "Admins delete brand assets" ON storage.objects;
CREATE POLICY "Admins delete brand assets"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'brand-assets'
    AND public.has_role(auth.uid(), 'admin')
  );
