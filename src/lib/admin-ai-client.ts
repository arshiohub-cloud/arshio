import { supabase } from "@/integrations/supabase/client";

async function getAccessToken(): Promise<string> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) {
    throw new Error("Admin session required. Please log in again.");
  }
  return token;
}

async function postAdminAi<T>(payload: Record<string, unknown>): Promise<T> {
  const token = await getAccessToken();
  const res = await fetch("/api/admin-ai", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const contentType = res.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    throw new Error("Admin AI API endpoint is unavailable in this environment.");
  }

  const json = (await res.json()) as { ok?: boolean; error?: string } & T;
  if (!res.ok || json.ok === false) {
    throw new Error(json.error || `AI request failed (${res.status}).`);
  }
  return json;
}

export async function writeEmail(input: {
  goal: string;
  recipient?: string;
}): Promise<{ body: string }> {
  const res = await postAdminAi<{ body?: string }>({
    action: "write-email",
    goal: input.goal,
    recipient: input.recipient,
  });
  return { body: res.body ?? "" };
}

export async function suggestSubjects(input: {
  context: string;
}): Promise<{ subjects: string[] }> {
  const res = await postAdminAi<{ subjects?: string[] }>({
    action: "suggest-subjects",
    context: input.context,
  });
  return { subjects: Array.isArray(res.subjects) ? res.subjects : [] };
}
