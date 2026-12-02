import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import type { BusinessProductItem } from "./cms-store";

export type CmsProductRecord = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  product_category: string;
  positioning: string;
  full_description: string;
  features: string[];
  feature_categories: { category: string; items: string[] }[];
  problems: { title: string; desc: string }[];
  workflow_steps: { step: string; title: string; desc: string }[];
  target_audience: string[];
  benefits: string[];
  faqs: { q: string; a: string }[];
  demo_url: string | null;
  live_url: string | null;
  published: boolean;
  display_order: number;
  created_at?: string;
  updated_at?: string;
};

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const LOCAL_SETTINGS_KEY = "arshio_site_cms_settings_v4";

export function isValidExternalUrl(value: string | null | undefined): boolean {
  const trimmed = (value || "").trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function validateProductRecord(product: CmsProductRecord): string | null {
  if (!product.name.trim()) return "Product name is required.";
  if (!SLUG_REGEX.test(product.slug.trim())) {
    return "Slug must use lowercase letters, numbers, and hyphens only.";
  }
  if (!isValidExternalUrl(product.demo_url)) {
    return "Demo URL must start with http:// or https://.";
  }
  if (!isValidExternalUrl(product.live_url)) {
    return "Live URL must start with http:// or https://.";
  }
  return null;
}

function asStringArray(val: unknown): string[] {
  return Array.isArray(val) ? val.filter((x): x is string => typeof x === "string") : [];
}

function asFeatureCategories(val: unknown): { category: string; items: string[] }[] {
  if (!Array.isArray(val)) return [];
  return val
    .filter((x): x is { category?: unknown; items?: unknown } => Boolean(x && typeof x === "object"))
    .map((x) => ({
      category: typeof x.category === "string" ? x.category : "",
      items: asStringArray(x.items),
    }));
}

function asProblems(val: unknown): { title: string; desc: string }[] {
  if (!Array.isArray(val)) return [];
  return val
    .filter((x): x is { title?: unknown; desc?: unknown } => Boolean(x && typeof x === "object"))
    .map((x) => ({
      title: typeof x.title === "string" ? x.title : "",
      desc: typeof x.desc === "string" ? x.desc : "",
    }));
}

function asWorkflowSteps(val: unknown): { step: string; title: string; desc: string }[] {
  if (!Array.isArray(val)) return [];
  return val
    .filter((x): x is { step?: unknown; title?: unknown; desc?: unknown } => Boolean(x && typeof x === "object"))
    .map((x) => ({
      step: typeof x.step === "string" ? x.step : "",
      title: typeof x.title === "string" ? x.title : "",
      desc: typeof x.desc === "string" ? x.desc : "",
    }));
}

function asFaqs(val: unknown): { q: string; a: string }[] {
  if (!Array.isArray(val)) return [];
  return val
    .filter((x): x is { q?: unknown; a?: unknown } => Boolean(x && typeof x === "object"))
    .map((x) => ({
      q: typeof x.q === "string" ? x.q : "",
      a: typeof x.a === "string" ? x.a : "",
    }));
}

function mapRow(row: Record<string, unknown>): CmsProductRecord {
  return {
    id: String(row.id || ""),
    slug: String(row.slug || ""),
    name: String(row.name || ""),
    tagline: String(row.tagline || ""),
    description: String(row.description || ""),
    product_category: String(row.product_category || ""),
    positioning: String(row.positioning || ""),
    full_description: String(row.full_description || ""),
    features: asStringArray(row.features),
    feature_categories: asFeatureCategories(row.feature_categories),
    problems: asProblems(row.problems),
    workflow_steps: asWorkflowSteps(row.workflow_steps),
    target_audience: asStringArray(row.target_audience),
    benefits: asStringArray(row.benefits),
    faqs: asFaqs(row.faqs),
    demo_url: typeof row.demo_url === "string" && row.demo_url.trim() ? row.demo_url.trim() : null,
    live_url: typeof row.live_url === "string" && row.live_url.trim() ? row.live_url.trim() : null,
    published: Boolean(row.published),
    display_order: typeof row.display_order === "number" ? row.display_order : 0,
    created_at: typeof row.created_at === "string" ? row.created_at : undefined,
    updated_at: typeof row.updated_at === "string" ? row.updated_at : undefined,
  };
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

let publishedCache: { data: CmsProductRecord[]; timestamp: number } | null = null;
let publishedInFlight: Promise<CmsProductRecord[]> | null = null;
const PUBLISHED_CACHE_TTL_MS = 30_000;

export function invalidatePublishedProductsCache(): void {
  publishedCache = null;
  publishedInFlight = null;
}

export async function fetchPublishedProducts(forceRefresh = false): Promise<CmsProductRecord[]> {
  if (
    !forceRefresh &&
    publishedCache &&
    Date.now() - publishedCache.timestamp < PUBLISHED_CACHE_TTL_MS
  ) {
    return publishedCache.data;
  }

  if (!forceRefresh && publishedInFlight) {
    return publishedInFlight;
  }

  publishedInFlight = (async () => {
    try {
      const apiRes = await tryApiFetch<{ products?: Record<string, unknown>[] }>("/api/cms-products");
      if (apiRes.available) {
        if (apiRes.error) throw new Error(apiRes.error);
        const mapped = (apiRes.data?.products ?? []).map(mapRow);
        publishedCache = { data: mapped, timestamp: Date.now() };
        return mapped;
      }

      const { data, error } = await supabase
        .from("cms_products")
        .select("*")
        .eq("published", true)
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: true });

      if (error) {
        throw new Error(error.message || "Unable to load published products from Supabase.");
      }

      const mapped = (data ?? []).map((row) => mapRow(row as unknown as Record<string, unknown>));
      publishedCache = { data: mapped, timestamp: Date.now() };
      return mapped;
    } finally {
      publishedInFlight = null;
    }
  })();

  return publishedInFlight;
}

export async function fetchPublishedProductBySlug(slug: string): Promise<CmsProductRecord | null> {
  const products = await fetchPublishedProducts();
  return products.find((p) => p.slug === slug) ?? null;
}

async function getAccessToken(): Promise<string> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) {
    throw new Error("Admin session required. Please log in again.");
  }
  return token;
}

export async function fetchAdminProducts(): Promise<CmsProductRecord[]> {
  const token = await getAccessToken();
  const apiRes = await tryApiFetch<{ products?: Record<string, unknown>[] }>(
    "/api/cms-products?scope=admin",
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  if (apiRes.available) {
    if (apiRes.error) throw new Error(apiRes.error);
    return (apiRes.data?.products ?? []).map(mapRow);
  }

  const { data, error } = await supabase
    .from("cms_products")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(error.message || "Unable to load products from Supabase.");
  }

  return (data ?? []).map((row) => mapRow(row as unknown as Record<string, unknown>));
}

function toDbPayload(product: CmsProductRecord) {
  return {
    slug: product.slug.trim(),
    name: product.name.trim(),
    tagline: product.tagline.trim(),
    description: product.description.trim(),
    product_category: product.product_category.trim(),
    positioning: product.positioning.trim(),
    full_description: product.full_description.trim(),
    features: product.features as unknown as Json,
    feature_categories: product.feature_categories as unknown as Json,
    problems: product.problems as unknown as Json,
    workflow_steps: product.workflow_steps as unknown as Json,
    target_audience: product.target_audience as unknown as Json,
    benefits: product.benefits as unknown as Json,
    faqs: product.faqs as unknown as Json,
    demo_url: product.demo_url?.trim() ? product.demo_url.trim() : null,
    live_url: product.live_url?.trim() ? product.live_url.trim() : null,
    published: product.published,
    display_order: product.display_order,
  };
}

export async function saveAdminProduct(product: CmsProductRecord): Promise<CmsProductRecord> {
  const validationError = validateProductRecord(product);
  if (validationError) throw new Error(validationError);

  const token = await getAccessToken();
  const payload = toDbPayload(product);

  const apiRes = await tryApiFetch<{ product?: Record<string, unknown> }>("/api/cms-products", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ id: product.id, ...payload }),
  });

  if (apiRes.available) {
    if (apiRes.error) throw new Error(apiRes.error);
    if (!apiRes.data?.product) throw new Error("Server did not return updated product.");
    invalidatePublishedProductsCache();
    return mapRow(apiRes.data.product);
  }

  const { data, error } = await supabase
    .from("cms_products")
    .update(payload)
    .eq("id", product.id)
    .select("*")
    .single();

  if (error) {
    if (error.code === "23505") {
      throw new Error("A product with this slug already exists.");
    }
    throw new Error(error.message || "Failed to save product to Supabase.");
  }

  invalidatePublishedProductsCache();
  return mapRow(data as unknown as Record<string, unknown>);
}

export async function createAdminProduct(
  product: Omit<CmsProductRecord, "id">
): Promise<CmsProductRecord> {
  const candidate: CmsProductRecord = { ...product, id: "" };
  const validationError = validateProductRecord(candidate);
  if (validationError) throw new Error(validationError);

  const token = await getAccessToken();
  const payload = toDbPayload(candidate);

  const apiRes = await tryApiFetch<{ product?: Record<string, unknown> }>("/api/cms-products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (apiRes.available) {
    if (apiRes.error) throw new Error(apiRes.error);
    if (!apiRes.data?.product) throw new Error("Server did not return created product.");
    invalidatePublishedProductsCache();
    return mapRow(apiRes.data.product);
  }

  const { data, error } = await supabase
    .from("cms_products")
    .insert(payload)
    .select("*")
    .single();

  if (error) {
    if (error.code === "23505") {
      throw new Error("A product with this slug already exists.");
    }
    throw new Error(error.message || "Failed to create product in Supabase.");
  }

  invalidatePublishedProductsCache();
  return mapRow(data as unknown as Record<string, unknown>);
}

export async function deleteAdminProduct(id: string): Promise<void> {
  const token = await getAccessToken();

  const apiRes = await tryApiFetch("/api/cms-products", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ id }),
  });

  if (apiRes.available) {
    if (apiRes.error) throw new Error(apiRes.error);
    invalidatePublishedProductsCache();
    return;
  }

  const { error } = await supabase.from("cms_products").delete().eq("id", id);
  if (error) {
    throw new Error(error.message || "Failed to delete product from Supabase.");
  }
  invalidatePublishedProductsCache();
}

export type LocalProductDiff = {
  slug: string;
  name: string;
  changedFields: string[];
  localProduct: BusinessProductItem;
  remoteId?: string;
};

/**
 * Inspects legacy localStorage (`arshio_site_cms_settings_v4`) for any locally edited product data
 * that differs from Supabase records, without overwriting Supabase or deleting local data.
 */
export function inspectLocalProductDiffs(remoteProducts: CmsProductRecord[]): LocalProductDiff[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LOCAL_SETTINGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { businessProducts?: BusinessProductItem[] };
    if (!Array.isArray(parsed.businessProducts)) return [];

    const diffs: LocalProductDiff[] = [];
    for (const lp of parsed.businessProducts) {
      const remote = remoteProducts.find((r) => r.slug === lp.id);
      if (!remote) continue;

      const changedFields: string[] = [];
      if ((lp.demo_url || "").trim() !== (remote.demo_url || "").trim()) changedFields.push("demo_url");
      if ((lp.live_url || "").trim() !== (remote.live_url || "").trim()) changedFields.push("live_url");
      if ((lp.description || "").trim() !== (remote.description || "").trim()) changedFields.push("description");
      if ((lp.fullDescription || "").trim() !== (remote.full_description || "").trim()) {
        changedFields.push("full_description");
      }
      if (Boolean(lp.published ?? true) !== remote.published) changedFields.push("published");
      if ((lp.displayOrder ?? 0) !== remote.display_order) changedFields.push("display_order");

      if (changedFields.length > 0) {
        diffs.push({
          slug: lp.id,
          name: lp.name,
          changedFields,
          localProduct: lp,
          remoteId: remote.id,
        });
      }
    }
    return diffs;
  } catch {
    return [];
  }
}

export function clearLocalProductCache(): void {
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(LOCAL_SETTINGS_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    delete parsed.businessProducts;
    localStorage.setItem(LOCAL_SETTINGS_KEY, JSON.stringify(parsed));
  } catch {
    /* ignore storage cleanup error */
  }
}

export function usePublishedProducts() {
  const [products, setProducts] = useState<CmsProductRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    setError(null);
    try {
      const rows = await fetchPublishedProducts(forceRefresh);
      setProducts(rows);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load business software products.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load(false);
  }, [load]);

  return { products, loading, error, reload: () => load(true) };
}

export function usePublishedProduct(slug: string) {
  const [product, setProduct] = useState<CmsProductRecord | null>(null);
  const [otherProducts, setOtherProducts] = useState<CmsProductRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    setError(null);
    try {
      const rows = await fetchPublishedProducts(forceRefresh);
      const match = rows.find((p) => p.slug === slug) ?? null;
      setProduct(match);
      setOtherProducts(rows.filter((p) => p.slug !== slug));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load product details.");
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    void load(false);
  }, [load]);

  return { product, otherProducts, loading, error, reload: () => load(true) };
}
