import { createClient } from "@supabase/supabase-js";
import { generateText } from "ai";
import { z } from "zod";
import { createLovableAiGatewayProvider } from "../src/lib/ai-gateway.server";

type ServerlessRequest = {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
};

type ServerlessResponse = {
  status: (code: number) => ServerlessResponse;
  json: (payload: unknown) => void;
};

const AdminAiRequestSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("write-email"),
    goal: z.string().trim().min(1, "Goal is required.").max(500),
    recipient: z.string().trim().max(200).optional(),
  }),
  z.object({
    action: z.literal("suggest-subjects"),
    context: z.string().trim().min(1, "Context is required.").max(1000),
  }),
]);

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
  if ((req.method || "").toUpperCase() !== "POST") {
    res.status(405).json({ ok: false, error: "Method not allowed." });
    return;
  }

  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const anonKey =
    process.env.SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !anonKey) {
    res.status(503).json({ ok: false, error: "Authentication service is not configured." });
    return;
  }

  const authCheck = await verifyAdmin(supabaseUrl, anonKey, getBearerToken(req));
  if (!authCheck.ok) {
    res.status(authCheck.status).json({ ok: false, error: authCheck.error });
    return;
  }

  const gatewayKey = process.env.LOVABLE_API_KEY;
  if (!gatewayKey) {
    res.status(503).json({ ok: false, error: "AI writing service is not configured." });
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

  const parsed = AdminAiRequestSchema.safeParse(rawBody);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || "Invalid AI request payload.",
    });
    return;
  }

  try {
    const gateway = createLovableAiGatewayProvider(gatewayKey);

    if (parsed.data.action === "write-email") {
      const { goal, recipient } = parsed.data;
      const { text } = await generateText({
        model: gateway("google/gemini-3-flash-preview"),
        prompt: `Write a professional, concise email for Arshio Digital Agency based on this goal: "${goal}"${recipient ? ` Recipient context: ${recipient}.` : ""}
Constraints: under 150 words, single clear CTA, no buzzwords, warm but direct tone. Sign off as The Arshio Team.

Return only the email body (no subject line, no preamble).`,
      });
      res.status(200).json({ ok: true, body: text.trim() });
      return;
    }

    const { text } = await generateText({
      model: gateway("google/gemini-3-flash-preview"),
      prompt: `Suggest 4 short email subject lines (each under 60 chars) for this email context: "${parsed.data.context}". Return one per line, no numbering, no quotes, no preamble.`,
    });
    const subjects = text
      .split("\n")
      .map((l) => l.replace(/^["'\d.\-)\s]+/, "").trim())
      .filter((l) => l.length > 3 && l.length < 90)
      .slice(0, 4);

    res.status(200).json({ ok: true, subjects });
  } catch (err) {
    console.error("[admin-ai] Generation failed:", err instanceof Error ? err.name : "UnknownError");
    res.status(502).json({ ok: false, error: "Unable to generate AI content right now." });
  }
}
