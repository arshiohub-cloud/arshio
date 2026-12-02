import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type BrandAssetKey = "brand_logo" | "favicon";

export type CmsBrandAssetRecord = {
  id: string;
  asset_key: BrandAssetKey;
  label: string;
  image_url: string | null;
  storage_path: string | null;
  created_at?: string;
  updated_at?: string;
};

export const BRAND_ASSETS_BUCKET = "brand-assets";
export const MAX_BRAND_ASSET_BYTES = 2 * 1024 * 1024; // 2 MB
export const ALLOWED_BRAND_MIME_TYPES = [
  "image/webp",
  "image/png",
  "image/jpeg",
  "image/svg+xml",
  "image/x-icon",
  "image/vnd.microsoft.icon",
] as const;

const MIME_EXT_MAP: Record<string, string> = {
  "image/webp": "webp",
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/svg+xml": "svg",
  "image/x-icon": "ico",
  "image/vnd.microsoft.icon": "ico",
};

export const DEFAULT_LOGO_URL = "/arshio-logo.png?v=2";
export const DEFAULT_FAVICON_URL = "/favicon-32x32.png?v=3";

function mapRow(row: Record<string, unknown>): CmsBrandAssetRecord {
  return {
    id: String(row.id || ""),
    asset_key: String(row.asset_key || "brand_logo") as BrandAssetKey,
    label: String(row.label || ""),
    image_url:
      typeof row.image_url === "string" && row.image_url.trim() ? row.image_url.trim() : null,
    storage_path:
      typeof row.storage_path === "string" && row.storage_path.trim()
        ? row.storage_path.trim()
        : null,
    created_at: typeof row.created_at === "string" ? row.created_at : undefined,
    updated_at: typeof row.updated_at === "string" ? row.updated_at : undefined,
  };
}

export function validateBrandAssetFile(file: File): string | null {
  if (
    !ALLOWED_BRAND_MIME_TYPES.includes(file.type as (typeof ALLOWED_BRAND_MIME_TYPES)[number])
  ) {
    return "Unsupported file type. Please upload PNG, WebP, JPEG, SVG, or ICO.";
  }
  if (file.size <= 0) {
    return "Selected file is empty.";
  }
  if (file.size > MAX_BRAND_ASSET_BYTES) {
    return "File is too large. Maximum allowed size is 2 MB.";
  }
  return null;
}

let brandCache: { data: CmsBrandAssetRecord[]; timestamp: number } | null = null;
let brandInFlight: Promise<CmsBrandAssetRecord[]> | null = null;
const BRAND_CACHE_TTL_MS = 30_000;
const listeners = new Set<(rows: CmsBrandAssetRecord[]) => void>();

export function invalidateBrandAssetsCache(): void {
  brandCache = null;
  brandInFlight = null;
}

export async function fetchBrandAssets(forceRefresh = false): Promise<CmsBrandAssetRecord[]> {
  if (!forceRefresh && brandCache && Date.now() - brandCache.timestamp < BRAND_CACHE_TTL_MS) {
    return brandCache.data;
  }
  if (!forceRefresh && brandInFlight) {
    return brandInFlight;
  }

  brandInFlight = (async () => {
    try {
      const { data, error } = await supabase
        .from("cms_brand_assets")
        .select("*")
        .order("asset_key", { ascending: true });

      if (error) {
        throw new Error(error.message || "Unable to load brand assets from Supabase.");
      }

      const mapped = (data ?? []).map((r) => mapRow(r as unknown as Record<string, unknown>));
      brandCache = { data: mapped, timestamp: Date.now() };
      return mapped;
    } finally {
      brandInFlight = null;
    }
  })();

  return brandInFlight;
}

export async function uploadBrandAssetImage(params: {
  assetKey: BrandAssetKey;
  file: File;
  previousStoragePath?: string | null;
}): Promise<CmsBrandAssetRecord> {
  const validationError = validateBrandAssetFile(params.file);
  if (validationError) {
    throw new Error(validationError);
  }

  const ext = MIME_EXT_MAP[params.file.type] || "png";
  const storagePath = `branding/${params.assetKey}/${Date.now()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(BRAND_ASSETS_BUCKET)
    .upload(storagePath, params.file, {
      contentType: params.file.type,
      cacheControl: "3600",
      upsert: false,
    });

  if (uploadError) {
    throw new Error(uploadError.message || "Failed to upload brand asset to Supabase Storage.");
  }

  const { data: urlData } = supabase.storage.from(BRAND_ASSETS_BUCKET).getPublicUrl(storagePath);
  const publicUrl = urlData?.publicUrl;
  if (!publicUrl) {
    await supabase.storage.from(BRAND_ASSETS_BUCKET).remove([storagePath]);
    throw new Error("Could not resolve public URL for uploaded brand asset.");
  }

  const { data, error: dbError } = await supabase
    .from("cms_brand_assets")
    .update({ image_url: publicUrl, storage_path: storagePath })
    .eq("asset_key", params.assetKey)
    .select("*")
    .single();

  if (dbError) {
    await supabase.storage.from(BRAND_ASSETS_BUCKET).remove([storagePath]);
    throw new Error(dbError.message || "Failed to save brand asset in Supabase.");
  }

  if (params.previousStoragePath && params.previousStoragePath !== storagePath) {
    await supabase.storage.from(BRAND_ASSETS_BUCKET).remove([params.previousStoragePath]);
  }

  invalidateBrandAssetsCache();
  const updatedRows = await fetchBrandAssets(true);
  listeners.forEach((cb) => cb(updatedRows));

  return mapRow(data as unknown as Record<string, unknown>);
}

export async function removeBrandAssetImage(params: {
  assetKey: BrandAssetKey;
  previousStoragePath?: string | null;
}): Promise<CmsBrandAssetRecord> {
  const { data, error: dbError } = await supabase
    .from("cms_brand_assets")
    .update({ image_url: null, storage_path: null })
    .eq("asset_key", params.assetKey)
    .select("*")
    .single();

  if (dbError) {
    throw new Error(dbError.message || "Failed to remove brand asset from Supabase.");
  }

  if (params.previousStoragePath) {
    await supabase.storage.from(BRAND_ASSETS_BUCKET).remove([params.previousStoragePath]);
  }

  invalidateBrandAssetsCache();
  const updatedRows = await fetchBrandAssets(true);
  listeners.forEach((cb) => cb(updatedRows));

  return mapRow(data as unknown as Record<string, unknown>);
}

export function useBrandAssets() {
  const [assets, setAssets] = useState<CmsBrandAssetRecord[]>(() => brandCache?.data ?? []);
  const [loading, setLoading] = useState<boolean>(() => !brandCache);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    setError(null);
    try {
      const rows = await fetchBrandAssets(forceRefresh);
      setAssets(rows);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load brand assets.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load(false);
    const handler = (rows: CmsBrandAssetRecord[]) => setAssets(rows);
    listeners.add(handler);
    return () => {
      listeners.delete(handler);
    };
  }, [load]);

  const logoRecord = assets.find((a) => a.asset_key === "brand_logo");
  const faviconRecord = assets.find((a) => a.asset_key === "favicon");

  return {
    assets,
    logoUrl: logoRecord?.image_url || DEFAULT_LOGO_URL,
    faviconUrl: faviconRecord?.image_url || DEFAULT_FAVICON_URL,
    hasCustomLogo: Boolean(logoRecord?.image_url),
    hasCustomFavicon: Boolean(faviconRecord?.image_url),
    loading,
    error,
    reload: () => load(true),
  };
}
