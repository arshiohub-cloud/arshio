import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Briefcase,
  RefreshCw,
  Sparkles,
  Layers,
  ArrowUpRight,
  ExternalLink,
  Mail,
} from "lucide-react";
import { AdminShell, AdminCard } from "@/components/admin/AdminShell";
import { getEngagements, type Engagement } from "@/lib/admin-api";
import { useSiteSettings } from "@/lib/cms-store";
import { requireAdminSession } from "@/lib/admin-auth-guard";

export const Route = createFileRoute("/admin/dashboard")({
  beforeLoad: () => requireAdminSession(),
  head: () => ({
    meta: [
      { title: "Dashboard — Arshio Studio Admin" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const [activeProjects, setActiveProjects] = useState<Engagement[]>([]);
  const [loading, setLoading] = useState(true);
  const [siteSettings, setSiteSettings] = useSiteSettings();

  const loadData = async () => {
    setLoading(true);
    try {
      const e = await getEngagements();
      setActiveProjects(e.slice(0, 4));
    } catch (err) {
      console.error("Dashboard error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    const onUpdate = () => loadData();
    window.addEventListener("arshio_engagements_updated", onUpdate);
    return () => {
      window.removeEventListener("arshio_engagements_updated", onUpdate);
    };
  }, []);

  return (
    <AdminShell title="Agency Overview">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#2DD4BF]/30 bg-[#2DD4BF]/10 text-[#2DD4BF] text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Arshio CMS &amp; Delivery Console
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">
            Website &amp; Operations Overview
          </h2>
          <p className="text-sm text-[#CBD5E1] mt-1">
            Manage CMS content, portfolio showcase, and active client project milestones. All inbound leads route directly to your external CRM.
          </p>
        </div>

        <button
          onClick={loadData}
          disabled={loading}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111C38] border border-[#1E293B] text-[#CBD5E1] hover:text-white text-xs font-medium transition cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-[#2DD4BF] ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {/* Quick Action Portals */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Link
          to="/admin/settings"
          className="p-5 rounded-2xl bg-[#111C38] border border-[#1E293B] hover:border-[#2DD4BF]/40 transition group flex items-start gap-4"
        >
          <div className="w-11 h-11 rounded-xl bg-[#2DD4BF]/10 border border-[#2DD4BF]/30 text-[#2DD4BF] flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-white text-sm">Site &amp; Page CMS</span>
              <ArrowUpRight className="w-4 h-4 text-[#2DD4BF]" />
            </div>
            <p className="text-xs text-[#CBD5E1] mt-1 leading-relaxed">
              Edit hero copy, contact details, and site settings without editing code.
            </p>
          </div>
        </Link>

        <Link
          to="/admin/settings"
          className="p-5 rounded-2xl bg-[#111C38] border border-[#1E293B] hover:border-[#06B6D4]/40 transition group flex items-start gap-4"
        >
          <div className="w-11 h-11 rounded-xl bg-[#06B6D4]/10 border border-[#06B6D4]/30 text-[#06B6D4] flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-white text-sm">Portfolio &amp; Products</span>
              <ArrowUpRight className="w-4 h-4 text-[#06B6D4]" />
            </div>
            <p className="text-xs text-[#CBD5E1] mt-1 leading-relaxed">
              Manage case studies, product showcases, and external demo links.
            </p>
          </div>
        </Link>

        <Link
          to="/admin/engagements"
          className="p-5 rounded-2xl bg-[#111C38] border border-[#1E293B] hover:border-[#2DD4BF]/40 transition group flex items-start gap-4"
        >
          <div className="w-11 h-11 rounded-xl bg-[#2DD4BF]/10 border border-[#2DD4BF]/30 text-[#2DD4BF] flex items-center justify-center shrink-0">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-white text-sm">Client Projects</span>
              <ArrowUpRight className="w-4 h-4 text-[#2DD4BF]" />
            </div>
            <p className="text-xs text-[#CBD5E1] mt-1 leading-relaxed">
              {activeProjects.length} active client delivery sprint(s).
            </p>
          </div>
        </Link>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: External CRM Architecture & Active Projects */}
        <div className="lg:col-span-2 space-y-6">
          <AdminCard className="p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#2DD4BF]" /> Inquiries Inbox
              </h3>
              <Link
                to="/admin/inquiries"
                className="text-xs font-semibold text-[#2DD4BF] hover:underline inline-flex items-center gap-1"
              >
                Open Inbox <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
            <p className="text-xs text-[#CBD5E1] leading-relaxed">
              Public contact form inquiries are stored in Supabase (<code className="font-mono text-[#2DD4BF]">public.inquiries</code>) and available in the Inquiries Inbox.
            </p>
          </AdminCard>

          <AdminCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#06B6D4]" /> Active Client Projects
              </h3>
              <Link to="/admin/engagements" className="text-xs text-[#2DD4BF] hover:underline inline-flex items-center gap-1">
                All Projects <ExternalLink className="w-3 h-3" />
              </Link>
            </div>

            {activeProjects.length === 0 ? (
              <p className="text-xs text-[#94A3B8]">No active client engagements recorded yet.</p>
            ) : (
              <div className="space-y-3">
                {activeProjects.map((proj) => {
                  const doneCount = proj.milestones.filter((m) => m.done).length;
                  const pct = Math.round((doneCount / (proj.milestones.length || 1)) * 100);
                  return (
                    <div key={proj.id} className="p-3.5 rounded-xl bg-[#091124] border border-[#1E293B]">
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-bold text-white text-xs leading-snug">{proj.title}</div>
                        <span className="text-[10px] font-bold text-[#2DD4BF] px-1.5 py-0.5 rounded bg-[#2DD4BF]/10 shrink-0">
                          {proj.budget || "$5,000"}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#94A3B8] mt-1">Client: {proj.client_name}</div>
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-[10px] text-[#94A3B8] mb-1">
                          <span>Milestones: {doneCount}/{proj.milestones.length}</span>
                          <span className="font-mono text-white font-bold">{pct}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-[#1E293B] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#2DD4BF] rounded-full transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </AdminCard>
        </div>

        {/* Right Column: Live Site Controls */}
        <div className="space-y-6">
          <AdminCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#2DD4BF]" /> Live Site Controls
              </h3>
              <span className="text-[10px] font-mono text-[#2DD4BF] bg-[#2DD4BF]/10 border border-[#2DD4BF]/20 px-2 py-0.5 rounded">
                CMS Sync
              </span>
            </div>

            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#091124] border border-[#1E293B]">
                <div>
                  <div className="font-semibold text-white">Accepting New Projects</div>
                  <div className="text-[11px] text-[#94A3B8]">Display intake availability badge</div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSiteSettings({
                      isAcceptingProjects: !siteSettings.isAcceptingProjects,
                      availabilityBadge: !siteSettings.isAcceptingProjects
                        ? "Accepting New Projects & AI Audits"
                        : "Fully Booked for Current Quarter",
                    })
                  }
                  className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                    siteSettings.isAcceptingProjects ? "bg-[#2DD4BF]" : "bg-slate-700"
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-[#091124] transition-transform ${
                      siteSettings.isAcceptingProjects ? "translate-x-5" : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-medium text-[#CBD5E1]">Direct Agency Phone</label>
                <input
                  type="text"
                  value={siteSettings.phone}
                  onChange={(e) => setSiteSettings({ phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#091124] border border-[#1E293B] text-white font-mono text-xs focus:outline-none focus:border-[#2DD4BF]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-medium text-[#CBD5E1]">Official Agency Email</label>
                <input
                  type="email"
                  value={siteSettings.email}
                  onChange={(e) => setSiteSettings({ email: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#091124] border border-[#1E293B] text-white font-mono text-xs focus:outline-none focus:border-[#2DD4BF]"
                />
              </div>

              <Link
                to="/admin/settings"
                className="w-full block text-center py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 font-semibold transition"
              >
                More CMS &amp; Content Settings
              </Link>
            </div>
          </AdminCard>
        </div>
      </div>
    </AdminShell>
  );
}
