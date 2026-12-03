import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type SocialPlatform = "linkedin" | "facebook" | "instagram" | "youtube" | "x" | "website";

export type CmsSocialLinkRecord = {
  id: string;
  platform: SocialPlatform;
  label: string;
  url: string | null;
  enabled: boolean;
  display_order: number;
  created_at?: string;
  updated_at?: string;
};

function mapRow(row: Record<string, unknown>): CmsSocialLinkRecord {
  return {
    id: String(row.id || ""),
    platform: String(row.platform || "website") as SocialPlatform,
    label: String(row.label || ""),
    url: typeof row.url === "string" && row.url.trim() ? row.url.trim() : null,
    enabled: Boolean(row.enabled),
    display_order: typeof row.display_order === "number" ? row.display_order : 0,
    created_at: typeof row.created_at === "string" ? row.created_at : undefined,
    updated_at: typeof row.updated_at === "string" ? row.updated_at : undefined,
  };
}

export function isValidSocialUrl(value: string | null | undefined): boolean {
  const trimmed = (value || "").trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

let socialCache: { data: CmsSocialLinkRecord[]; timestamp: number } | null = null;
let socialInFlight: Promise<CmsSocialLinkRecord[]> | null = null;
const SOCIAL_CACHE_TTL_MS = 30_000;
const listeners = new Set<(rows: CmsSocialLinkRecord[]) => void>();

export function invalidateSocialLinksCache(): void {
  socialCache = null;
  socialInFlight = null;
}

export async function fetchPublishedSocialLinks(
  forceRefresh = false
): Promise<CmsSocialLinkRecord[]> {
  if (!forceRefresh && socialCache && Date.now() - socialCache.timestamp < SOCIAL_CACHE_TTL_MS) {
    return socialCache.data;
  }
  if (!forceRefresh && socialInFlight) {
    return socialInFlight;
  }

  socialInFlight = (async () => {
    try {
      const { data, error } = await supabase
        .from("cms_social_links")
        .select("*")
        .eq("enabled", true)
        .not("url", "is", null)
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: true });

      if (error) {
        throw new Error(error.message || "Unable to load social links from Supabase.");
      }

      const mapped = (data ?? []).map((r) => mapRow(r as unknown as Record<string, unknown>));
      socialCache = { data: mapped, timestamp: Date.now() };
      return mapped;
    } finally {
      socialInFlight = null;
    }
  })();

  return socialInFlight;
}

export async function fetchAdminSocialLinks(): Promise<CmsSocialLinkRecord[]> {
  const { data, error } = await supabase
    .from("cms_social_links")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(error.message || "Unable to load social links from Supabase.");
  }

  return (data ?? []).map((r) => mapRow(r as unknown as Record<string, unknown>));
}

export async function saveAdminSocialLinks(
  links: CmsSocialLinkRecord[]
): Promise<CmsSocialLinkRecord[]> {
  for (const item of links) {
    const trimmed = (item.url || "").trim();
    if (!isValidSocialUrl(trimmed)) {
      throw new Error(`${item.label}: URL must start with http:// or https://.`);
    }
    if (item.enabled && !trimmed) {
      throw new Error(`${item.label}: Please enter a valid URL or disable this link.`);
    }
  }

  const updated: CmsSocialLinkRecord[] = [];
  for (const item of links) {
    const cleanUrl = (item.url || "").trim() || null;
    const { data, error } = await supabase
      .from("cms_social_links")
      .update({
        url: cleanUrl,
        enabled: item.enabled,
      })
      .eq("id", item.id)
      .select("*")
      .single();

    if (error) {
      throw new Error(error.message || `Failed to save ${item.label}.`);
    }
    updated.push(mapRow(data as unknown as Record<string, unknown>));
  }

  invalidateSocialLinksCache();
  const published = await fetchPublishedSocialLinks(true);
  listeners.forEach((cb) => cb(published));
  return updated;
}

export function usePublishedSocialLinks() {
  const [links, setLinks] = useState<CmsSocialLinkRecord[]>(() => socialCache?.data ?? []);
  const [loading, setLoading] = useState<boolean>(() => !socialCache);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    setError(null);
    try {
      const rows = await fetchPublishedSocialLinks(forceRefresh);
      setLinks(rows);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load social links.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load(false);
    const handler = (rows: CmsSocialLinkRecord[]) => setLinks(rows);
    listeners.add(handler);
    return () => {
      listeners.delete(handler);
    };
  }, [load]);

  return { links, loading, error, reload: () => load(true) };
}
