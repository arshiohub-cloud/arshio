export type InquiryRequest = {
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  subject: string;
  message: string;
  website?: string;
  idempotencyKey?: string;
};

export type InquiryResponse = {
  ok: true;
  id: string | null;
  deduplicated?: boolean;
};

/**
 * Submits a public inquiry to the server-side `/api/inquiries` endpoint.
 */
export async function submitInquiry(payload: InquiryRequest): Promise<InquiryResponse> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (payload.idempotencyKey) {
    headers["Idempotency-Key"] = payload.idempotencyKey;
  }

  const response = await fetch("/api/inquiries", {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });

  let data: { ok?: boolean; id?: string | null; deduplicated?: boolean; error?: string } | null = null;
  try {
    data = (await response.json()) as {
      ok?: boolean;
      id?: string | null;
      deduplicated?: boolean;
      error?: string;
    };
  } catch {
    /* handle non-JSON error responses */
  }

  if (!response.ok || !data?.ok) {
    throw new Error(
      data?.error ||
        "Unable to submit your inquiry right now. Please try again or contact us directly."
    );
  }

  return {
    ok: true,
    id: data.id ?? null,
    deduplicated: data.deduplicated,
  };
}
