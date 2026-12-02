import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type CapabilityTabKey =
  | "whatsapp-messenger-ai"
  | "lead-appointment-ai"
  | "workflow-automation"
  | "business-software-suite";

export type CmsCapabilityPreviewRecord = {
  id: string;
  tab_key: CapabilityTabKey;
  label: string;
  image_url: string | null;
  storage_path: string | null;
  alt_text: string;
  published: boolean;
  display_order: number;
  created_at?: string;
  updated_at?: string;
};

export const CAPABILITY_PREVIEW_BUCKET = "capability-previews";
export const MAX_PREVIEW_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_PREVIEW_MIME_TYPES = [
  "image/webp",
  "image/avif",
  "image/png",
  "image/jpeg",
] as const;

const MIME_EXTENSION_MAP: Record<string, string> = {
  "image/webp": "webp",
  "image/avif": "avif",
  "image/png": "png",
  "image/jpeg": "jpg",
};

function mapRow(row: Record<string, unknown>): CmsCapabilityPreviewRecord {
  return {
    id: String(row.id || ""),
    tab_key: String(row.tab_key || "whatsapp-messenger-ai") as CapabilityTabKey,
    label: String(row.label || ""),
    image_url: typeof row.image_url === "string" && row.image_url.trim() ? row.image_url.trim() : null,
    storage_path:
      typeof row.storage_path === "string" && row.storage_path.trim()
        ? row.storage_path.trim()
        : null,
    alt_text: typeof row.alt_text === "string" ? row.alt_text : "",
    published: Boolean(row.published),
    display_order: typeof row.display_order === "number" ? row.display_order : 0,
    created_at: typeof row.created_at === "string" ? row.created_at : undefined,
    updated_at: typeof row.updated_at === "string" ? row.updated_at : undefined,
  };
}

export function validatePreviewImageFile(file: File): string | null {
  if (
    !ALLOWED_PREVIEW_MIME_TYPES.includes(
      file.type as (typeof ALLOWED_PREVIEW_MIME_TYPES)[number]
    )
  ) {
    return "Unsupported file type. Please upload a WebP, AVIF, PNG, or JPEG image.";
  }
  if (file.size <= 0) {
    return "Selected file is empty.";
  }
  if (file.size > MAX_PREVIEW_IMAGE_BYTES) {
    return "Image is too large. Maximum allowed size is 5 MB.";
  }
  return null;
}

async function tryApiFetch<T>(
  url: string,
  init?: RequestInit
): Promise<{ available: boolean; status: number; data?: T; error?: string }> {
  try {
    const res = await fetch(url, init);
    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return { available: false, status: res.status };
    }
    const json = (await res.json()) as { ok?: boolean; error?: string } & T;
    if (!res.ok || json.ok === false) {
      return {
        available: true,
        status: res.status,
        error: json.error || `Request failed (${res.status}).`,
      };
    }
    return { available: true, status: res.status, data: json };
  } catch {
    return { available: false, status: 0 };
  }
}

let publishedPreviewCache: { data: CmsCapabilityPreviewRecord[]; timestamp: number } | null = null;
let publishedPreviewInFlight: Promise<CmsCapabilityPreviewRecord[]> | null = null;
const PREVIEW_CACHE_TTL_MS = 30_000;

export function invalidateCapabilityPreviewsCache(): void {
  publishedPreviewCache = null;
  publishedPreviewInFlight = null;
}

export async function fetchPublishedCapabilityPreviews(
  forceRefresh = false
): Promise<CmsCapabilityPreviewRecord[]> {
  if (
    !forceRefresh &&
    publishedPreviewCache &&
    Date.now() - publishedPreviewCache.timestamp < PREVIEW_CACHE_TTL_MS
  ) {
    return publishedPreviewCache.data;
  }

  if (!forceRefresh && publishedPreviewInFlight) {
    return publishedPreviewInFlight;
  }

  publishedPreviewInFlight = (async () => {
    try {
      const apiRes = await tryApiFetch<{ previews?: Record<string, unknown>[] }>(
        "/api/cms-previews"
      );
      if (apiRes.available) {
        if (apiRes.error) throw new Error(apiRes.error);
        const mapped = (apiRes.data?.previews ?? []).map(mapRow);
        publishedPreviewCache = { data: mapped, timestamp: Date.now() };
        return mapped;
      }

      const { data, error } = await supabase
        .from("cms_capability_previews")
        .select("*")
        .eq("published", true)
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: true });

      if (error) {
        throw new Error(error.message || "Unable to load capability previews.");
      }

      const mapped = (data ?? []).map((row) => mapRow(row as unknown as Record<string, unknown>));
      publishedPreviewCache = { data: mapped, timestamp: Date.now() };
      return mapped;
    } finally {
      publishedPreviewInFlight = null;
    }
  })();

  return publishedPreviewInFlight;
}

async function getAccessToken(): Promise<string> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) {
    throw new Error("Admin session required. Please log in again.");
  }
  return token;
}

export async function fetchAdminCapabilityPreviews(): Promise<CmsCapabilityPreviewRecord[]> {
  const token = await getAccessToken();
  const apiRes = await tryApiFetch<{ previews?: Record<string, unknown>[] }>(
    "/api/cms-previews?scope=admin",
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  if (apiRes.available) {
    if (apiRes.error) throw new Error(apiRes.error);
    return (apiRes.data?.previews ?? []).map(mapRow);
  }

  const { data, error } = await supabase
    .from("cms_capability_previews")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(error.message || "Unable to load capability previews from Supabase.");
  }

  return (data ?? []).map((row) => mapRow(row as unknown as Record<string, unknown>));
}

async function persistPreviewRecord(params: {
  tab_key: CapabilityTabKey;
  image_url: string | null;
  storage_path: string | null;
  alt_text?: string;
  published?: boolean;
  remove_storage_path?: string | null;
}): Promise<CmsCapabilityPreviewRecord> {
  const token = await getAccessToken();

  const apiRes = await tryApiFetch<{ preview?: Record<string, unknown> }>("/api/cms-previews", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(params),
  });

  if (apiRes.available) {
    if (apiRes.error) throw new Error(apiRes.error);
    if (!apiRes.data?.preview) {
      throw new Error("Server did not return updated preview record.");
    }
    invalidateCapabilityPreviewsCache();
    return mapRow(apiRes.data.preview);
  }

  const updateFields: {
    image_url: string | null;
    storage_path: string | null;
    alt_text?: string;
    published?: boolean;
  } = {
    image_url: params.image_url,
    storage_path: params.storage_path,
  };
  if (typeof params.alt_text === "string") updateFields.alt_text = params.alt_text;
  if (typeof params.published === "boolean") updateFields.published = params.published;

  const { data, error } = await supabase
    .from("cms_capability_previews")
    .update(updateFields)
    .eq("tab_key", params.tab_key)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message || "Failed to save capability preview in Supabase.");
  }

  if (params.remove_storage_path && params.remove_storage_path !== params.storage_path) {
    await supabase.storage
      .from(CAPABILITY_PREVIEW_BUCKET)
      .remove([params.remove_storage_path]);
  }

  invalidateCapabilityPreviewsCache();
  return mapRow(data as unknown as Record<string, unknown>);
}

export async function uploadCapabilityPreviewImage(params: {
  tabKey: CapabilityTabKey;
  file: File;
  altText?: string;
  previousStoragePath?: string | null;
}): Promise<CmsCapabilityPreviewRecord> {
  const validationError = validatePreviewImageFile(params.file);
  if (validationError) {
    throw new Error(validationError);
  }

  const ext = MIME_EXTENSION_MAP[params.file.type] || "webp";
  const storagePath = `previews/${params.tabKey}/${Date.now()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(CAPABILITY_PREVIEW_BUCKET)
    .upload(storagePath, params.file, {
      contentType: params.file.type,
      cacheControl: "3600",
      upsert: false,
    });

  if (uploadError) {
    throw new Error(uploadError.message || "Failed to upload image to Supabase Storage.");
  }

  const { data: urlData } = supabase.storage
    .from(CAPABILITY_PREVIEW_BUCKET)
    .getPublicUrl(storagePath);

  const publicUrl = urlData?.publicUrl;
  if (!publicUrl) {
    await supabase.storage.from(CAPABILITY_PREVIEW_BUCKET).remove([storagePath]);
    throw new Error("Could not resolve public URL for uploaded image.");
  }

  try {
    return await persistPreviewRecord({
      tab_key: params.tabKey,
      image_url: publicUrl,
      storage_path: storagePath,
      alt_text: params.altText,
      published: true,
      remove_storage_path: params.previousStoragePath || null,
    });
  } catch (err) {
    // Roll back newly uploaded object so storage never drifts from DB on failure
    await supabase.storage.from(CAPABILITY_PREVIEW_BUCKET).remove([storagePath]);
    throw err;
  }
}

export async function saveCapabilityPreviewMeta(params: {
  tabKey: CapabilityTabKey;
  imageUrl: string | null;
  storagePath: string | null;
  altText: string;
  published: boolean;
}): Promise<CmsCapabilityPreviewRecord> {
  return persistPreviewRecord({
    tab_key: params.tabKey,
    image_url: params.imageUrl,
    storage_path: params.storagePath,
    alt_text: params.altText,
    published: params.published,
  });
}

export async function removeCapabilityPreviewImage(params: {
  tabKey: CapabilityTabKey;
  previousStoragePath?: string | null;
  altText?: string;
}): Promise<CmsCapabilityPreviewRecord> {
  return persistPreviewRecord({
    tab_key: params.tabKey,
    image_url: null,
    storage_path: null,
    alt_text: params.altText,
    remove_storage_path: params.previousStoragePath || null,
  });
}

export function useCapabilityPreviews() {
  const [previews, setPreviews] = useState<CmsCapabilityPreviewRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    setError(null);
    try {
      const rows = await fetchPublishedCapabilityPreviews(forceRefresh);
      setPreviews(rows);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load capability previews.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load(false);
  }, [load]);

  return { previews, loading, error, reload: () => load(true) };
}
