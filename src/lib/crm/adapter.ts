import { z } from "zod";

function sanitizeText(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .trim();
}

export const InquirySchema = z.object({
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
  source_page: z
    .string()
    .optional()
    .transform((v) => (v ? sanitizeText(v).slice(0, 200) : "/contact")),
  type: z
    .string()
    .optional()
    .transform((v) => (v ? sanitizeText(v).slice(0, 50) : "contact")),
});

export type SanitizedInquiry = z.infer<typeof InquirySchema>;

export type CrmSubmissionContext = {
  idempotencyKey?: string;
};

export type CrmSubmissionResult = {
  accepted: boolean;
  externalId?: string;
  provider: string;
};

export interface ExternalCrmAdapter {
  readonly providerName: string;
  submitInquiry(
    inquiry: SanitizedInquiry,
    context?: CrmSubmissionContext
  ): Promise<CrmSubmissionResult>;
}

/**
 * Provider-agnostic configurable webhook/REST adapter.
 * Connects to any external CRM endpoint configured via server-side environment variables.
 */
export class ConfigurableWebhookCrmAdapter implements ExternalCrmAdapter {
  readonly providerName: string;
  private readonly endpointUrl: string;
  private readonly apiKey?: string;
  private readonly timeoutMs: number;

  constructor(config: {
    providerName: string;
    endpointUrl: string;
    apiKey?: string;
    timeoutMs?: number;
  }) {
    this.providerName = config.providerName;
    this.endpointUrl = config.endpointUrl;
    this.apiKey = config.apiKey;
    this.timeoutMs = config.timeoutMs ?? 10_000;
  }

  async submitInquiry(
    inquiry: SanitizedInquiry,
    context?: CrmSubmissionContext
  ): Promise<CrmSubmissionResult> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (this.apiKey) {
        headers["Authorization"] = `Bearer ${this.apiKey}`;
      }
      if (context?.idempotencyKey) {
        headers["Idempotency-Key"] = context.idempotencyKey;
      }

      const response = await fetch(this.endpointUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({
          ...inquiry,
          submitted_at: new Date().toISOString(),
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`External CRM rejected request (${response.status}).`);
      }

      let externalId: string | undefined;
      try {
        const body = (await response.json()) as { id?: string; externalId?: string };
        externalId = body.externalId || body.id;
      } catch {
        /* non-JSON 2xx confirmation is valid */
      }

      return {
        accepted: true,
        externalId,
        provider: this.providerName,
      };
    } finally {
      clearTimeout(timer);
    }
  }
}

/**
 * Server-side factory reading only `process.env` (never client-exposed).
 */
export function createCrmAdapterFromEnv(): ExternalCrmAdapter | null {
  const endpointUrl = process.env.CRM_WEBHOOK_URL?.trim();
  if (!endpointUrl) {
    return null;
  }

  return new ConfigurableWebhookCrmAdapter({
    providerName: process.env.CRM_PROVIDER?.trim() || "external-crm",
    endpointUrl,
    apiKey: process.env.CRM_API_KEY?.trim() || undefined,
    timeoutMs: Number(process.env.CRM_TIMEOUT_MS) || 10_000,
  });
}
