import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

type ServerlessRequest = {
  method?: string;
  body?: unknown;
  query?: Record<string, string | string[] | undefined>;
  headers?: Record<string, string | string[] | undefined>;
};

type ServerlessResponse = {
  status: (code: number) => ServerlessResponse;
  json: (payload: unknown) => void;
};

const HttpUrlSchema = z
  .string()
  .trim()
  .max(500)
  .refine(
    (val) => {
      if (!val) return true;
      try {
        const u = new URL(val);
        return u.protocol === "http:" || u.protocol === "https:";
      } catch {
        return false;
      }
    },
    { message: "URL must be a valid http:// or https:// address." }
  );

const ProductPayloadSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must contain lowercase letters, numbers, and hyphens only."),
  name: z.string().trim().min(1, "Product name is required.").max(160),
  tagline: z.string().trim().max(160).default(""),
  description: z.string().trim().max(600).default(""),
  product_category: z.string().trim().max(160).default(""),
  positioning: z.string().trim().max(300).default(""),
  full_description: z.string().trim().max(4000).default(""),
  features: z.array(z.string().trim().max(300)).default([]),
  feature_categories: z
    .array(
      z.object({
        category: z.string().trim().max(160),
        items: z.array(z.string().trim().max(300)),
      })
    )
    .default([]),
  problems: z
    .array(
      z.object({
        title: z.string().trim().max(200),
        desc: z.string().trim().max(1000),
      })
    )
    .default([]),
  workflow_steps: z
    .array(
      z.object({
        step: z.string().trim().max(20),
        title: z.string().trim().max(200),
        desc: z.string().trim().max(1000),
      })
    )
    .default([]),
  target_audience: z.array(z.string().trim().max(300)).default([]),
  benefits: z.array(z.string().trim().max(300)).default([]),
  faqs: z
    .array(
      z.object({
        q: z.string().trim().max(400),
        a: z.string().trim().max(2000),
      })
    )
    .default([]),
  demo_url: HttpUrlSchema.nullable().optional(),
  live_url: HttpUrlSchema.nullable().optional(),
  published: z.boolean().default(false),
  display_order: z.number().int().min(0).max(1000).default(0),
});

function parseBody(req: ServerlessRequest): Record<string, unknown> {
  if (typeof req.body === "string") {
    return JSON.parse(req.body) as Record<string, unknown>;
  }
  if (req.body && typeof req.body === "object") {
    return req.body as Record<string, unknown>;
  }
  return {};
}

function getBearerToken(req: ServerlessRequest): string | null {
  const auth = req.headers?.authorization || req.headers?.Authorization;
  if (typeof auth !== "string") return null;
  const match = auth.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : null;
}

async function verifyAdmin(
  supabaseUrl: string,
  anonKey: string,
  token: string | null
): Promise<{ ok: true; userId: string } | { ok: false; status: number; error: string }> {
  if (!token) {
    return { ok: false, status: 401, error: "Authentication required." };
  }

  const authClient = createClient(supabaseUrl, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${token}` } },
  });

  const { data: userData, error: userErr } = await authClient.auth.getUser(token);
  if (userErr || !userData.user) {
    return { ok: false, status: 401, error: "Invalid or expired session." };
  }

  const { data: isAdmin, error: roleErr } = await authClient.rpc("has_role", {
    _user_id: userData.user.id,
    _role: "admin",
  });

  if (roleErr || !isAdmin) {
    return { ok: false, status: 403, error: "Admin authorization required." };
  }

  return { ok: true, userId: userData.user.id };
}

export default async function handler(req: ServerlessRequest, res: ServerlessResponse) {
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const anonKey =
    process.env.SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  const serviceRoleKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;

  if (!supabaseUrl || !anonKey) {
    res.status(503).json({ ok: false, error: "CMS database is not configured." });
    return;
  }

  const method = (req.method || "GET").toUpperCase();

  if (method === "GET") {
    const scopeParam = req.query?.scope;
    const isAdminScope = scopeParam === "admin";
    const token = getBearerToken(req);

    if (isAdminScope) {
      const authCheck = await verifyAdmin(supabaseUrl, anonKey, token);
      if (!authCheck.ok) {
        res.status(authCheck.status).json({ ok: false, error: authCheck.error });
        return;
      }

      const client = createClient(supabaseUrl, serviceRoleKey || anonKey, {
        auth: { persistSession: false, autoRefreshToken: false },
        global: serviceRoleKey ? undefined : { headers: { Authorization: `Bearer ${token}` } },
      });

      const { data, error } = await client
        .from("cms_products")
        .select("*")
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: true });

      if (error) {
        res.status(500).json({ ok: false, error: "Unable to load admin products." });
        return;
      }

      res.status(200).json({ ok: true, products: data ?? [] });
      return;
    }

    const publicClient = createClient(supabaseUrl, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data, error } = await publicClient
      .from("cms_products")
      .select("*")
      .eq("published", true)
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: true });

    if (error) {
      res.status(500).json({ ok: false, error: "Unable to load published products." });
      return;
    }

    res.status(200).json({ ok: true, products: data ?? [] });
    return;
  }

  // All write methods require verified admin session
  const token = getBearerToken(req);
  const authCheck = await verifyAdmin(supabaseUrl, anonKey, token);
  if (!authCheck.ok) {
    res.status(authCheck.status).json({ ok: false, error: authCheck.error });
    return;
  }

  const writeClient = createClient(supabaseUrl, serviceRoleKey || anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: serviceRoleKey ? undefined : { headers: { Authorization: `Bearer ${token}` } },
  });

  if (method === "DELETE") {
    let rawBody: Record<string, unknown>;
    try {
      rawBody = parseBody(req);
    } catch {
      res.status(400).json({ ok: false, error: "Invalid JSON payload." });
      return;
    }

    const parsedId = z.string().uuid().safeParse(typeof rawBody.id === "string" ? rawBody.id.trim() : "");
    if (!parsedId.success) {
      res.status(400).json({ ok: false, error: "A valid product ID (UUID) is required for deletion." });
      return;
    }
    const id = parsedId.data;

    const { error } = await writeClient.from("cms_products").delete().eq("id", id);
    if (error) {
      res.status(500).json({ ok: false, error: "Unable to delete product." });
      return;
    }

    res.status(200).json({ ok: true });
    return;
  }

  if (method === "POST" || method === "PUT") {
    let rawBody: Record<string, unknown>;
    try {
      rawBody = parseBody(req);
    } catch {
      res.status(400).json({ ok: false, error: "Invalid JSON payload." });
      return;
    }

    const parsed = ProductPayloadSchema.safeParse(rawBody);
    if (!parsed.success) {
      const msg = parsed.error.issues[0]?.message || "Invalid product payload.";
      res.status(400).json({ ok: false, error: msg });
      return;
    }

    const p = parsed.data;
    const record = {
      slug: p.slug,
      name: p.name,
      tagline: p.tagline,
      description: p.description,
      product_category: p.product_category,
      positioning: p.positioning,
      full_description: p.full_description,
      features: p.features,
      feature_categories: p.feature_categories,
      problems: p.problems,
      workflow_steps: p.workflow_steps,
      target_audience: p.target_audience,
      benefits: p.benefits,
      faqs: p.faqs,
      demo_url: p.demo_url && p.demo_url.length > 0 ? p.demo_url : null,
      live_url: p.live_url && p.live_url.length > 0 ? p.live_url : null,
      published: p.published,
      display_order: p.display_order,
    };

    if (method === "POST") {
      const { data, error } = await writeClient
        .from("cms_products")
        .insert(record)
        .select("*")
        .single();

      if (error) {
        if (error.code === "23505") {
          res.status(409).json({ ok: false, error: "A product with this slug already exists." });
          return;
        }
        res.status(500).json({ ok: false, error: "Unable to create product." });
        return;
      }

      res.status(201).json({ ok: true, product: data });
      return;
    }

    // PUT update by id or slug
    const query = writeClient.from("cms_products").update(record);
    const { data, error } = p.id
      ? await query.eq("id", p.id).select("*").single()
      : await query.eq("slug", p.slug).select("*").single();

    if (error) {
      if (error.code === "23505") {
        res.status(409).json({ ok: false, error: "A product with this slug already exists." });
        return;
      }
      res.status(500).json({ ok: false, error: "Unable to update product." });
      return;
    }

    res.status(200).json({ ok: true, product: data });
    return;
  }

  res.status(405).json({ ok: false, error: "Method not allowed." });
}
