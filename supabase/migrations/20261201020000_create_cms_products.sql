-- Shared Supabase Product CMS (`public.cms_products`)
-- Public visitors can read only published products.
-- Only authenticated admins (`public.has_role(auth.uid(), 'admin')`) can read unpublished products or write/delete products.

CREATE TABLE IF NOT EXISTS public.cms_products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  name text NOT NULL CHECK (length(btrim(name)) BETWEEN 1 AND 160),
  tagline text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  product_category text NOT NULL DEFAULT '',
  positioning text NOT NULL DEFAULT '',
  full_description text NOT NULL DEFAULT '',
  features jsonb NOT NULL DEFAULT '[]'::jsonb,
  feature_categories jsonb NOT NULL DEFAULT '[]'::jsonb,
  problems jsonb NOT NULL DEFAULT '[]'::jsonb,
  workflow_steps jsonb NOT NULL DEFAULT '[]'::jsonb,
  target_audience jsonb NOT NULL DEFAULT '[]'::jsonb,
  benefits jsonb NOT NULL DEFAULT '[]'::jsonb,
  faqs jsonb NOT NULL DEFAULT '[]'::jsonb,
  demo_url text CHECK (demo_url IS NULL OR demo_url ~* '^https?://'),
  live_url text CHECK (live_url IS NULL OR live_url ~* '^https?://'),
  published boolean NOT NULL DEFAULT false,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_cms_products_published_order
  ON public.cms_products (published, display_order ASC, created_at ASC);

CREATE OR REPLACE FUNCTION public.set_cms_products_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_cms_products_updated_at ON public.cms_products;
CREATE TRIGGER trg_cms_products_updated_at
  BEFORE UPDATE ON public.cms_products
  FOR EACH ROW
  EXECUTE FUNCTION public.set_cms_products_updated_at();

ALTER TABLE public.cms_products ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.cms_products FROM anon;
REVOKE ALL ON public.cms_products FROM authenticated;

GRANT SELECT ON public.cms_products TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.cms_products TO authenticated;
GRANT ALL ON public.cms_products TO service_role;

DROP POLICY IF EXISTS "Public read published cms_products" ON public.cms_products;
CREATE POLICY "Public read published cms_products"
ON public.cms_products
FOR SELECT
TO anon, authenticated
USING (published = true);

DROP POLICY IF EXISTS "Admins read all cms_products" ON public.cms_products;
CREATE POLICY "Admins read all cms_products"
ON public.cms_products
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins insert cms_products" ON public.cms_products;
CREATE POLICY "Admins insert cms_products"
ON public.cms_products
FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins update cms_products" ON public.cms_products;
CREATE POLICY "Admins update cms_products"
ON public.cms_products
FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins delete cms_products" ON public.cms_products;
CREATE POLICY "Admins delete cms_products"
ON public.cms_products
FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Idempotent seed of the four verified Arshio business software products (no fake demo/live URLs)
INSERT INTO public.cms_products (
  slug,
  name,
  tagline,
  description,
  product_category,
  positioning,
  full_description,
  features,
  feature_categories,
  problems,
  workflow_steps,
  target_audience,
  benefits,
  faqs,
  demo_url,
  live_url,
  published,
  display_order
)
VALUES
(
  'ecommerce-pos',
  'E-commerce + POS',
  'Retail & Online Commerce',
  'Manage online selling and point-of-sale operations.',
  'Retail & Point of Sale',
  'Manage Your Sales, Products & Business Operations in One System.',
  'Built for retail shops, online sellers, and growing SMBs that want to organize product records, inventory tracking, point-of-sale billing, orders, customer records, and sales reporting in one structured platform.',
  '["Product & inventory management", "Point-of-sale billing & sales management", "Order & customer records"]'::jsonb,
  '[{"category":"Catalog & Inventory","items":["Product catalog records","Stock & inventory tracking","Category & variant organization"]},{"category":"Sales & POS Operations","items":["Point-of-sale billing workflow","Order management records","Sales summary reporting"]},{"category":"Customer Records","items":["Customer profile records","Order history lookup","Operational reporting views"]}]'::jsonb,
  '[{"title":"Disconnected Product & Stock Records","desc":"Tracking items across spreadsheets and manual notebooks leads to mismatched counts and slow updates."},{"title":"Slow Checkout & Order Tracking","desc":"Handling counter sales and online orders without a unified record creates extra manual reconciliation work."},{"title":"Limited Daily Sales Visibility","desc":"Without structured sales and customer records, reviewing daily performance requires manual tallying."}]'::jsonb,
  '[{"step":"01","title":"Organize Product Records","desc":"Add products, pricing, and stock quantities into the catalog."},{"step":"02","title":"Record Sales & Orders","desc":"Process counter POS sales or log incoming customer orders."},{"step":"03","title":"Update Inventory & Customer History","desc":"Keep stock counts and customer purchase records aligned."},{"step":"04","title":"Review Operational Reports","desc":"Check daily sales and inventory summaries in one place."}]'::jsonb,
  '["Retail shops and showrooms","Small and medium retail businesses","Online sellers managing direct orders","Businesses handling both physical and online sales"]'::jsonb,
  '["Clearer visibility into product stock and daily sales records","Reduced manual tallying across counter and order logs","Organized customer and order history for faster lookup","Structured operational reporting for day-to-day decisions"]'::jsonb,
  '[{"q":"Is E-commerce + POS connected to the Arshio agency website backend?","a":"No. E-commerce + POS is an independent software project with its own separate environment. This website provides product information and links to an external demo or live URL when configured."},{"q":"Does it include payment gateway or accounting software integrations out of the box?","a":"External payment gateway, accounting, or hardware integrations depend on your specific deployment scope. Contact our team via /contact to discuss your exact requirements."},{"q":"Can we see a live demo before requesting a proposal?","a":"When an external demo URL is configured, a View Demo button appears on this page. Otherwise, use Request a Product Demo to schedule a walkthrough via /contact."},{"q":"How is pricing determined for our business?","a":"We prepare custom proposals based on your store setup and operational requirements. Use Request a Custom Quote to share your needs."}]'::jsonb,
  NULL,
  NULL,
  true,
  1
),
(
  'parlour-management',
  'Parlour / Salon Management',
  'Salons, Spas & Beauty',
  'Manage appointments, customers, and salon operations.',
  'Service & Appointment Software',
  'Manage Your Parlour Operations, Appointments & Customers More Efficiently.',
  'Designed for beauty parlours, salons, spas, and appointment-based service businesses to organize customer records, appointment schedules, service menus, staff records, billing, and daily business reporting.',
  '["Customer & appointment management", "Service & staff management", "Billing & business reporting"]'::jsonb,
  '[{"category":"Appointments & Customers","items":["Appointment scheduling records","Customer profile management","Visit & service history"]},{"category":"Services & Staff","items":["Service catalog & pricing list","Staff assignment records","Daily schedule overview"]},{"category":"Billing & Reporting","items":["Service billing & receipts","Daily revenue summaries","Operational reporting"]}]'::jsonb,
  '[{"title":"Manual Appointment Notebooks","desc":"Paper registers and scattered chat messages make it easy to double-book slots or lose customer notes."},{"title":"Disorganized Service & Staff Tracking","desc":"Tracking which staff member handled which service becomes time-consuming during busy hours."},{"title":"Slow End-of-Day Billing Review","desc":"Reconciling manual receipts at closing takes extra staff time every evening."}]'::jsonb,
  '[{"step":"01","title":"Set Up Services & Staff","desc":"Enter your service menu, durations, and team member records."},{"step":"02","title":"Log Customer Appointments","desc":"Record bookings and assign available staff members."},{"step":"03","title":"Complete Service Billing","desc":"Generate itemized bills for completed services."},{"step":"04","title":"Review Daily Operations","desc":"Check appointment logs and billing summaries."}]'::jsonb,
  '["Beauty parlours and makeup studios","Hair and grooming salons","Spas and wellness centers","Appointment-based personal care businesses"]'::jsonb,
  '["Cleaner appointment tracking with fewer scheduling mix-ups","Organized customer records for more consistent service","Faster billing and clearer end-of-day operational summaries","Better visibility into staff schedules and popular services"]'::jsonb,
  '[{"q":"Is Parlour / Salon Management integrated into the Arshio agency website?","a":"No. It is maintained as a separate, independent software product. This page provides an overview and links externally if a demo or live URL is configured."},{"q":"Does it include automated WhatsApp reminders or online self-booking by default?","a":"Automated messaging reminders, online booking portals, or payment integrations are not assumed by default and depend on your project scope. Reach out via /contact to confirm what is needed for your salon."},{"q":"How can we request a walkthrough?","a":"If no live demo URL is listed yet, click Request a Product Demo or Request a Custom Quote to contact our team via /contact."},{"q":"Can it be tailored to single-branch or growing parlour teams?","a":"Share your branch count, staff size, and workflow needs on /contact so we can recommend the right setup."}]'::jsonb,
  NULL,
  NULL,
  true,
  2
),
(
  'real-estate-erp',
  'Real Estate ERP',
  'Property & Developers',
  'Organize real estate business operations and management.',
  'Real Estate Operations',
  'Bring Your Real Estate Operations & Business Records Into Better Control.',
  'Purpose-built for real estate developers, property management teams, and real estate sales teams to centralize project records, customer and lead records, bookings, sales tracking, payment records, and operational reporting.',
  '["Property & project records", "Customer, lead & booking records", "Sales, payment & operational reporting"]'::jsonb,
  '[{"category":"Projects & Inventory","items":["Property & project records","Unit availability tracking","Project status overview"]},{"category":"Leads, Bookings & Sales","items":["Customer & lead records","Booking records management","Sales tracking logs"]},{"category":"Payments & Reporting","items":["Payment schedule records","Installment log tracking","Operational reporting"]}]'::jsonb,
  '[{"title":"Fragmented Project & Unit Spreadsheets","desc":"Managing available units, bookings, and buyer records across separate files causes version confusion."},{"title":"Unclear Booking & Payment Tracking","desc":"Tracking installment schedules and payment records manually makes status checks slow for sales and finance teams."},{"title":"Scattered Lead & Client History","desc":"Sales teams lose time searching for past prospect interactions and booking details."}]'::jsonb,
  '[{"step":"01","title":"Register Projects & Units","desc":"Set up property projects and individual unit records."},{"step":"02","title":"Track Leads & Bookings","desc":"Record prospect inquiries and unit booking details."},{"step":"03","title":"Log Payment Schedules","desc":"Maintain structured payment and installment records."},{"step":"04","title":"Monitor Operational Reports","desc":"Review sales progress and unit status summaries."}]'::jsonb,
  '["Real estate developers","Property management businesses","Real estate sales and brokerage teams","Commercial and residential project operators"]'::jsonb,
  '["Centralized project, unit, and booking records in one system","Clearer tracking of customer inquiries and sales stages","Structured payment logs for easier internal follow-up","Better operational visibility for management teams"]'::jsonb,
  '[{"q":"Is Real Estate ERP connected to the Arshio agency website database?","a":"No. Real Estate ERP is an independent software project with its own separate backend. This website only presents product details and external links."},{"q":"Does it include automated payment collection or legal document generation?","a":"Automated payment gateways, accounting compliance tools, and external client portals are not claimed as built-in defaults. Contact us via /contact to discuss your exact requirements."},{"q":"How can we view a demo of Real Estate ERP?","a":"When an external demo URL is configured in our CMS, a View Demo button is displayed. Otherwise, use Request a Product Demo to connect with our team via /contact."},{"q":"Can we request a custom proposal for our property portfolio?","a":"Yes. Share your project count and team workflow on /contact and we will prepare a tailored proposal."}]'::jsonb,
  NULL,
  NULL,
  true,
  3
),
(
  'manufacturing-erp',
  'Manufacturing ERP',
  'Production & Operations',
  'Support manufacturing workflows and operational management.',
  'Manufacturing Operations',
  'Organize Manufacturing Operations, Inventory & Production Workflows.',
  'Designed for small and medium manufacturers, production businesses, and factory operations teams to keep product records, raw material records, inventory, production tracking, orders, and operational reporting organized.',
  '["Product, raw material & inventory records", "Production tracking & orders", "Operational reporting"]'::jsonb,
  '[{"category":"Materials & Inventory","items":["Product records management","Raw material records","Inventory stock tracking"]},{"category":"Production & Orders","items":["Production batch tracking","Order records management","Workflow status visibility"]},{"category":"Operational Reporting","items":["Inventory & usage summaries","Production output logs","Management reporting views"]}]'::jsonb,
  '[{"title":"Manual Raw Material & Stock Logs","desc":"Paper logs and disconnected spreadsheets make it difficult to see current raw material and finished-goods levels."},{"title":"Limited Production Progress Visibility","desc":"Tracking active orders and production stages manually slows down coordination across operations teams."},{"title":"Time-Consuming Operational Reporting","desc":"Compiling daily production and inventory summaries by hand delays management reviews."}]'::jsonb,
  '[{"step":"01","title":"Maintain Product & Material Records","desc":"Log raw materials, finished products, and stock levels."},{"step":"02","title":"Record Production & Orders","desc":"Track production batches alongside incoming orders."},{"step":"03","title":"Update Inventory Balances","desc":"Keep material usage and finished inventory records current."},{"step":"04","title":"Review Operational Reports","desc":"Check production and stock summaries for planning."}]'::jsonb,
  '["Small and medium manufacturers","Production and assembly businesses","Factory operations and inventory teams","Growing industrial units moving off spreadsheets"]'::jsonb,
  '["Organized product, raw material, and inventory records","Clearer day-to-day tracking of production and orders","Less manual paperwork across factory operations","Structured operational reporting for management"]'::jsonb,
  '[{"q":"Is Manufacturing ERP connected to the Arshio agency website?","a":"No. Manufacturing ERP is a separate, independent software product. The Arshio website only displays product information and links externally when demo or live URLs are configured."},{"q":"Does it include machine hardware integration or external accounting sync?","a":"Machine integrations, automated scheduling, quality control modules, or external accounting sync are not claimed as out-of-the-box features. Contact us via /contact to discuss custom requirements."},{"q":"How can we see the system in action?","a":"If a demo URL is configured, View Demo will appear on this page. Otherwise, click Request a Product Demo to arrange a walkthrough via /contact."},{"q":"How do we get a tailored quote?","a":"Use Request a Custom Quote to share your production workflow and team size on /contact."}]'::jsonb,
  NULL,
  NULL,
  true,
  4
)
ON CONFLICT (slug) DO NOTHING;
