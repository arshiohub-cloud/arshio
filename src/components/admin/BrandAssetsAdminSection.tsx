import { useCallback, useEffect, useRef, useState } from "react";
import { AdminCard } from "@/components/admin/AdminShell";
import {
  DEFAULT_FAVICON_URL,
  DEFAULT_LOGO_URL,
  fetchBrandAssets,
  removeBrandAssetImage,
  uploadBrandAssetImage,
  validateBrandAssetFile,
  type BrandAssetKey,
  type CmsBrandAssetRecord,
} from "@/lib/brand-assets-cms";
import {
  AlertTriangle,
  CheckCircle2,
  Globe,
  Image as ImageIcon,
  RefreshCw,
  Trash2,
  Upload,
} from "lucide-react";

type AssetStatus = {
  busy: boolean;
  action?: "upload" | "remove";
  error?: string | null;
  success?: string | null;
};

export function BrandAssetsAdminSection() {
  const [assets, setAssets] = useState<CmsBrandAssetRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [statusMap, setStatusMap] = useState<Record<string, AssetStatus>>({});
  const fileInputs = useRef<Record<string, HTMLInputElement | null>>({});

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const rows = await fetchBrandAssets(true);
      setAssets(rows);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Unable to load brand assets.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const setStatus = (key: BrandAssetKey, next: AssetStatus) => {
    setStatusMap((prev) => ({ ...prev, [key]: next }));
  };

  const handleUpload = async (
    asset: CmsBrandAssetRecord,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const validationError = validateBrandAssetFile(file);
    if (validationError) {
      setStatus(asset.asset_key, { busy: false, error: validationError, success: null });
      return;
    }

    setStatus(asset.asset_key, { busy: true, action: "upload", error: null, success: null });
    try {
      const updated = await uploadBrandAssetImage({
        assetKey: asset.asset_key,
        file,
        previousStoragePath: asset.storage_path,
      });
      setAssets((prev) => prev.map((a) => (a.asset_key === updated.asset_key ? updated : a)));
      setStatus(asset.asset_key, {
        busy: false,
        error: null,
        success: `${asset.label} uploaded and saved to Supabase.`,
      });
    } catch (err) {
      setStatus(asset.asset_key, {
        busy: false,
        error: err instanceof Error ? err.message : "Failed to upload asset.",
        success: null,
      });
    }
  };

  const handleRemove = async (asset: CmsBrandAssetRecord) => {
    setStatus(asset.asset_key, { busy: true, action: "remove", error: null, success: null });
    try {
      const updated = await removeBrandAssetImage({
        assetKey: asset.asset_key,
        previousStoragePath: asset.storage_path,
      });
      setAssets((prev) => prev.map((a) => (a.asset_key === updated.asset_key ? updated : a)));
      setStatus(asset.asset_key, {
        busy: false,
        error: null,
        success: `${asset.label} removed. Default fallback restored.`,
      });
    } catch (err) {
      setStatus(asset.asset_key, {
        busy: false,
        error: err instanceof Error ? err.message : "Failed to remove asset.",
        success: null,
      });
    }
  };

  return (
    <AdminCard className="p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-start gap-2.5">
          <Globe className="w-5 h-5 text-[#27e2c4] mt-0.5 shrink-0" />
          <div>
            <h3 className="text-base font-bold text-white">Brand Logo &amp; Favicon</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Upload, replace, or remove the website Logo and browser Favicon (PNG, WebP, JPEG, SVG, or ICO; max 2 MB). Stored in Supabase Storage &amp; Database.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          disabled={loading}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1.5 rounded-lg transition cursor-pointer shrink-0 disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map((n) => (
            <div
              key={n}
              className="h-44 rounded-2xl bg-[#070d1e]/80 border border-slate-800 animate-pulse"
            />
          ))}
        </div>
      ) : loadError ? (
        <div className="rounded-xl bg-rose-500/10 border border-rose-500/30 p-5 text-sm text-rose-200 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{loadError}</span>
          </div>
          <button
            type="button"
            onClick={() => void load()}
            className="text-xs font-bold bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/30 px-3 py-1.5 rounded-lg cursor-pointer"
          >
            Retry
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {assets.map((asset) => {
            const st = statusMap[asset.asset_key] || { busy: false };
            const isCustom = Boolean(asset.image_url);
            const isLogo = asset.asset_key === "brand_logo";
            const previewUrl =
              asset.image_url || (isLogo ? DEFAULT_LOGO_URL : DEFAULT_FAVICON_URL);

            return (
              <div
                key={asset.asset_key}
                className="rounded-2xl bg-[#070d1e] border border-slate-800/90 p-5 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-white">{asset.label}</div>
                      <div className="text-[11px] font-mono text-slate-400">
                        {isCustom ? "Custom Supabase asset active" : "Default fallback active"}
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
                        isCustom
                          ? "text-[#27e2c4] bg-[#27e2c4]/10 border-[#27e2c4]/30"
                          : "text-slate-400 bg-white/5 border-white/10"
                      }`}
                    >
                      {isCustom ? "Custom" : "Default"}
                    </span>
                  </div>

                  <div className="h-24 rounded-xl bg-[#0b132b] border border-slate-800 flex items-center justify-center p-4">
                    {previewUrl ? (
                      <img
                        src={previewUrl}
                        alt={asset.label}
                        className={
                          isLogo
                            ? "max-h-10 w-auto object-contain"
                            : "h-10 w-10 object-contain rounded"
                        }
                      />
                    ) : (
                      <ImageIcon className="w-6 h-6 text-slate-500" />
                    )}
                  </div>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-slate-800/80">
                  <input
                    ref={(el) => {
                      fileInputs.current[asset.asset_key] = el;
                    }}
                    type="file"
                    accept="image/webp,image/png,image/jpeg,image/svg+xml,image/x-icon,.ico"
                    onChange={(e) => void handleUpload(asset, e)}
                    className="hidden"
                    data-asset-key={asset.asset_key}
                  />

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={st.busy}
                      onClick={() => fileInputs.current[asset.asset_key]?.click()}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-950 bg-[#27e2c4] hover:bg-[#1fd6b9] px-3.5 py-2 rounded-lg transition cursor-pointer disabled:opacity-50"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>
                        {st.busy && st.action === "upload"
                          ? "Uploading..."
                          : isCustom
                            ? `Replace ${isLogo ? "Logo" : "Favicon"}`
                            : `Upload ${isLogo ? "Logo" : "Favicon"}`}
                      </span>
                    </button>

                    {isCustom && (
                      <button
                        type="button"
                        disabled={st.busy}
                        onClick={() => void handleRemove(asset)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 px-3 py-2 rounded-lg transition cursor-pointer disabled:opacity-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{st.busy && st.action === "remove" ? "Removing..." : "Remove"}</span>
                      </button>
                    )}
                  </div>

                  {st.error && (
                    <p className="text-xs font-medium text-rose-400 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      <span>{st.error}</span>
                    </p>
                  )}

                  {st.success && (
                    <p className="text-xs font-medium text-[#27e2c4] flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{st.success}</span>
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </AdminCard>
  );
}
