import { supabase } from "@/integrations/supabase/client";

export type InquiryStatus = "new" | "read";

export type Inquiry = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  subject: string;
  message: string;
  status: InquiryStatus;
  created_at: string;
};

export async function listInquiries(): Promise<Inquiry[]> {
  const { data, error } = await supabase
    .from("inquiries")
    .select("id, name, email, phone, company, subject, message, status, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as Inquiry[];
}

export async function getUnreadInquiryCount(): Promise<number> {
  const { count, error } = await supabase
    .from("inquiries")
    .select("id", { count: "exact", head: true })
    .eq("status", "new");

  if (error) {
    throw new Error(error.message);
  }

  return count ?? 0;
}

export async function updateInquiryStatus(
  id: string,
  status: InquiryStatus
): Promise<void> {
  const { error } = await supabase
    .from("inquiries")
    .update({ status })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("arshio_inquiries_updated"));
  }
}

export async function deleteInquiry(id: string): Promise<void> {
  const { error } = await supabase.from("inquiries").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("arshio_inquiries_updated"));
  }
}
