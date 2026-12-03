import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

const uuidSchema = z.string().uuid();

async function getCurrentUserId(): Promise<string> {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) {
    throw new Error("Authentication required. Please log in again.");
  }
  return data.user.id;
}

export async function listMyEngagements() {
  const userId = await getCurrentUserId();
  const { data, error } = await supabase
    .from("engagements")
    .select("id, service_type, title, summary, status, created_at, updated_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getEngagement(input: { id: string }) {
  const { id } = z.object({ id: uuidSchema }).parse(input);
  await getCurrentUserId();

  const { data: eng, error } = await supabase
    .from("engagements")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  if (!eng) throw new Error("Engagement not found.");

  const [updates, milestones, messages, files] = await Promise.all([
    supabase
      .from("engagement_updates")
      .select("id, body, created_at, author_id")
      .eq("engagement_id", id)
      .order("created_at", { ascending: false }),
    supabase
      .from("engagement_milestones")
      .select("id, label, done, sort_order")
      .eq("engagement_id", id)
      .order("sort_order", { ascending: true }),
    supabase
      .from("engagement_messages")
      .select("id, body, author_id, created_at")
      .eq("engagement_id", id)
      .order("created_at", { ascending: true }),
    supabase
      .from("engagement_files")
      .select("id, filename, storage_path, uploaded_by, created_at")
      .eq("engagement_id", id)
      .order("created_at", { ascending: false }),
  ]);

  return {
    engagement: eng,
    updates: updates.data ?? [],
    milestones: milestones.data ?? [],
    messages: messages.data ?? [],
    files: files.data ?? [],
  };
}

export async function sendMessage(input: { engagementId: string; body: string }) {
  const parsed = z
    .object({ engagementId: uuidSchema, body: z.string().trim().min(1).max(4000) })
    .parse(input);
  const userId = await getCurrentUserId();

  const { error } = await supabase.from("engagement_messages").insert({
    engagement_id: parsed.engagementId,
    author_id: userId,
    body: parsed.body,
  });
  if (error) throw error;
  return { ok: true };
}

export async function getMyDashboard() {
  const userId = await getCurrentUserId();
  const { data: engagements, error: engErr } = await supabase
    .from("engagements")
    .select("id, service_type, title, summary, status, created_at, updated_at")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false });
  if (engErr) throw engErr;

  const ids = (engagements ?? []).map((e) => e.id);
  if (ids.length === 0) {
    return {
      engagements: [],
      milestones: [],
      updates: [],
      stats: { total: 0, active: 0, delivered: 0, openMilestones: 0 },
    };
  }

  const [milestonesRes, updatesRes] = await Promise.all([
    supabase
      .from("engagement_milestones")
      .select("id, engagement_id, label, done, sort_order")
      .in("engagement_id", ids)
      .order("sort_order", { ascending: true }),
    supabase
      .from("engagement_updates")
      .select("id, engagement_id, body, created_at")
      .in("engagement_id", ids)
      .order("created_at", { ascending: false })
      .limit(10),
  ]);
  if (milestonesRes.error) throw milestonesRes.error;
  if (updatesRes.error) throw updatesRes.error;

  const milestones = milestonesRes.data ?? [];
  const updates = updatesRes.data ?? [];

  return {
    engagements: engagements ?? [],
    milestones,
    updates,
    stats: {
      total: engagements?.length ?? 0,
      active: engagements?.filter((e) => e.status === "active").length ?? 0,
      delivered: engagements?.filter((e) => e.status === "delivered").length ?? 0,
      openMilestones: milestones.filter((m) => !m.done).length,
    },
  };
}

export async function adminUpdateEngagement(input: {
  id: string;
  status?: Database["public"]["Enums"]["engagement_status"];
  summary?: string;
}) {
  const parsed = z
    .object({
      id: uuidSchema,
      status: z.enum(["pending", "active", "delivered", "closed"]).optional(),
      summary: z.string().max(2000).optional(),
    })
    .parse(input);
  await getCurrentUserId();

  const patch: Database["public"]["Tables"]["engagements"]["Update"] = {};
  if (parsed.status !== undefined) patch.status = parsed.status;
  if (parsed.summary !== undefined) patch.summary = parsed.summary;

  const { error } = await supabase.from("engagements").update(patch).eq("id", parsed.id);
  if (error) throw error;
  return { ok: true };
}

export async function adminAddUpdate(input: { engagementId: string; body: string }) {
  const parsed = z
    .object({ engagementId: uuidSchema, body: z.string().trim().min(1).max(2000) })
    .parse(input);
  const userId = await getCurrentUserId();

  const { error } = await supabase.from("engagement_updates").insert({
    engagement_id: parsed.engagementId,
    author_id: userId,
    body: parsed.body,
  });
  if (error) throw error;
  return { ok: true };
}

export async function adminAddMilestone(input: {
  engagementId: string;
  label: string;
  sortOrder?: number;
}) {
  const parsed = z
    .object({
      engagementId: uuidSchema,
      label: z.string().trim().min(1).max(200),
      sortOrder: z.number().int().optional(),
    })
    .parse(input);
  await getCurrentUserId();

  const { error } = await supabase.from("engagement_milestones").insert({
    engagement_id: parsed.engagementId,
    label: parsed.label,
    sort_order: parsed.sortOrder ?? 0,
  });
  if (error) throw error;
  return { ok: true };
}

export async function adminToggleMilestone(input: { id: string; done: boolean }) {
  const parsed = z.object({ id: uuidSchema, done: z.boolean() }).parse(input);
  await getCurrentUserId();

  const { error } = await supabase
    .from("engagement_milestones")
    .update({ done: parsed.done })
    .eq("id", parsed.id);
  if (error) throw error;
  return { ok: true };
}
