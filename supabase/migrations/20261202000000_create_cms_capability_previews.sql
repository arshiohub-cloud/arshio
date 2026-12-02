-- Dedicated table and Storage bucket for Homepage Illustrative Capability Preview images

CREATE TABLE IF NOT EXISTS public.cms_capability_previews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tab_key text NOT NULL UNIQUE CHECK (
    tab_key IN (
      'whatsapp-messenger-ai',
      'lead-appointment-ai',
      'workflow-automation',
      'business-software-suite'
    )
  ),
  label text NOT NULL,
  image_url text CHECK (image_url IS NULL OR image_url ~* '^https?://'),
  storage_path text,
  alt_text text NOT NULL DEFAULT '',
  published boolean NOT NULL DEFAULT true,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_cms_capability_previews_published_order
  ON public.cms_capability_previews (published, display_order, created_at);

DROP TRIGGER IF EXISTS cms_capability_previews_touch ON public.cms_capability_previews;
CREATE TRIGGER cms_capability_previews_touch
  BEFORE UPDATE ON public.cms_capability_previews
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

ALTER TABLE public.cms_capability_previews ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.cms_capability_previews FROM anon;
GRANT SELECT ON public.cms_capability_previews TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.cms_capability_previews TO authenticated;
GRANT ALL ON public.cms_capability_previews TO service_role;

DROP POLICY IF EXISTS "Public read published cms_capability_previews" ON public.cms_capability_previews;
CREATE POLICY "Public read published cms_capability_previews"
  ON public.cms_capability_previews
  FOR SELECT
  TO anon, authenticated
  USING (published = true);

DROP POLICY IF EXISTS "Admins read all cms_capability_previews" ON public.cms_capability_previews;
CREATE POLICY "Admins read all cms_capability_previews"
  ON public.cms_capability_previews
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins insert cms_capability_previews" ON public.cms_capability_previews;
CREATE POLICY "Admins insert cms_capability_previews"
  ON public.cms_capability_previews
  FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins update cms_capability_previews" ON public.cms_capability_previews;
CREATE POLICY "Admins update cms_capability_previews"
  ON public.cms_capability_previews
  FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins delete cms_capability_previews" ON public.cms_capability_previews;
CREATE POLICY "Admins delete cms_capability_previews"
  ON public.cms_capability_previews
  FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

INSERT INTO public.cms_capability_previews (
  tab_key,
  label,
  image_url,
  storage_path,
  alt_text,
  published,
  display_order
)
VALUES
  (
    'whatsapp-messenger-ai',
    'WhatsApp & FB AI',
    NULL,
    NULL,
    'Illustrative preview of WhatsApp and Messenger AI customer inquiry handling',
    true,
    1
  ),
  (
    'lead-appointment-ai',
    'Lead & Booking AI',
    NULL,
    NULL,
    'Illustrative preview of AI lead qualification and appointment request handling',
    true,
    2
  ),
  (
    'workflow-automation',
    'Workflow AI',
    NULL,
    NULL,
    'Illustrative preview of workflow automation and inquiry routing',
    true,
    3
  ),
  (
    'business-software-suite',
    'Business Software',
    NULL,
    NULL,
    'Illustrative preview of Arshio independent business software products',
    true,
    4
  )
ON CONFLICT (tab_key) DO NOTHING;

-- Dedicated Storage Bucket for capability preview images (WebP, AVIF, PNG, JPEG; 5 MB max)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'capability-previews',
  'capability-previews',
  true,
  5242880,
  ARRAY['image/webp', 'image/avif', 'image/png', 'image/jpeg']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Public read published capability previews" ON storage.objects;
CREATE POLICY "Public read published capability previews"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (
    bucket_id = 'capability-previews'
    AND EXISTS (
      SELECT 1
      FROM public.cms_capability_previews p
      WHERE p.storage_path = name
        AND p.published = true
    )
  );

DROP POLICY IF EXISTS "Admins read all capability previews" ON storage.objects;
CREATE POLICY "Admins read all capability previews"
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'capability-previews'
    AND public.has_role(auth.uid(), 'admin')
  );

DROP POLICY IF EXISTS "Admins upload capability previews" ON storage.objects;
CREATE POLICY "Admins upload capability previews"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'capability-previews'
    AND public.has_role(auth.uid(), 'admin')
  );

DROP POLICY IF EXISTS "Admins update capability previews" ON storage.objects;
CREATE POLICY "Admins update capability previews"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'capability-previews'
    AND public.has_role(auth.uid(), 'admin')
  )
  WITH CHECK (
    bucket_id = 'capability-previews'
    AND public.has_role(auth.uid(), 'admin')
  );

DROP POLICY IF EXISTS "Admins delete capability previews" ON storage.objects;
CREATE POLICY "Admins delete capability previews"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'capability-previews'
    AND public.has_role(auth.uid(), 'admin')
  );
