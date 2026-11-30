export type Milestone = {
  id: string;
  label: string;
  done: boolean;
  sort_order: number;
};

export type Engagement = {
  id: string;
  title: string;
  client_name: string;
  client_email: string;
  service_type: "custom_erp" | "web_app" | "mobile_app" | "ui_ux" | "video_motion" | "growth";
  status: "active" | "completed" | "on_hold";
  summary: string;
  created_at: string;
  updated_at: string;
  budget?: string;
  milestones: Milestone[];
};

const ENGAGEMENTS_STORAGE_KEY = "arshio_admin_engagements_v2";

function getLocalEngagements(): Engagement[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(ENGAGEMENTS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalEngagements(engagements: Engagement[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(ENGAGEMENTS_STORAGE_KEY, JSON.stringify(engagements));
    window.dispatchEvent(new CustomEvent("arshio_engagements_updated"));
  } catch {
    /* ignore storage error */
  }
}

export async function getEngagements(): Promise<Engagement[]> {
  return getLocalEngagements();
}

export async function createEngagement(data: {
  title: string;
  client_name: string;
  client_email: string;
  service_type: Engagement["service_type"];
  summary: string;
  budget?: string;
}): Promise<Engagement> {
  const newEng: Engagement = {
    id: `eng-${Date.now()}`,
    title: data.title,
    client_name: data.client_name,
    client_email: data.client_email,
    service_type: data.service_type,
    status: "active",
    summary: data.summary,
    budget: data.budget || "$5,000",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    milestones: [
      { id: `m-${Date.now()}-1`, label: "Discovery, Scope Blueprint & Wireframes", done: true, sort_order: 1 },
      { id: `m-${Date.now()}-2`, label: "High-Fidelity Prototype & System Schema", done: false, sort_order: 2 },
      { id: `m-${Date.now()}-3`, label: "Core Feature Sprints & Weekly Previews", done: false, sort_order: 3 },
      { id: `m-${Date.now()}-4`, label: "Final QA, Security Audit & Production Launch", done: false, sort_order: 4 },
    ],
  };

  const list = getLocalEngagements();
  saveLocalEngagements([newEng, ...list]);
  return newEng;
}

export async function toggleEngagementMilestone(engId: string, milestoneId: string): Promise<boolean> {
  const list = getLocalEngagements();
  const eng = list.find((e) => e.id === engId);
  if (!eng) return false;

  const ms = eng.milestones.find((m) => m.id === milestoneId);
  if (ms) {
    ms.done = !ms.done;
    eng.updated_at = new Date().toISOString();
    saveLocalEngagements([...list]);
    return true;
  }
  return false;
}
