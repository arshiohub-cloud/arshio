-- F-08: Harden public.set_cms_products_updated_at() with explicit search_path

CREATE OR REPLACE FUNCTION public.set_cms_products_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;
