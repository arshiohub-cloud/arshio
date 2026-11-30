import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import {
  Inbox,
  MailOpen,
  Mail,
  Trash2,
  RefreshCw,
  Phone,
  Building2,
  Calendar,
} from "lucide-react";
import { AdminShell, AdminCard } from "@/components/admin/AdminShell";
import { requireAdminSession } from "@/lib/admin-auth-guard";
import {
  listInquiries,
  updateInquiryStatus,
  deleteInquiry,
  type Inquiry,
  type InquiryStatus,
} from "@/lib/inquiries-api";

export const Route = createFileRoute("/admin/inquiries")({
  beforeLoad: () => requireAdminSession(),
  head: () => ({
    meta: [
      { title: "Inquiries Inbox — Arshio Studio Admin" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: InquiriesInboxPage,
});

function InquiriesInboxPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [actionBusy, setActionBusy] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const rows = await listInquiries();
      setInquiries(rows);
      setSelected((prev) => {
        if (!prev) return rows[0] ?? null;
        return rows.find((r) => r.id === prev.id) ?? rows[0] ?? null;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load inquiries.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const onUpdated = () => load();
    window.addEventListener("arshio_inquiries_updated", onUpdated);
    return () => window.removeEventListener("arshio_inquiries_updated", onUpdated);
  }, [load]);

  const unreadCount = inquiries.filter((i) => i.status === "new").length;

  const handleToggleStatus = async (item: Inquiry) => {
    const nextStatus: InquiryStatus = item.status === "new" ? "read" : "new";
    setActionBusy(true);
    setError(null);
    try {
      await updateInquiryStatus(item.id, nextStatus);
      setInquiries((prev) =>
        prev.map((r) => (r.id === item.id ? { ...r, status: nextStatus } : r))
      );
      setSelected((prev) =>
        prev && prev.id === item.id ? { ...prev, status: nextStatus } : prev
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update inquiry status.");
    } finally {
      setActionBusy(false);
    }
  };

  const handleDelete = async (id: string) => {
    setActionBusy(true);
    setError(null);
    try {
      await deleteInquiry(id);
      setConfirmDeleteId(null);
      setInquiries((prev) => {
        const next = prev.filter((r) => r.id !== id);
        setSelected((cur) => (cur?.id === id ? next[0] ?? null : cur));
        return next;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete inquiry.");
    } finally {
      setActionBusy(false);
    }
  };

  return (
    <AdminShell title="Inquiries Inbox">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <Inbox className="w-5 h-5 text-[#2DD4BF]" />
            <span>Inquiries</span>
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#2DD4BF]/15 text-[#2DD4BF] border border-[#2DD4BF]/30">
              {unreadCount} unread
            </span>
          </h2>
          <p className="text-xs text-[#CBD5E1] mt-1">
            Public website inquiries stored in Supabase, ordered newest first.
          </p>
        </div>

        <button
          onClick={load}
          disabled={loading}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111C38] border border-[#1E293B] text-[#CBD5E1] hover:text-white text-xs font-medium transition cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-[#2DD4BF] ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-6 p-3.5 rounded-xl bg-[#DC2626]/10 border border-[#DC2626]/30 text-xs text-rose-300"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Inquiries List */}
        <div className="lg:col-span-5 space-y-2.5">
          {loading && inquiries.length === 0 ? (
            <AdminCard className="p-6 text-xs text-[#94A3B8]">Loading inquiries…</AdminCard>
          ) : inquiries.length === 0 ? (
            <AdminCard className="p-8 text-center space-y-2">
              <Inbox className="w-8 h-8 text-[#94A3B8] mx-auto" />
              <div className="text-sm font-semibold text-white">No inquiries yet</div>
              <p className="text-xs text-[#94A3B8]">
                Submitted contact form messages will appear here.
              </p>
            </AdminCard>
          ) : (
            inquiries.map((item) => {
              const isSelected = selected?.id === item.id;
              const isNew = item.status === "new";
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelected(item);
                    setConfirmDeleteId(null);
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition cursor-pointer ${
                    isSelected
                      ? "bg-[#111C38] border-[#2DD4BF]/50"
                      : "bg-[#111C38]/60 border-[#1E293B] hover:border-[#2DD4BF]/30"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-white truncate">{item.name}</div>
                      <div className="text-xs text-[#94A3B8] truncate">{item.email}</div>
                    </div>
                    <span
                      className={`shrink-0 text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${
                        isNew
                          ? "bg-[#2DD4BF]/15 text-[#2DD4BF] border-[#2DD4BF]/30"
                          : "bg-slate-800 text-[#94A3B8] border-slate-700"
                      }`}
                    >
                      {isNew ? "New" : "Read"}
                    </span>
                  </div>
                  <div className="mt-2 text-xs font-semibold text-[#CBD5E1] truncate">
                    {item.subject}
                  </div>
                  <div className="mt-1.5 text-[11px] text-[#94A3B8]">
                    {new Date(item.created_at).toLocaleString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Detail View */}
        <div className="lg:col-span-7">
          {selected ? (
            <AdminCard className="p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#1E293B] pb-5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-lg font-bold text-white">{selected.subject}</h3>
                    <span
                      className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${
                        selected.status === "new"
                          ? "bg-[#2DD4BF]/15 text-[#2DD4BF] border-[#2DD4BF]/30"
                          : "bg-slate-800 text-[#94A3B8] border-slate-700"
                      }`}
                    >
                      {selected.status === "new" ? "New" : "Read"}
                    </span>
                  </div>
                  <div className="text-sm text-[#CBD5E1]">
                    {selected.name} &middot;{" "}
                    <a
                      href={`mailto:${selected.email}`}
                      className="text-[#2DD4BF] hover:underline"
                    >
                      {selected.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={() => handleToggleStatus(selected)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#091124] border border-[#1E293B] hover:border-[#2DD4BF]/40 text-xs font-semibold text-white transition cursor-pointer disabled:opacity-50"
                  >
                    {selected.status === "new" ? (
                      <>
                        <MailOpen className="w-3.5 h-3.5 text-[#2DD4BF]" /> Mark as Read
                      </>
                    ) : (
                      <>
                        <Mail className="w-3.5 h-3.5 text-[#2DD4BF]" /> Mark as New
                      </>
                    )}
                  </button>

                  {confirmDeleteId === selected.id ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={actionBusy}
                        onClick={() => handleDelete(selected.id)}
                        className="px-3 py-2 rounded-xl bg-[#DC2626] text-white text-xs font-bold hover:bg-[#DC2626]/90 transition cursor-pointer disabled:opacity-50"
                      >
                        Confirm Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2.5 py-2 rounded-xl bg-[#091124] border border-[#1E293B] text-xs text-[#CBD5E1] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(selected.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#DC2626]/10 border border-[#DC2626]/30 text-xs font-semibold text-rose-300 hover:bg-[#DC2626]/20 transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-xs text-[#CBD5E1]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#2DD4BF]" />
                  {new Date(selected.created_at).toLocaleString()}
                </span>
                {selected.phone && (
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#2DD4BF]" />
                    {selected.phone}
                  </span>
                )}
                {selected.company && (
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-[#2DD4BF]" />
                    {selected.company}
                  </span>
                )}
              </div>

              <div className="p-4 rounded-xl bg-[#091124] border border-[#1E293B] text-sm text-[#F8FAFC] leading-relaxed whitespace-pre-wrap">
                {selected.message}
              </div>
            </AdminCard>
          ) : (
            <AdminCard className="p-10 text-center text-xs text-[#94A3B8]">
              Select an inquiry from the list to view its full message.
            </AdminCard>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
