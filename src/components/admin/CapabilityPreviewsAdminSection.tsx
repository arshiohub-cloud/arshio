import { useCallback, useEffect, useRef, useState } from "react";
import { AdminCard } from "@/components/admin/AdminShell";
import {
  fetchAdminCapabilityPreviews,
  removeCapabilityPreviewImage,
  saveCapabilityPreviewMeta,
  uploadCapabilityPreviewImage,
  validatePreviewImageFile,
  type CapabilityTabKey,
  type CmsCapabilityPreviewRecord,
} from "@/lib/previews-cms";
import {
  AlertTriangle,
  CheckCircle2,
  Image as ImageIcon,
  RefreshCw,
  Save,
  Trash2,
  Upload,
} from "lucide-react";

type CardStatus = {
  busy: boolean;
  action?: "upload" | "remove" | "save";
  error?: string | null;
  success?: string | null;
};

export function CapabilityPreviewsAdminSection() {
  const [previews, setPreviews] = useState<CmsCapabilityPreviewRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [cardStatus, setCardStatus] = useState<Record<string, CardStatus>>({});
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const rows = await fetchAdminCapabilityPreviews();
      setPreviews(rows);
    } catch (err) {
      setLoadError(
        err instanceof Error ? err.message : "Unable to load Illustrative Capability Previews."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const setStatus = (tabKey: CapabilityTabKey, next: CardStatus) => {
    setCardStatus((prev) => ({ ...prev, [tabKey]: next }));
  };

  const handleFileChange = async (
    preview: CmsCapabilityPreviewRecord,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const validationError = validatePreviewImageFile(file);
    if (validationError) {
      setStatus(preview.tab_key, { busy: false, error: validationError, success: null });
      return;
    }

    setStatus(preview.tab_key, { busy: true, action: "upload", error: null, success: null });

    try {
      const updated = await uploadCapabilityPreviewImage({
        tabKey: preview.tab_key,
        file,
        altText: preview.alt_text,
        previousStoragePath: preview.storage_path,
      });

      setPreviews((prev) =>
        prev.map((item) => (item.tab_key === updated.tab_key ? updated : item))
      );
      setStatus(preview.tab_key, {
        busy: false,
        error: null,
        success: "Image uploaded and saved to Supabase.",
      });
    } catch (err) {
      setStatus(preview.tab_key, {
        busy: false,
        error: err instanceof Error ? err.message : "Failed to upload image.",
        success: null,
      });
    }
  };

  const handleRemove = async (preview: CmsCapabilityPreviewRecord) => {
    setStatus(preview.tab_key, { busy: true, action: "remove", error: null, success: null });
    try {
      const updated = await removeCapabilityPreviewImage({
        tabKey: preview.tab_key,
        previousStoragePath: preview.storage_path,
        altText: preview.alt_text,
      });
      setPreviews((prev) =>
        prev.map((item) => (item.tab_key === updated.tab_key ? updated : item))
      );
      setStatus(preview.tab_key, {
        busy: false,
        error: null,
        success: "Image removed. Homepage will use default fallback preview.",
      });
    } catch (err) {
      setStatus(preview.tab_key, {
        busy: false,
        error: err instanceof Error ? err.message : "Failed to remove image.",
        success: null,
      });
    }
  };

  const handleSaveMeta = async (preview: CmsCapabilityPreviewRecord) => {
    setStatus(preview.tab_key, { busy: true, action: "save", error: null, success: null });
    try {
      const updated = await saveCapabilityPreviewMeta({
        tabKey: preview.tab_key,
        imageUrl: preview.image_url,
        storagePath: preview.storage_path,
        altText: preview.alt_text,
        published: preview.published,
      });
      setPreviews((prev) =>
        prev.map((item) => (item.tab_key === updated.tab_key ? updated : item))
      );
      setStatus(preview.tab_key, {
        busy: false,
        error: null,
        success: "Preview settings saved to Supabase.",
      });
    } catch (err) {
      setStatus(preview.tab_key, {
        busy: false,
        error: err instanceof Error ? err.message : "Failed to save preview settings.",
        success: null,
      });
    }
  };

  return (
    <AdminCard className="p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-start gap-2.5">
          <ImageIcon className="w-5 h-5 text-[#27e2c4] mt-0.5 shrink-0" />
          <div>
            <h3 className="text-base font-bold text-white">Illustrative Capability Preview</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Upload, preview, replace, or remove images for the four homepage Hero tabs (WebP, AVIF, PNG, JPEG; max 5 MB). Stored in Supabase Storage &amp; Database.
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
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-64 rounded-2xl bg-[#070d1e]/80 border border-slate-800 animate-pulse"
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
          {previews.map((item) => {
            const st = cardStatus[item.tab_key] || { busy: false };
            const hasImage = Boolean(item.image_url);

            return (
              <div
                key={item.tab_key}
                className="rounded-2xl bg-[#070d1e] border border-slate-800/90 p-5 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-bold text-white">{item.label}</div>
                      <div className="text-[11px] font-mono text-slate-400">{item.tab_key}</div>
                    </div>
                    <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={item.published}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          setPreviews((prev) =>
                            prev.map((p) =>
                              p.tab_key === item.tab_key ? { ...p, published: checked } : p
                            )
                          );
                        }}
                        className="accent-[#27e2c4]"
                      />
                      <span>Published</span>
                    </label>
                  </div>

                  {/* Preview Frame */}
                  <div className="relative aspect-[21/10] w-full rounded-xl overflow-hidden bg-[#0b132b] border border-slate-800 flex items-center justify-center">
                    {hasImage ? (
                      <img
                        src={item.image_url!}
                        alt={item.alt_text || item.label}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-center px-4 py-6">
                        <ImageIcon className="w-7 h-7 text-slate-500 mx-auto mb-2" />
                        <p className="text-xs text-slate-400">
                          No custom image uploaded — default fallback preview active.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Alt Text */}
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1">
                      Image Alt Text
                    </label>
                    <input
                      type="text"
                      value={item.alt_text}
                      maxLength={240}
                      onChange={(e) => {
                        const val = e.target.value;
                        setPreviews((prev) =>
                          prev.map((p) =>
                            p.tab_key === item.tab_key ? { ...p, alt_text: val } : p
                          )
                        );
                      }}
                      className="w-full bg-[#0b132b] border border-slate-700/70 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#27e2c4]"
                    />
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-800/80">
                  <input
                    ref={(el) => {
                      fileInputRefs.current[item.tab_key] = el;
                    }}
                    type="file"
                    accept="image/webp,image/avif,image/png,image/jpeg"
                    onChange={(e) => void handleFileChange(item, e)}
                    className="hidden"
                    data-tab-key={item.tab_key}
                  />

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={st.busy}
                      onClick={() => fileInputRefs.current[item.tab_key]?.click()}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-950 bg-[#27e2c4] hover:bg-[#1fd6b9] px-3.5 py-2 rounded-lg transition cursor-pointer disabled:opacity-50"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>
                        {st.busy && st.action === "upload"
                          ? "Uploading..."
                          : hasImage
                            ? "Replace Image"
                            : "Upload Image"}
                      </span>
                    </button>

                    {hasImage && (
                      <button
                        type="button"
                        disabled={st.busy}
                        onClick={() => void handleRemove(item)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 px-3 py-2 rounded-lg transition cursor-pointer disabled:opacity-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{st.busy && st.action === "remove" ? "Removing..." : "Remove"}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={st.busy}
                      onClick={() => void handleSaveMeta(item)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 px-3 py-2 rounded-lg transition cursor-pointer disabled:opacity-50 ml-auto"
                    >
                      <Save className="w-3.5 h-3.5 text-[#27e2c4]" />
                      <span>{st.busy && st.action === "save" ? "Saving..." : "Save Details"}</span>
                    </button>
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
