import { useCallback, useEffect, useState } from "react";
import { AdminCard } from "@/components/admin/AdminShell";
import {
  fetchAdminSocialLinks,
  saveAdminSocialLinks,
  type CmsSocialLinkRecord,
} from "@/lib/social-links-cms";
import {
  AlertTriangle,
  CheckCircle2,
  Globe,
  RefreshCw,
  Save,
  Share2,
} from "lucide-react";

export function SocialLinksAdminSection() {
  const [links, setLinks] = useState<CmsSocialLinkRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const rows = await fetchAdminSocialLinks();
      setLinks(rows);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Unable to load social links.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    setSaveError(null);
    setSaveSuccess(null);
    try {
      const updated = await saveAdminSocialLinks(links);
      setLinks(updated);
      setSaveSuccess("Social links saved to Supabase and updated on the website.");
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Failed to save social links.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminCard className="p-6 sm:p-8 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-start gap-2.5">
          <Share2 className="w-5 h-5 text-[#27e2c4] mt-0.5 shrink-0" />
          <div>
            <h3 className="text-base font-bold text-white">Social Media Links</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Manage footer social profile links. Only enabled links with valid https:// URLs appear on the public website.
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
        <div className="space-y-3">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-14 rounded-xl bg-[#070d1e]/80 border border-slate-800 animate-pulse"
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
        <form onSubmit={(e) => void handleSave(e)} className="space-y-4">
          <div className="space-y-3">
            {links.map((item) => (
              <div
                key={item.platform}
                className="rounded-xl bg-[#070d1e] border border-slate-800 p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
              >
                <div className="sm:col-span-3 flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-[#27e2c4] shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-white">{item.label}</span>
                </div>

                <div className="sm:col-span-7">
                  <input
                    type="url"
                    value={item.url || ""}
                    placeholder={`https://... (${item.label} URL)`}
                    onChange={(e) => {
                      const val = e.target.value;
                      setLinks((prev) =>
                        prev.map((l) =>
                          l.platform === item.platform ? { ...l, url: val } : l
                        )
                      );
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-[#0b132b] border border-slate-700/80 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#27e2c4]"
                  />
                </div>

                <div className="sm:col-span-2 flex sm:justify-end">
                  <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={item.enabled}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        setLinks((prev) =>
                          prev.map((l) =>
                            l.platform === item.platform ? { ...l, enabled: checked } : l
                          )
                        );
                      }}
                      className="accent-[#27e2c4]"
                    />
                    <span>Show</span>
                  </label>
                </div>
              </div>
            ))}
          </div>

          {saveError && (
            <p className="text-xs font-medium text-rose-400 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>{saveError}</span>
            </p>
          )}

          {saveSuccess && (
            <p className="text-xs font-medium text-[#27e2c4] flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{saveSuccess}</span>
            </p>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#27e2c4] text-[#070d1e] font-extrabold text-xs hover:bg-[#27e2c4]/90 shadow-lg cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? "Saving..." : "Save Social Links"}</span>
            </button>
          </div>
        </form>
      )}
    </AdminCard>
  );
}
