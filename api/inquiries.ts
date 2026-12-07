import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

function sanitizeText(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .trim();
}

const InquirySchema = z.object({
  name: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(1, "Name is required.").max(200, "Name is too long.")),
  email: z
    .string()
    .transform((v) => sanitizeText(v).toLowerCase())
    .pipe(z.string().email("Please enter a valid email address.").max(320)),
  phone: z
    .string()
    .nullable()
    .optional()
    .transform((v) => (v ? sanitizeText(v).slice(0, 40) : null)),
  company: z
    .string()
    .nullable()
    .optional()
    .transform((v) => (v ? sanitizeText(v).slice(0, 200) : null)),
  subject: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(1, "Subject is required.").max(200, "Subject is too long.")),
  message: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(1, "Message is required.").max(5000, "Message is too long.")),
});

type ServerlessRequest = {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
};

type ServerlessResponse = {
  status: (code: number) => ServerlessResponse;
  json: (payload: unknown) => void;
};

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipBuckets = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: ServerlessRequest): string {
  const fwd = req.headers?.["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.length > 0) {
    return fwd.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = ipBuckets.get(ip);
  if (!bucket || now >= bucket.resetAt) {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  bucket.count += 1;
  return bucket.count > RATE_LIMIT_MAX_REQUESTS;
}

/**
 * Server-side inquiry endpoint (`POST /api/inquiries`).
 * Validates & sanitizes form fields, applies basic rate limiting & idempotency,
 * and persists directly to Supabase `public.inquiries`.
 * Never exposes service-role keys to the browser.
 */
export default async function handler(
  req: ServerlessRequest,
  res: ServerlessResponse
) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "Method not allowed." });
    return;
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    res.status(429).json({
      ok: false,
      error: "Too many inquiry requests. Please wait a minute before trying again.",
    });
    return;
  }

  let rawBody: Record<string, unknown> = {};
  if (typeof req.body === "string") {
    try {
      rawBody = JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      res.status(400).json({ ok: false, error: "Invalid JSON payload." });
      return;
    }
  } else if (req.body && typeof req.body === "object") {
    rawBody = req.body as Record<string, unknown>;
  }

  // Honeypot trap for bots
  if (typeof rawBody.website === "string" && rawBody.website.trim().length > 0) {
    res.status(200).json({ ok: true, id: null });
    return;
  }

  const parsed = InquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || "Invalid inquiry data.";
    res.status(400).json({ ok: false, error: firstIssue });
    return;
  }

  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    res.status(503).json({
      ok: false,
      error: "Inquiry database is not configured yet. Please contact us via phone or email.",
    });
    return;
  }

  const headerKey = req.headers?.["idempotency-key"];
  const idempotencyKey =
    typeof headerKey === "string" && headerKey.trim()
      ? headerKey.trim().slice(0, 128)
      : typeof rawBody.idempotencyKey === "string" && rawBody.idempotencyKey.trim()
        ? rawBody.idempotencyKey.trim().slice(0, 128)
        : null;

  try {
    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data, error } = await supabase
      .from("inquiries")
      .insert({
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone ?? null,
        company: parsed.data.company ?? null,
        subject: parsed.data.subject,
        message: parsed.data.message,
        status: "new",
        idempotency_key: idempotencyKey,
      })
      .select("id")
      .single();

    if (error) {
      // Unique violation on idempotency_key -> return existing record cleanly without duplicating
      if (error.code === "23505" && idempotencyKey) {
        const { data: existing } = await supabase
          .from("inquiries")
          .select("id")
          .eq("idempotency_key", idempotencyKey)
          .maybeSingle();

        if (existing?.id) {
          res.status(200).json({ ok: true, id: existing.id, deduplicated: true });
          return;
        }
      }

      res.status(502).json({
        ok: false,
        error: "Unable to save your inquiry right now. Please try again.",
      });
      return;
    }

    res.status(201).json({
      ok: true,
      id: data?.id ?? null,
    });
  } catch {
    res.status(502).json({
      ok: false,
      error: "Inquiry service is temporarily unavailable. Please try again.",
    });
  }
}
