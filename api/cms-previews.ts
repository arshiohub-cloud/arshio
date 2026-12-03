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

const TAB_KEYS = [
  "whatsapp-messenger-ai",
  "lead-appointment-ai",
  "workflow-automation",
  "business-software-suite",
] as const;

const UpdatePreviewSchema = z.object({
  tab_key: z.enum(TAB_KEYS),
  image_url: z
    .string()
    .trim()
    .max(800)
    .refine((val) => {
      if (!val) return true;
      try {
        const u = new URL(val);
        return u.protocol === "http:" || u.protocol === "https:";
      } catch {
        return false;
      }
    }, "Image URL must be a valid http:// or https:// address.")
    .nullable(),
  storage_path: z
    .string()
    .trim()
    .max(300)
    .regex(/^previews\/[a-z0-9-]+\/[a-zA-Z0-9._-]+$/, "Invalid storage path format.")
    .nullable(),
  alt_text: z.string().trim().max(240).optional(),
  published: z.boolean().optional(),
  remove_storage_path: z
    .string()
    .trim()
    .max(300)
    .regex(/^previews\/[a-z0-9-]+\/[a-zA-Z0-9._-]+$/)
    .nullable()
    .optional(),
});

function parseBody(body: unknown): Record<string, unknown> {
  if (typeof body === "string") {
    try {
      return JSON.parse(body) as Record<string, unknown>;
    } catch {
      return {};
    }
  }
  if (body && typeof body === "object") {
    return body as Record<string, unknown>;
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
    res.status(503).json({ ok: false, error: "CMS preview database is not configured." });
    return;
  }

  const method = (req.method || "GET").toUpperCase();

  if (method === "GET") {
    const isAdminScope = req.query?.scope === "admin";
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
        .from("cms_capability_previews")
        .select("*")
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: true });

      if (error) {
        console.error("[cms-previews] Failed to fetch previews:", error.message);
        res.status(500).json({ ok: false, error: "Failed to load capability previews." });
        return;
      }
      res.status(200).json({ ok: true, previews: data ?? [] });
      return;
    }

    const publicClient = createClient(supabaseUrl, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data, error } = await publicClient
      .from("cms_capability_previews")
      .select("*")
      .eq("published", true)
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: true });

    if (error) {
      console.error("[cms-previews] Failed to create preview:", error.message);
      res.status(500).json({ ok: false, error: "Failed to save capability preview." });
      return;
    }

    res.status(200).json({ ok: true, previews: data ?? [] });
    return;
  }

  if (method !== "PUT") {
    res.status(405).json({ ok: false, error: "Method not allowed." });
    return;
  }

  const token = getBearerToken(req);
  const authCheck = await verifyAdmin(supabaseUrl, anonKey, token);
  if (!authCheck.ok) {
    res.status(authCheck.status).json({ ok: false, error: authCheck.error });
    return;
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey || anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: serviceRoleKey ? undefined : { headers: { Authorization: `Bearer ${token}` } },
  });

  const parsed = UpdatePreviewSchema.safeParse(parseBody(req.body));
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || "Invalid capability preview payload.",
    });
    return;
  }

  const { tab_key, image_url, storage_path, alt_text, published, remove_storage_path } =
    parsed.data;

  const updatePayload: Record<string, unknown> = {
    image_url,
    storage_path,
  };
  if (typeof alt_text === "string") updatePayload.alt_text = alt_text;
  if (typeof published === "boolean") updatePayload.published = published;

  const { data, error } = await adminClient
    .from("cms_capability_previews")
    .update(updatePayload)
    .eq("tab_key", tab_key)
    .select("*")
    .single();

  if (error) {
    console.error("[cms-previews] Failed to update preview:", error.message);
    res.status(500).json({ ok: false, error: "Failed to update capability preview." });
    return;
  }

  if (remove_storage_path && remove_storage_path !== storage_path) {
    const { error: removeErr } = await adminClient.storage
      .from("capability-previews")
      .remove([remove_storage_path]);
    if (removeErr) {
      console.error("[cms-previews] Failed to clean up previous storage file:", removeErr.message);
      res.status(200).json({
        ok: true,
        preview: data,
        warning: "Saved preview, but failed to clean up the previous storage file.",
      });
      return;
    }
  }

  res.status(200).json({ ok: true, preview: data });
}
