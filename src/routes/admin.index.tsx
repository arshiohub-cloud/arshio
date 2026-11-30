import { createFileRoute, redirect } from "@tanstack/react-router";
import { requireAdminSession } from "@/lib/admin-auth-guard";

export const Route = createFileRoute("/admin/")({
  beforeLoad: async () => {
    await requireAdminSession();
    throw redirect({ to: "/admin/dashboard" });
  },
});
